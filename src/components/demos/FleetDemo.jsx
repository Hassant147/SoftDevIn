'use client';

import React, { useEffect, useReducer, useState } from 'react';
import { ROUTES, initialState, reducer } from './fleetSim';

const COLORS = ['#4f46e5', '#0f766e', '#b45309'];

const button = 'min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:border-primary-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500';

const FleetDemo = () => {
    const [state, dispatch] = useReducer(reducer, undefined, initialState);
    // Nothing moves until the visitor presses Start.
    const [running, setRunning] = useState(false);

    useEffect(() => {
        if (!running) return undefined;
        const timer = setInterval(() => dispatch({ type: 'tick' }), 600);
        return () => clearInterval(timer);
    }, [running]);

    const waiting = state.drivers.reduce((sum, driver) => sum + driver.queue.length, 0);

    return (
        <div>
            <div className="mb-4 flex flex-wrap gap-3">
                <button type="button" onClick={() => setRunning(!running)} className="min-h-[44px] rounded-xl bg-gradient-to-r from-primary-500 to-primary-700 px-6 text-sm font-semibold text-white">
                    {running ? 'Pause' : 'Start'}
                </button>
                <button type="button" onClick={() => { setRunning(false); dispatch({ type: 'reset' }); }} className={button}>
                    Reset
                </button>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
                <div>
                    <svg viewBox="0 0 600 360" className="w-full rounded-2xl border border-slate-200 bg-slate-50" role="img" aria-label="Dispatcher map with three drivers on sample routes. Their status is listed beside the map.">
                        {[60, 120, 180, 240, 300].map((y) => <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="#e2e8f0" />)}
                        {[100, 200, 300, 400, 500].map((x) => <line key={x} y1="0" y2="360" x1={x} x2={x} stroke="#e2e8f0" />)}
                        {ROUTES.map((route, index) => (
                            <polyline key={index} points={route.map((p) => p.join(',')).join(' ')} fill="none" stroke={COLORS[index]} strokeWidth="3" strokeOpacity="0.25" strokeLinejoin="round" />
                        ))}
                        {state.drivers.map((driver) => (
                            <g key={driver.id} style={{ transform: `translate(${driver.shown[0]}px, ${driver.shown[1]}px)`, transition: 'transform 0.55s linear' }}>
                                <circle r="13" fill={driver.online ? COLORS[driver.id] : '#94a3b8'} />
                                <text textAnchor="middle" dy="5" fontSize="14" fontWeight="700" fill="#fff">{driver.id + 1}</text>
                            </g>
                        ))}
                    </svg>
                    <p className="mt-2 mb-0 text-sm text-slate-500">A grey marker shows the last position the server received.</p>
                </div>

                <div className="space-y-3">
                    {state.drivers.map((driver) => (
                        <div key={driver.id} className="rounded-2xl border border-slate-200 bg-white p-4">
                            <div className="flex items-center justify-between gap-3">
                                <p className="mb-0 font-semibold text-slate-900">
                                    <span className="mr-2 inline-block h-3 w-3 rounded-full" style={{ background: COLORS[driver.id] }} aria-hidden="true" />
                                    {driver.name}
                                </p>
                                <button type="button" onClick={() => dispatch({ type: 'toggle', id: driver.id })} className={button}>
                                    {driver.online ? 'Go offline' : 'Reconnect'}
                                    <span className="sr-only"> {driver.name}</span>
                                </button>
                            </div>
                            <p className="mt-1 mb-0 text-sm text-slate-600">
                                {driver.online ? driver.shownState : `Offline. Last known: ${driver.shownState}. ${driver.queue.length} events on the phone.`}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
                {[['Events accepted', state.received], ['Waiting on phones', waiting], ['Repeats ignored', state.duplicates]].map(([label, value]) => (
                    <div key={label} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                        <dt className="text-xs text-slate-500 sm:text-sm">{label}</dt>
                        <dd className="text-2xl font-bold text-slate-900">{value}</dd>
                    </div>
                ))}
            </dl>
            <ul role="log" aria-label="Network events" className="mt-4 space-y-1 text-sm text-slate-600">
                {state.log.map((line, index) => <li key={`${line}-${index}`}>{line}</li>)}
            </ul>
        </div>
    );
};

export default FleetDemo;
