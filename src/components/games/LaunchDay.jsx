'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useAnimation, useReducedMotion } from 'framer-motion';
import { FiAlertTriangle, FiCheck, FiCheckCircle, FiPlay } from 'react-icons/fi';
import { games } from '../../data/games';
import GameResult from './GameResult';
import { useGameTracking } from './useGameTracking';
import {
    CHECKS,
    COUNTDOWN_START,
    buildBrief,
    checkLabel,
    describeResult,
    nextCountdown,
    runLaunch,
    toggleCheck,
} from './launchLogic';

const game = games.find((entry) => entry.slug === 'launch-day');
const COUNTDOWN_STEP_MS = 900;
const INCIDENT_STEP_MS = 1400;
const SHAKE_X = [0, -8, 8, -6, 6, 0];
const PHASE_TITLES = {
    prepare: 'Phase A: prepare the release',
    countdown: 'Phase B: launch',
    incidents: 'Phase B: launch',
    done: 'Launch result',
};

const buttonBase =
    'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2';

const Rocket = ({ reduceMotion }) => (
    <motion.svg
        viewBox="0 0 24 24"
        className="h-14 w-14 text-primary-700"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        initial={reduceMotion ? false : { y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
    >
        <path d="M12 2c3 2.5 4.5 6 4.5 10L12 18l-4.5-6C7.5 8 9 4.5 12 2z" />
        <circle cx="12" cy="9" r="1.8" />
        <path d="M7.5 12 4 15v3l3.5-2M16.5 12 20 15v3l-3.5-2" />
        <path d="M10 18.5 12 22l2-3.5" />
    </motion.svg>
);

const LaunchDay = () => {
    const reduceMotion = useReducedMotion();
    const { start, complete } = useGameTracking('launch-day');
    const panelControls = useAnimation();
    const headingRef = useRef(null);
    const focusHeading = useRef(false);
    const reported = useRef(false);

    const [selected, setSelected] = useState([]);
    const [phase, setPhase] = useState('prepare');
    const [count, setCount] = useState(COUNTDOWN_START);
    const [revealed, setRevealed] = useState(0);
    const [run, setRun] = useState(null);

    // Countdown: one step per tick, then the incidents begin.
    useEffect(() => {
        if (phase !== 'countdown') return undefined;
        const timer = setTimeout(() => {
            const next = nextCountdown(count);
            if (next === 0) setPhase('incidents');
            else setCount(next);
        }, COUNTDOWN_STEP_MS);
        return () => clearTimeout(timer);
    }, [phase, count]);

    // Incidents: reveal one per step, then show the result.
    useEffect(() => {
        if (phase !== 'incidents' || !run) return undefined;
        const timer = setTimeout(() => {
            if (revealed < run.totalCount) setRevealed(revealed + 1);
            else setPhase('done');
        }, INCIDENT_STEP_MS);
        return () => clearTimeout(timer);
    }, [phase, revealed, run]);

    // A missed incident shakes the panel. Reduced motion keeps only the colour change.
    useEffect(() => {
        if (phase !== 'incidents' || revealed === 0 || !run) return;
        const latest = run.outcomes[revealed - 1];
        if (!latest.caught && !reduceMotion) {
            panelControls.start({ x: SHAKE_X, transition: { duration: 0.4 } });
        }
    }, [phase, revealed, run, reduceMotion, panelControls]);

    // Report once per round, when the result appears.
    useEffect(() => {
        if (phase !== 'done' || !run || reported.current) return;
        reported.current = true;
        complete(`caught ${run.caughtCount} of ${run.totalCount}`);
    }, [phase, run, complete]);

    // Keyboard users keep their place: move focus to the phase heading after the Launch or Play again button goes away.
    useEffect(() => {
        if (!focusHeading.current) return;
        focusHeading.current = false;
        headingRef.current?.focus();
    }, [phase]);

    useEffect(() => {
        if (phase === 'done') headingRef.current?.focus();
    }, [phase]);

    const handleToggle = (id) => setSelected((current) => toggleCheck(current, id));

    const handleLaunch = () => {
        if (phase !== 'prepare') return;
        start();
        setRun(runLaunch(selected));
        setCount(COUNTDOWN_START);
        setRevealed(0);
        reported.current = false;
        focusHeading.current = true;
        setPhase('countdown');
    };

    const reset = () => {
        setRun(null);
        setRevealed(0);
        setCount(COUNTDOWN_START);
        focusHeading.current = true;
        setPhase('prepare');
    };

    const lastShown = run && revealed > 0 ? run.outcomes[revealed - 1] : null;
    const flashing = phase === 'incidents' && Boolean(lastShown) && !lastShown.caught;
    const result = run ? describeResult(run) : null;
    // One short line per incident for screen readers, instead of re-reading the whole list.
    const announce = lastShown
        ? lastShown.caught
            ? `Caught: ${lastShown.incident.label}.`
            : `Missed: ${lastShown.incident.label}. Outage ${lastShown.outageMinutes} minutes, ${lastShown.sharePct}% of users affected.`
        : '';

    return (
        <div className="min-w-0 space-y-6">
            <h3 ref={headingRef} tabIndex={-1} className="rounded-lg text-xl font-semibold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500">
                {PHASE_TITLES[phase]}
            </h3>

            {phase === 'prepare' && (
                <div className="space-y-6">
                    <p className="leading-relaxed text-slate-700">
                        Pick the release checks you want. Each one can stop a specific problem on launch day. Then start the countdown.
                    </p>
                    <ul className="grid gap-3 sm:grid-cols-2">
                        {CHECKS.map((check) => {
                            const on = selected.includes(check.id);
                            return (
                                <li key={check.id} className="min-w-0">
                                    <button
                                        type="button"
                                        aria-pressed={on}
                                        onClick={() => handleToggle(check.id)}
                                        className={`flex min-h-[56px] w-full min-w-0 items-start gap-3 rounded-xl border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 ${
                                            on ? 'border-primary-500 bg-primary-50' : 'border-slate-200 bg-white hover:border-primary-300'
                                        }`}
                                    >
                                        <span
                                            aria-hidden="true"
                                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${
                                                on ? 'border-primary-600 bg-primary-600 text-white' : 'border-slate-300 bg-white text-transparent'
                                            }`}
                                        >
                                            <FiCheck className="h-4 w-4" />
                                        </span>
                                        <span className="min-w-0 break-words">
                                            <span className="block font-semibold text-slate-900">{check.label}</span>
                                            <span className="block text-sm text-slate-600">{check.note}</span>
                                        </span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                    <button
                        type="button"
                        onClick={handleLaunch}
                        className={`${buttonBase} w-full bg-gradient-to-r from-primary-500 to-primary-700 text-white sm:w-auto`}
                    >
                        <FiPlay className="h-4 w-4" aria-hidden="true" />
                        Start the countdown
                    </button>
                </div>
            )}

            {phase === 'countdown' && (
                <div
                    role="status"
                    aria-live="polite"
                    className="flex min-h-[160px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center"
                >
                    <p className="text-sm font-semibold uppercase tracking-wide text-slate-600">Launching in</p>
                    <motion.p
                        key={count}
                        initial={reduceMotion ? false : { scale: 1.4, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className="text-6xl font-bold text-primary-700"
                    >
                        {count}
                    </motion.p>
                </div>
            )}

            {(phase === 'incidents' || phase === 'done') && run && (
                <div className="space-y-4">
                    {phase === 'incidents' && (
                        <p className="text-slate-700">Six incidents hit in order. Each one names the check that would catch it.</p>
                    )}
                    <p aria-live="polite" className="sr-only">{phase === 'incidents' ? announce : ''}</p>
                    <motion.div
                        animate={panelControls}
                        className="relative min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                    >
                        {flashing && !reduceMotion && (
                            <motion.div
                                key={revealed}
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 bg-red-500"
                                initial={{ opacity: 0.3 }}
                                animate={{ opacity: 0 }}
                                transition={{ duration: 0.6 }}
                            />
                        )}
                        <ol className="relative space-y-3">
                            {run.outcomes.map((outcome, index) => {
                                const shown = index < revealed || phase === 'done';
                                const missedNow = shown && !outcome.caught;
                                const caughtNow = shown && outcome.caught;
                                return (
                                    <li
                                        key={outcome.incident.id}
                                        className={`min-w-0 rounded-xl border p-3 transition-colors ${
                                            missedNow
                                                ? 'border-red-300 bg-red-50'
                                                : caughtNow
                                                  ? 'border-emerald-300 bg-emerald-50'
                                                  : 'border-slate-200 bg-slate-50'
                                        }`}
                                    >
                                        <p className="break-words font-semibold text-slate-900">{outcome.incident.label}</p>
                                        <p className="break-words text-sm text-slate-600">
                                            Check that catches it: {checkLabel(outcome.incident.check)}
                                        </p>
                                        {!shown && <p className="mt-1 text-sm text-slate-500">Incoming</p>}
                                        {caughtNow && (
                                            <p className="mt-1 flex items-start gap-2 text-sm font-medium text-emerald-900">
                                                <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                                                Caught. No outage and no users affected.
                                            </p>
                                        )}
                                        {missedNow && (
                                            <p className="mt-1 flex items-start gap-2 text-sm font-medium text-red-900">
                                                <FiAlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                                                Missed. Outage {outcome.outageMinutes} min, {outcome.sharePct}% of users affected.
                                            </p>
                                        )}
                                    </li>
                                );
                            })}
                        </ol>
                    </motion.div>
                </div>
            )}

            {phase === 'done' && run && result && (
                <div className="min-w-0 space-y-4">
                    {run.succeeded && (
                        <div className="flex justify-center">
                            <Rocket reduceMotion={reduceMotion} />
                        </div>
                    )}
                    <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4">
                        <p className="mb-2 font-semibold text-slate-900">Incidents that got through</p>
                        {run.missedLabels.length ? (
                            <ul className="list-inside list-disc space-y-1 break-words text-slate-700">
                                {run.missedLabels.map((label) => (
                                    <li key={label}>{label}</li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-slate-700">None. Every incident was caught.</p>
                        )}
                    </div>
                    <GameResult
                        title={result.title}
                        text={result.text}
                        brief={buildBrief(selected, run.missedLabels)}
                        ctaLabel={game.ctaLabel}
                        ctaText={game.ctaText}
                        reset={reset}
                    />
                </div>
            )}
        </div>
    );
};

export default LaunchDay;
