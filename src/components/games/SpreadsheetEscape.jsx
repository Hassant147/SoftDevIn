'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import GameResult from './GameResult';
import { useGameTracking } from './useGameTracking';
import { getGame } from '../../data/games';
import { applyFix, createSheet, displayTotal, findProblems, hintFor } from './spreadsheetLogic';

const SLUG = 'spreadsheet-escape';
const BRIEF =
    'A sales sheet with a duplicate order, a text total, a typed total, a blank name, a negative quantity and mixed date formats. Wants to move it to a web app.';
const CTA_LABEL = 'Talk to us about replacing a spreadsheet';

const COLUMNS = [
    { key: 'order', label: 'Order' },
    { key: 'customer', label: 'Customer' },
    { key: 'product', label: 'Product' },
    { key: 'quantity', label: 'Qty' },
    { key: 'unitPrice', label: 'Unit price' },
    { key: 'total', label: 'Line total' },
    { key: 'date', label: 'Date' },
];

const FOCUS =
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2';

// One cell. A fixed cell morphs into a green card; a cell with a problem in the selected row gets an amber ring.
const Cell = ({ label, flagged, fixed, reduceMotion, className = '', children }) => {
    const ring = flagged ? 'rounded-lg bg-amber-50 px-1.5 py-0.5 ring-2 ring-amber-400' : '';
    return (
        <span className={`min-w-0 break-words ${className}`}>
            <span className="block text-xs text-slate-500 sm:sr-only">{label}</span>
            {fixed ? (
                <motion.span
                    initial={reduceMotion ? false : { scale: 0.7, opacity: 0.4 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.35 }}
                    className="inline-block rounded-lg bg-emerald-50 px-1.5 py-0.5 font-semibold text-emerald-800 ring-2 ring-emerald-400"
                >
                    {children}
                </motion.span>
            ) : (
                <span className={ring}>{children}</span>
            )}
        </span>
    );
};

