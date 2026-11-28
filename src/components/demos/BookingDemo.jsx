'use client';

import React, { useState } from 'react';

const SERVICES = ['Consultation', 'Follow-up visit', 'Repair check'];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const SLOTS = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00'];

// Made-up starting data.
const SEED = {
    'Monday 10:00': { name: 'Sample customer A', service: 'Consultation' },
    'Monday 14:00': { name: 'Sample customer B', service: 'Repair check' },
    'Tuesday 09:00': { name: 'Sample customer C', service: 'Follow-up visit' },
};

const chip = (active, disabled) =>
    `min-h-[44px] rounded-xl border px-4 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
        disabled
            ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400 line-through'
            : active
                ? 'border-primary-600 bg-primary-600 text-white'
                : 'border-slate-300 bg-white text-slate-800 hover:border-primary-400'
    }`;

const BookingDemo = () => {
    const [view, setView] = useState('customer');
    const [bookings, setBookings] = useState(SEED);
    const [service, setService] = useState(SERVICES[0]);
    const [day, setDay] = useState(DAYS[0]);
    const [slot, setSlot] = useState('');
    const [name, setName] = useState('');
    const [message, setMessage] = useState(null);

    const key = slot ? `${day} ${slot}` : '';
    const taken = Boolean(key && bookings[key]);

    const confirm = (event) => {
        event.preventDefault();
        if (!slot) {
            setMessage({ ok: false, text: 'Pick a time first.' });
            return;
        }
        // The check happens when confirming, not only when the slot list was drawn.
        if (bookings[key]) {
            setMessage({ ok: false, text: `${day} ${slot} was just taken, so this booking was refused. Pick another time.` });
            setSlot('');
            return;
        }
        setBookings({ ...bookings, [key]: { name: name.trim() || 'Guest', service } });
        setMessage({ ok: true, text: `Booked: ${service}, ${day} at ${slot}. Open the staff calendar to see it.` });
        setSlot('');
        setName('');
    };

    const someoneElseBooks = () => {
        setBookings({ ...bookings, [key]: { name: 'Another customer', service } });
        setMessage({ ok: true, text: `Another customer just took ${day} ${slot}. Now press “Confirm booking”.` });
    };

    const cancel = (bookingKey) => {
        const next = { ...bookings };
        delete next[bookingKey];
        setBookings(next);
    };

    return (
        <div>
            <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="View">
                {[['customer', 'Customer app'], ['staff', 'Staff calendar']].map(([id, label]) => (
                    <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)} className={chip(view === id)}>
                        {label}
                    </button>
                ))}
            </div>

            {view === 'customer' ? (
                <form onSubmit={confirm} className="space-y-6">
                    <fieldset>
                        <legend className="mb-2 font-semibold text-slate-900">1. Service</legend>
                        <div className="flex flex-wrap gap-2">
                            {SERVICES.map((item) => (
                                <button key={item} type="button" aria-pressed={service === item} onClick={() => setService(item)} className={chip(service === item)}>
                                    {item}
                                </button>
                            ))}
                        </div>
                    </fieldset>
                    <fieldset>
                        <legend className="mb-2 font-semibold text-slate-900">2. Day</legend>
                        <div className="flex flex-wrap gap-2">
                            {DAYS.map((item) => (
                                <button key={item} type="button" aria-pressed={day === item} onClick={() => { setDay(item); setSlot(''); setMessage(null); }} className={chip(day === item)}>
                                    {item}
                                </button>
                            ))}
                        </div>
                    </fieldset>
                    <fieldset>
                        <legend className="mb-2 font-semibold text-slate-900">3. Time</legend>
                        <div className="flex flex-wrap gap-2">
                            {SLOTS.map((item) => {
                                const booked = Boolean(bookings[`${day} ${item}`]) && slot !== item;
                                return (
                                    <button
                                        key={item}
                                        type="button"
                                        disabled={booked}
                                        aria-pressed={slot === item}
                                        aria-label={booked ? `${item}, already booked` : item}
                                        onClick={() => { setSlot(item); setMessage(null); }}
                                        className={chip(slot === item, booked)}
                                    >
                                        {item}
                                    </button>
                                );
                            })}
                        </div>
                    </fieldset>
                    <div>
                        <label htmlFor="demo-name" className="mb-2 block font-semibold text-slate-900">4. Name (any made-up name)</label>
                        <input
                            id="demo-name"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            maxLength={40}
                            autoComplete="off"
                            className="w-full max-w-sm rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
                        />
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <button type="submit" className="min-h-[48px] rounded-xl bg-gradient-to-r from-primary-500 to-primary-700 px-6 font-semibold text-white">
                            Confirm booking
                        </button>
                        {slot && !taken && (
                            <button type="button" onClick={someoneElseBooks} className={chip(false)}>
                                Try a double booking
                            </button>
                        )}
                    </div>
                </form>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    {DAYS.map((item) => {
                        const rows = SLOTS.filter((time) => bookings[`${item} ${time}`]);
                        return (
                            <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                                <h3 className="mb-2 text-base font-semibold text-slate-900">{item}</h3>
                                {rows.length === 0 && <p className="mb-0 text-sm text-slate-500">No bookings</p>}
                                <ul className="space-y-2">
                                    {rows.map((time) => (
                                        <li key={time} className="rounded-xl border border-slate-200 bg-white p-3 text-sm">
                                            <p className="mb-0 font-semibold text-slate-900">{time}</p>
                                            <p className="mb-0 break-words text-slate-700">{bookings[`${item} ${time}`].name}</p>
                                            <p className="mb-1 text-slate-500">{bookings[`${item} ${time}`].service}</p>
                                            <button type="button" onClick={() => cancel(`${item} ${time}`)} className="min-h-[32px] font-semibold text-primary-700 underline">
                                                Cancel<span className="sr-only"> {item} {time}</span>
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>
            )}

            <p role="status" className={`mt-4 mb-0 min-h-[24px] font-medium ${message?.ok ? 'text-emerald-800' : 'text-red-700'}`}>
                {view === 'customer' ? message?.text : ''}
            </p>
        </div>
    );
};

export default BookingDemo;
