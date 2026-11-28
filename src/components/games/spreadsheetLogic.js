// Pure rules for Spreadsheet Escape. No imports and no JSX, so Node can test it.
// A sheet is an array of order rows. Problems are never stored: they are found from the rows each time,
// so a repeated or stale click cannot leave the game in a state the rows do not show.

export const SAMPLE_CUSTOMER = 'Sample customer';
export const FIXED_QUANTITY = 3;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const DAY_FIRST_DATE = /^(\d{2})\/(\d{2})\/(\d{4})$/;

export const CELL_NAMES = {
    order: 'order ID',
    customer: 'customer',
    quantity: 'quantity',
    total: 'line total',
    date: 'date',
};

// Which cell each problem type points at. Used to highlight the cell and to name it in the hint.
const CELL_FOR = {
    duplicate: 'order',
    'text-total': 'total',
    'typed-total': 'total',
    'blank-name': 'customer',
    'negative-quantity': 'quantity',
    'mixed-date': 'date',
};

// A line total is either calculated (quantity x unit price), a typed number, or text.
const calculated = () => ({ kind: 'formula', value: null });
const typedNumber = (value) => ({ kind: 'number', value });
const storedText = (value) => ({ kind: 'text', value });

const order = (key, orderId, customer, product, quantity, unitPrice, total, date) => ({
    key,
    orderId,
    customer,
    product,
    quantity,
    unitPrice,
    total,
    date,
});

// The sample sales sheet. Six problems are planted, one per row. Row 7 copies row 1, so it is the duplicate.
export function createSheet() {
    return [
        order('r1', 'ORD-2101', 'Harbor Cafe', 'Coffee beans 1 kg', 4, 18.5, calculated(), '2026-11-02'),
        order('r2', 'ORD-2102', 'Pine Street Books', 'Notebook set', 10, 12, storedText('120.00'), '2026-11-04'),
        order('r3', 'ORD-2103', 'Bluebird Florist', 'Large glass vase', 2, 35, typedNumber(80), '2026-11-05'),
        order('r4', 'ORD-2104', '', 'Rope, 20 m', 3, 9.5, calculated(), '2026-11-06'),
        order('r5', 'ORD-2105', 'Mavi Studio', 'Storage bin, blue', -3, 40, calculated(), '2026-11-07'),
        order('r6', 'ORD-2106', 'Maple Dental', 'Hand sanitiser 5 L', 2, 22.25, calculated(), '03/11/2026'),
        order('r7', 'ORD-2101', 'Harbor Cafe', 'Coffee beans 1 kg', 4, 18.5, calculated(), '2026-11-02'),
    ];
}

export const roundMoney = (amount) => Math.round(amount * 100) / 100;

export const expectedTotal = (row) => roundMoney(row.quantity * row.unitPrice);

// The line total as shown in the sheet, always with two decimals for numbers.
export function displayTotal(row) {
    const amount = row.total.kind === 'formula' ? expectedTotal(row) : row.total.value;
    return typeof amount === 'number' ? amount.toFixed(2) : String(amount);
}

// Converts "03/11/2026" (day/month/year) to "2026-11-03". Returns null for any other text.
export function toIsoDate(text) {
    const match = DAY_FIRST_DATE.exec(text);
    if (!match) return null;
    const [, day, month, year] = match;
    return `${year}-${month}-${day}`;
}

export const isIsoDate = (text) => ISO_DATE.test(text);