const SpreadsheetEscape = () => {
    const reduceMotion = useReducedMotion();
    const { start, complete } = useGameTracking(SLUG);
    const ctaText = getGame(SLUG)?.ctaText ?? '';

    const [rows, setRows] = useState(createSheet);
    const [moves, setMoves] = useState(0);
    const [selectedKey, setSelectedKey] = useState(null);
    const [fixedCells, setFixedCells] = useState([]);
    const [hintShown, setHintShown] = useState(false);
    const doneRef = useRef(false);
  const panelRef = useRef(null);
  const resultRef = useRef(null);
  const justFixedRef = useRef(false);

    const problems = useMemo(() => findProblems(rows), [rows]);
    const fixed = problems.length === 0;
    const selectedRow = rows.find((row) => row.key === selectedKey);
    const selectedProblems = problems.filter((problem) => problem.rowKey === selectedKey);

    // Reports the finished round once. The ref stops a second report when effects re-run.
    useEffect(() => {
        if (!fixed || moves === 0 || doneRef.current) return;
        doneRef.current = true;
        complete(`fixed in ${moves} moves`);
    }, [fixed, moves, complete]);

    // Clicking the selected row again clears the selection, matching its aria-pressed state.
    const handleSelect = (rowKey) => {
        start();
        setSelectedKey((current) => (current === rowKey ? null : rowKey));
    };

    const handleFix = (problemKey) => {
        start();
        const result = applyFix(rows, problemKey);
        if (!result.applied) return;
        justFixedRef.current = true;
        setRows(result.rows);
        setMoves((count) => count + 1);
        if (result.cellKey) setFixedCells((cells) => [...cells, result.cellKey]);
        if (result.removedRowKey) setSelectedKey(null);
    };

    // After a fix the button may have been removed, so move focus to the next thing the visitor needs.
    useEffect(() => {
        if (!justFixedRef.current || moves === 0) return;
        justFixedRef.current = false;
        (fixed ? resultRef : panelRef).current?.focus();
    }, [moves, fixed]);

    const handleHint = () => {
        start();
        setHintShown(true);
    };

    const handleReset = () => {
        doneRef.current = false;
        setRows(createSheet());
        setMoves(0);
        setSelectedKey(null);
        setFixedCells([]);
        setHintShown(false);
    };

    const isFlagged = (row, cell) => row.key === selectedKey && selectedProblems.some((problem) => problem.cell === cell);
    const isFixed = (row, cell) => fixedCells.includes(`${row.key}:${cell}`);

    const renderRow = (row) => {
        const selected = row.key === selectedKey;
        const cellProps = (cell) => ({
            flagged: isFlagged(row, cell),
            fixed: isFixed(row, cell),
            reduceMotion: Boolean(reduceMotion),
        });
        return (
            <li key={row.key}>
                <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => handleSelect(row.key)}
                    className={`grid w-full min-w-0 grid-cols-2 gap-x-3 gap-y-2 rounded-xl border p-3 text-left text-sm text-slate-800 transition-colors hover:border-primary-300 sm:grid-cols-7 sm:items-center ${FOCUS} ${
                        selected ? 'border-primary-500 bg-primary-50' : 'border-slate-200 bg-white'
                    }`}
                >
                    <Cell label="Order" {...cellProps('order')} className="font-semibold">
                        {row.orderId}
                    </Cell>
                    <Cell label="Customer" {...cellProps('customer')}>
                        {row.customer === '' ? <em className="text-slate-500">(blank)</em> : row.customer}
                    </Cell>
                    <Cell label="Product" {...cellProps('product')} className="col-span-2 sm:col-span-1">
                        {row.product}
                    </Cell>
                    <Cell label="Qty" {...cellProps('quantity')}>
                        {row.quantity}
                    </Cell>
                    <Cell label="Unit price" {...cellProps('unitPrice')}>
                        {row.unitPrice.toFixed(2)}
                    </Cell>
                    <Cell label="Line total" {...cellProps('total')}>
                        {displayTotal(row)}
                    </Cell>
                    <Cell label="Date" {...cellProps('date')}>
                        {row.date}
                    </Cell>
                </button>
            </li>
        );
    };

    const renderPanel = () => {
        if (!selectedRow) {
            return <p className="text-slate-700">Click a row to check it. Problems in that row appear here with a fix button.</p>;
        }
        if (selectedProblems.length === 0) {
            return <p className="text-slate-700">Nothing is wrong with {selectedRow.orderId}. Pick another row.</p>;
        }
        return (
            <ul className="space-y-4">
                {selectedProblems.map((problem) => (
                    <li key={problem.key} className="min-w-0 space-y-2">
                        <p className="text-slate-800">{problem.message}</p>
                        <button
                            type="button"
                            onClick={() => handleFix(problem.key)}
                            className={`min-h-[44px] max-w-full rounded-xl bg-gradient-to-r from-primary-500 to-primary-700 px-4 py-2 text-left font-semibold text-white ${FOCUS}`}
                        >
                            {problem.fixLabel}
                        </button>
                    </li>
                ))}
            </ul>
        );
    };

    return (
        <div className="min-w-0 space-y-5">
            <p className="text-slate-700">
                Fix the sales sheet. Click a row to check it, then use the button in the panel. Each fix turns its cell green, or removes a duplicate row.
            </p>

            <div className="flex flex-wrap gap-3" aria-live="polite">
                <p className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-900">
                    Problems left: {problems.length}
                </p>
                <p className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-900">Moves: {moves}</p>
            </div>

            <div className="hidden grid-cols-7 gap-3 px-3 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:grid" aria-hidden="true">
                {COLUMNS.map((column) => (
                    <span key={column.key}>{column.label}</span>
                ))}
            </div>

            <ul className="space-y-2" aria-label="Sales sheet rows">
                {rows.map(renderRow)}
            </ul>

            {fixed && moves > 0 ? (
                <div ref={resultRef} tabIndex={-1} className="rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500">
                <GameResult
                    title="Sheet fixed"
                    text={`You fixed every problem in ${moves} moves. A web app would stop most of these at entry: duplicate orders blocked, totals calculated, and dates and names required.`}
                    brief={BRIEF}
                    ctaLabel={CTA_LABEL}
                    ctaText={ctaText}
                    reset={handleReset}
                />
                </div>
            ) : (
                <div className="space-y-4">
                    <section
                        ref={panelRef}
                        tabIndex={-1}
                        aria-live="polite"
                        className="min-w-0 rounded-2xl border border-slate-200 bg-slate-50 p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 sm:p-5"
                    >
                        <h3 className="mb-3 text-base font-semibold text-slate-900">
                            {selectedRow ? `Order ${selectedRow.orderId}` : 'Selected row'}
                        </h3>
                        {renderPanel()}
                    </section>

                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            type="button"
                            onClick={handleHint}
                            className={`min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 font-semibold text-slate-800 ${FOCUS}`}
                        >
                            Show the hint
                        </button>
                        {hintShown && (
                            <p role="status" className="text-sm text-slate-700">
                                {hintFor(rows)}
                            </p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default SpreadsheetEscape;