const WORDING = {
    duplicate: (row) => ({
        message: `Order ${row.orderId} appears twice. Counting both copies doubles this sale.`,
        fixLabel: 'Remove duplicate',
    }),
    'text-total': (row) => ({
        message: `The line total "${row.total.value}" is stored as text, so totals and charts skip it.`,
        fixLabel: 'Convert to number',
    }),
    'typed-total': (row) => ({
        message: `The line total is typed as ${displayTotal(row)}, but ${row.quantity} x ${row.unitPrice.toFixed(2)} is ${expectedTotal(row).toFixed(2)}.`,
        fixLabel: 'Restore the calculation',
    }),
    'blank-name': () => ({
        message: 'The customer name is blank, so nobody can tell who bought this.',
        fixLabel: `Enter "${SAMPLE_CUSTOMER}"`,
    }),
    'negative-quantity': (row) => ({
        message: `The quantity is ${row.quantity}. A sale cannot have a negative count.`,
        fixLabel: `Change quantity to ${FIXED_QUANTITY}`,
    }),
    'mixed-date': (row) => ({
        message: `The date ${row.date} is not in ISO format (year-month-day), unlike the rest of the column. Read it as day/month/year.`,
        fixLabel: `Use ISO date ${toIsoDate(row.date) || 'YYYY-MM-DD'}`,
    }),
};

function describeProblem(type, row) {
    return {
        key: `${type}:${row.key}`,
        type,
        rowKey: row.key,
        cell: CELL_FOR[type],
        ...WORDING[type](row),
    };
}

// Every open problem, in sheet order. An empty list means the sheet is fixed.
export function findProblems(rows) {
    const problems = [];
    rows.forEach((row, index) => {
        const repeatsEarlier = rows.slice(0, index).some((other) => other.orderId === row.orderId);
        if (repeatsEarlier) problems.push(describeProblem('duplicate', row));
        if (row.total.kind === 'text') problems.push(describeProblem('text-total', row));
        if (row.total.kind === 'number' && row.total.value !== expectedTotal(row)) {
            problems.push(describeProblem('typed-total', row));
        }
        if (row.customer.trim() === '') problems.push(describeProblem('blank-name', row));
        if (row.quantity < 0) problems.push(describeProblem('negative-quantity', row));
        if (!isIsoDate(row.date)) problems.push(describeProblem('mixed-date', row));
    });
    return problems;
}

const replaceAt = (rows, index, next) => rows.map((item, i) => (i === index ? next : item));

// Each fix returns the changed fields, or null when the fix cannot be applied.
const FIXES = {
    'text-total': (row) => ({ total: typedNumber(Number(row.total.value)) }),
    'typed-total': () => ({ total: calculated() }),
    'blank-name': () => ({ customer: SAMPLE_CUSTOMER }),
    'negative-quantity': () => ({ quantity: FIXED_QUANTITY }),
    'mixed-date': (row) => {
        const iso = toIsoDate(row.date);
        return iso ? { date: iso } : null;
    },
};

// Applies one fix by its problem key. A key that matches no open problem (already fixed, removed,
// or empty) changes nothing and returns applied: false, so repeated clicks never count as moves.
export function applyFix(rows, problemKey) {
    const unchanged = { rows, applied: false, cellKey: null, removedRowKey: null };
    if (!problemKey) return unchanged;
    const problem = findProblems(rows).find((item) => item.key === problemKey);
    if (!problem) return unchanged;

    const index = rows.findIndex((row) => row.key === problem.rowKey);
    const row = rows[index];
    if (problem.type === 'duplicate') {
        return {
            rows: rows.filter((_, i) => i !== index),
            applied: true,
            cellKey: null,
            removedRowKey: row.key,
        };
    }

    const change = FIXES[problem.type](row);
    if (!change) return unchanged;
    return {
        rows: replaceAt(rows, index, { ...row, ...change }),
        applied: true,
        cellKey: `${row.key}:${problem.cell}`,
        removedRowKey: null,
    };
}

// The hint names where the first open problem is, without giving the fix.
export function hintFor(rows) {
    const problems = findProblems(rows);
    if (problems.length === 0) return '';
    const first = problems[0];
    const row = rows.find((item) => item.key === first.rowKey);
    const noun = problems.length === 1 ? 'problem' : 'problems';
    return `Start with order ${row.orderId}, the ${CELL_NAMES[first.cell]} cell. ${problems.length} ${noun} left.`;
}

export const isSheetFixed = (rows) => findProblems(rows).length === 0;
