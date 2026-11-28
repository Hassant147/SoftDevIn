'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight, FiRotateCcw, FiVolume2, FiVolumeX } from 'react-icons/fi';
import Nova from './Nova';
import { useGameTracking } from '../useGameTracking';
import { toBrief } from '../../../data/games';
import {
    ENDINGS, MODULES, SCRIPT, SHIELDS, SHIELD_SLOTS, THREATS, HULL_MAX,
    bossDamage, endingFor, grade, isShielded, levelFor, missionBrief, toggleFeature, toggleShield, totalPoints,
} from './missionLogic';
import { createFlight, stepFlight } from './flight';
import { burst, drawPlanet, drawShieldBubble, drawShip, drawSpace, drawThreat, drawUserOrb, makeStars, stepParticles } from './art';
import { createSound } from './sound';

const Say = ({ line, short, reduceMotion }) => (
    <>
        <div className="hidden sm:block">
            <Nova line={line} reduceMotion={reduceMotion} />
        </div>
        <p className="mb-0 rounded-xl border border-cyan-300/30 bg-slate-950/75 px-3 py-2 text-center text-sm text-slate-100 sm:hidden">
            <strong className="text-cyan-300">Nova:</strong> {short}
        </p>
    </>
);

const glow = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950';
const primary = `inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-500 px-7 font-bold text-white shadow-[0_0_30px_rgba(167,139,250,0.55)] transition-transform hover:scale-105 ${glow}`;
const ghost = `inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 text-sm font-semibold text-white hover:bg-white/15 ${glow}`;

const CHAPTERS = { intro: 'Chapter 1 · The Idea', build: 'Chapter 2 · Build the Ship', shields: 'Chapter 3 · Raise Shields', flight: 'Chapter 4 · Launch Day', report: 'Chapter 5 · Planet Users' };

const screenMotion = (reduceMotion) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 30, scale: 0.97 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, transition: { duration: 0.2 } },
    transition: { duration: 0.45, ease: 'easeOut' },
});

const MissionLaunch = () => {
    const reduceMotion = Boolean(useReducedMotion());
    const { start, complete } = useGameTracking('mission-launch');
    const [scene, setScene] = useState('title');
    const [line, setLine] = useState(0);
    const [modules, setModules] = useState([]);
    const [shields, setShields] = useState([]);
    const [hud, setHud] = useState({ hull: HULL_MAX, score: 0, users: 0, caption: '', tone: 'info', threat: 0 });
    const [result, setResult] = useState(null);
    const [soundOn, setSoundOn] = useState(false);

    const stageRef = useRef(null);
    const canvasRef = useRef(null);
    const soundRef = useRef(null);
    const liveRef = useRef({ scene, modules, shields });
    const inputRef = useRef({ keys: new Set(), pointer: null });
    const flightRef = useRef(null);

    useEffect(() => {
        liveRef.current = { scene, modules, shields };
    }, [scene, modules, shields]);

    const play = useCallback((name) => soundRef.current?.play(name), []);

    const finish = useCallback((state) => {
        const summary = { hull: state.hull, score: state.score, users: state.users, hits: state.hits };
        const ending = endingFor(summary);
        setResult({ ...summary, ending, grade: grade(summary) });
        liveRef.current = { ...liveRef.current, scene: 'report' };
        setScene('report');
        play('win');
        complete(ending);
    }, [complete, play]);

    // One animation loop draws every scene; it reads the latest choices from a ref.
    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let width = 0;
        let height = 0;
        let stars = [];
        let frame = 0;
        let last = performance.now();
        let clock = 0;
        const particles = [];

        const resize = () => {
            const rect = canvas.parentElement.getBoundingClientRect();
            const ratio = Math.min(2, window.devicePixelRatio || 1);
            width = rect.width;
            height = rect.height;
            canvas.width = width * ratio;
            canvas.height = height * ratio;
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
            stars = makeStars(Math.round((width * height) / 3200), width, height);
            if (flightRef.current) {
                flightRef.current.width = width;
                flightRef.current.height = height;
            }
        };
        resize();
        const observer = new ResizeObserver(resize);
        observer.observe(canvas.parentElement);

        const flightFrame = (dt) => {
            const { modules: parts, shields: active } = liveRef.current;
            if (!flightRef.current) flightRef.current = createFlight(width, height, active);
            const state = flightRef.current;
            const { keys, pointer } = inputRef.current;
            const input = {
                dx: (keys.has('ArrowRight') ? 1 : 0) - (keys.has('ArrowLeft') ? 1 : 0),
                dy: (keys.has('ArrowDown') ? 1 : 0) - (keys.has('ArrowUp') ? 1 : 0),
                targetX: pointer?.x,
                targetY: pointer?.y,
            };
            const events = stepFlight(state, dt, input);
            let caption = null;
            events.forEach((event) => {
                if (event.type === 'warn') {
                    play('warn');
                    caption = {
                        caption: `${event.threat.name} incoming! ${event.shielded ? 'Your shield will hold.' : 'No shield for this. DODGE!'}`,
                        tone: event.shielded ? 'good' : 'bad',
                        threat: THREATS.findIndex((item) => item.id === event.threat.id) + 1,
                    };
                } else if (event.type === 'block') {
                    play('block');
                    burst(particles, event.x, event.y, event.colour, 70, 380);
                    caption = { caption: `Blocked: ${event.threat.label}.`, tone: 'good' };
                } else if (event.type === 'hit') {
                    play('hit');
                    burst(particles, state.ship.x, state.ship.y, '#fb923c', event.boss ? 60 : 18, 280);
                    if (event.boss) caption = { caption: `Hit! ${event.threat.label}. Hull -${event.damage}.`, tone: 'bad' };
                } else if (event.type === 'dodge') {
                    caption = { caption: `Dodged ${event.threat.name}. Nice flying, Captain.`, tone: 'good' };
                } else if (event.type === 'user') {
                    play('user');
                    burst(particles, event.x, event.y, '#fde047', 14, 160);
                }
            });

            ctx.save();
            if (state.shake && !reduceMotion) ctx.translate((Math.random() - 0.5) * state.shake * 18, (Math.random() - 0.5) * state.shake * 18);
            drawSpace(ctx, width, height, stars, clock, 320);
            state.orbs.forEach((orb) => drawUserOrb(ctx, orb.x, orb.y, clock));
            state.threats.forEach((threat) => {
                drawThreat(ctx, threat, clock);
                if (threat.boss) {
                    ctx.fillStyle = '#ffffff';
                    ctx.font = 'bold 13px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText(threat.info.name, Math.min(width - 70, threat.x), Math.max(16, threat.y - threat.r - 12));
                }
            });
            drawShip(ctx, state.ship.x, state.ship.y, state.size, parts, clock, 1.3);
            drawShieldBubble(ctx, state.ship.x, state.ship.y, state.size * 0.72, SHIELDS.filter((s) => active.includes(s.id)).map((s) => s.colour), clock, state.flash);
            stepParticles(ctx, particles, dt);
            ctx.restore();

            if (events.length) {
                setHud((current) => ({ ...current, hull: state.hull, score: state.score, users: state.users, ...(caption || {}) }));
            }
            if (state.done) {
                flightRef.current = null;
                finish(state);
            }
        };

        const sceneFrame = (dt, current) => {
            const { modules: parts, shields: active } = liveRef.current;
            const narrow = width < 620;
            const size = Math.min(width * 0.36, height * 0.34, 210);
            const bob = reduceMotion ? 0 : Math.sin(clock * 1.4) * 8;
            drawSpace(ctx, width, height, stars, clock, reduceMotion ? 0 : 18);
            if (current === 'title' || current === 'intro') {
                drawPlanet(ctx, width * 0.84, height * 0.24, Math.min(width, height) * 0.11, clock);
                const drift = reduceMotion ? 0.5 : (clock * 0.07) % 1.4;
                drawShip(ctx, -80 + drift * (width + 160), height * (narrow ? 0.27 : 0.55) + Math.sin(clock) * 16, size * 0.55, ['ai-documents', 'live-map', 'payments'], clock);
            } else if (current === 'build') {
                drawShip(ctx, width * (narrow ? 0.5 : 0.27), narrow ? 100 + bob * 0.5 : height * 0.56 + bob, narrow ? size * 0.55 : size, parts, clock, 0.6);
            } else if (current === 'shields') {
                const x = width * (narrow ? 0.5 : 0.27);
                const y = narrow ? 100 + bob * 0.5 : height * 0.56 + bob;
                const s = narrow ? size * 0.48 : size * 0.85;
                drawShip(ctx, x, y, s, parts, clock, 0.6);
                drawShieldBubble(ctx, x, y, s * 0.75, SHIELDS.filter((item) => active.includes(item.id)).map((item) => item.colour), clock, 0.5);
            } else if (current === 'report') {
                drawPlanet(ctx, width * 0.5, height * 1.12, Math.max(width * 0.4, height * 0.36), clock);
                if (!reduceMotion && Math.random() < dt * 2.2) {
                    burst(particles, Math.random() * width, Math.random() * height * 0.4, ['#f472b6', '#fde047', '#67e8f9', '#a3e635'][Math.floor(Math.random() * 4)], 36, 170);
                }
            }
            stepParticles(ctx, particles, dt);
        };

        const loop = (now) => {
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            clock += dt;
            const current = liveRef.current.scene;
            if (current === 'flight') flightFrame(dt);
            else sceneFrame(dt, current);
            frame = requestAnimationFrame(loop);
        };
        frame = requestAnimationFrame(loop);

        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
        };
    }, [finish, play, reduceMotion]);

    useEffect(() => () => soundRef.current?.close(), []);

    // Arrow keys steer only during the flight, so they still scroll the page elsewhere.
    useEffect(() => {
        if (scene !== 'flight') return undefined;
        const { keys } = inputRef.current;
        const down = (event) => {
            if (!event.key.startsWith('Arrow')) return;
            event.preventDefault();
            keys.add(event.key);
            inputRef.current.pointer = null;
        };
        const up = (event) => keys.delete(event.key);
        window.addEventListener('keydown', down);
        window.addEventListener('keyup', up);
        return () => {
            window.removeEventListener('keydown', down);
            window.removeEventListener('keyup', up);
            keys.clear();
        };
    }, [scene]);

    const go = (next) => {
        play('click');
        setLine(0);
        setScene(next);
    };

    const begin = () => {
        start();
        go('intro');
        stageRef.current?.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
    };

    const launch = () => {
        flightRef.current = null;
        inputRef.current.pointer = null;
        setHud({ hull: HULL_MAX, score: 0, users: 0, caption: SCRIPT.flight, tone: 'info', threat: 0 });
        play('launch');
        setScene('flight');
        stageRef.current?.focus({ preventScroll: true });
        stageRef.current?.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
    };

    // For players who prefer not to steer: unshielded threats hit, shielded ones are blocked.
    const autopilot = () => {
        const hits = THREATS.filter((threat) => !isShielded(threat, shields)).length;
        finish({ hull: Math.max(0, HULL_MAX - hits * bossDamage(shields)), score: (THREATS.length - hits) * 250, users: 0, hits });
    };

    const restart = () => {
        setModules([]);
        setShields([]);
        setResult(null);
        go('title');
    };

    const steer = (event) => {
        if (scene !== 'flight') return;
        const rect = canvasRef.current.getBoundingClientRect();
        inputRef.current.pointer = { x: event.clientX - rect.left - 20, y: event.clientY - rect.top - (event.pointerType === 'touch' ? 50 : 0) };
    };

    const toggleSound = () => {
        if (!soundRef.current) soundRef.current = createSound();
        if (soundOn) {
            soundRef.current.close();
            soundRef.current = null;
        } else {
            soundRef.current.enable();
            soundRef.current.play('module');
        }
        setSoundOn(!soundOn);
    };

    const level = levelFor(totalPoints(modules));
    const motionProps = screenMotion(reduceMotion);

    return (
        <div
            ref={stageRef}
            tabIndex={-1}
            className={`relative h-[min(760px,calc(100svh-180px))] min-h-[540px] scroll-mt-24 sm:h-[min(760px,calc(100svh-110px))] overflow-hidden rounded-3xl border border-violet-500/40 bg-slate-950 text-white shadow-[0_30px_80px_-20px_rgba(76,29,149,0.65)] ${glow}`}
        >
            <canvas
                ref={canvasRef}
                onPointerMove={steer}
                onPointerDown={steer}
                className={`absolute inset-0 h-full w-full ${scene === 'flight' ? 'cursor-crosshair touch-none' : ''}`}
                role="img"
                aria-label="Animated space scene with your ship"
            />

            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-3">
                <span className="rounded-full bg-black/45 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-violet-200 backdrop-blur">
                    {CHAPTERS[scene] || 'An interactive story'}
                </span>
                <button type="button" onClick={toggleSound} aria-pressed={soundOn} className={`pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-black/45 backdrop-blur ${glow}`}>
                    {soundOn ? <FiVolume2 aria-hidden="true" className="!text-white" /> : <FiVolumeX aria-hidden="true" className="!text-white" />}
                    <span className="sr-only">Sound</span>
                </button>
            </div>

            <AnimatePresence mode="wait">
                {scene === 'title' && (
                    <motion.div key="title" {...motionProps} className="absolute inset-0 flex flex-col items-center justify-end gap-5 p-6 pb-14 text-center">
                        <p className="mb-0 text-sm font-bold uppercase tracking-[0.4em] text-cyan-300">A SoftDevIn story</p>
                        <h2 className="mb-0 bg-gradient-to-b from-white via-violet-200 to-fuchsia-400 bg-clip-text font-heading text-5xl font-black leading-none text-transparent drop-shadow-[0_0_25px_rgba(167,139,250,0.6)] sm:text-7xl">
                            MISSION:<br />LAUNCH
                        </h2>
                        <p className="mb-0 max-w-md text-slate-300">Turn an idea into a ship, survive launch day and reach your first users. About two minutes.</p>
                        <button type="button" onClick={begin} className={primary}>
                            Start the mission <FiArrowRight aria-hidden="true" className="!text-white" />
                        </button>
                    </motion.div>
                )}

                {scene === 'intro' && (
                    <motion.div key="intro" {...motionProps} className="absolute inset-x-0 bottom-0 space-y-3 p-4 sm:p-6">
                        <Nova line={SCRIPT.intro[line]} reduceMotion={reduceMotion} />
                        <div className="flex justify-between gap-3">
                            <button type="button" onClick={() => go('build')} className={ghost}>Skip story</button>
                            <button
                                type="button"
                                onClick={() => (line < SCRIPT.intro.length - 1 ? setLine(line + 1) : go('build'))}
                                className={primary}
                            >
                                {line < SCRIPT.intro.length - 1 ? 'Continue' : 'Open the shipyard'}
                            </button>
                        </div>
                    </motion.div>
                )}

                {scene === 'build' && (
                    <motion.div key="build" {...motionProps} className="absolute inset-0 flex flex-col justify-end gap-2 p-3 pt-[140px] sm:ml-auto sm:w-[54%] sm:justify-center sm:p-5 sm:pt-14">
                        <Say line={SCRIPT.build[0]} short="Choose what your app truly needs." reduceMotion={reduceMotion} />
                        <div className="grid min-h-0 grid-cols-2 gap-2 overflow-y-auto">
                            {MODULES.map((module) => {
                                const on = modules.includes(module.id);
                                return (
                                    <motion.button
                                        key={module.id}
                                        type="button"
                                        whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                                        aria-pressed={on}
                                        onClick={() => { play('module'); setModules(toggleFeature(modules, module.id)); }}
                                        className={`min-h-[52px] rounded-xl border px-3 py-2 text-left text-xs font-semibold leading-tight backdrop-blur sm:text-sm ${glow} ${
                                            on ? 'border-cyan-300 bg-cyan-400/25 shadow-[0_0_18px_rgba(34,211,238,0.45)]' : 'border-white/15 bg-black/50 hover:border-violet-300'
                                        }`}
                                    >
                                        {on ? '✓ ' : '+ '}{module.label}
                                    </motion.button>
                                );
                            })}
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="mb-0 text-sm text-slate-300" aria-live="polite">
                                Ship class: <strong className="text-cyan-300">{modules.length ? level.label : 'Empty hull'}</strong>
                            </p>
                            <button type="button" disabled={!modules.length} onClick={() => go('shields')} className={`${primary} disabled:cursor-not-allowed disabled:opacity-40`}>
                                Ship is ready
                            </button>
                        </div>
                    </motion.div>
                )}

                {scene === 'shields' && (
                    <motion.div key="shields" {...motionProps} className="absolute inset-0 flex flex-col justify-end gap-2 p-3 pt-[140px] sm:ml-auto sm:w-[54%] sm:justify-center sm:p-5 sm:pt-14">
                        <Say line={SCRIPT.shields[0]} short="Power for four shields. Choose well." reduceMotion={reduceMotion} />
                        <div className="flex items-center gap-2" aria-live="polite">
                            {Array.from({ length: SHIELD_SLOTS }, (_, i) => (
                                <span key={i} className={`h-2.5 flex-1 rounded-full transition-all ${i < shields.length ? 'bg-cyan-300 shadow-[0_0_12px_#67e8f9]' : 'bg-white/15'}`} />
                            ))}
                            <span className="text-xs font-bold text-cyan-200">{SHIELD_SLOTS - shields.length} power left</span>
                        </div>
                        <div className="grid min-h-0 grid-cols-2 gap-2 overflow-y-auto">
                            {SHIELDS.map((shield) => {
                                const on = shields.includes(shield.id);
                                const full = !on && shields.length >= SHIELD_SLOTS;
                                return (
                                    <motion.button
                                        key={shield.id}
                                        type="button"
                                        whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                                        aria-pressed={on}
                                        disabled={full}
                                        onClick={() => { play('module'); setShields(toggleShield(shields, shield.id)); }}
                                        style={on ? { borderColor: shield.colour, boxShadow: `0 0 18px ${shield.colour}88` } : undefined}
                                        className={`min-h-[56px] rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-left leading-tight backdrop-blur disabled:opacity-35 ${glow}`}
                                    >
                                        <span className="block text-sm font-bold" style={{ color: shield.colour }}>{shield.name}</span>
                                        <span className="block text-xs text-slate-300">{shield.real}</span>
                                    </motion.button>
                                );
                            })}
                        </div>
                        <div className="flex justify-between gap-2">
                            <button type="button" onClick={() => go('build')} className={ghost}>Back</button>
                            <button type="button" disabled={!shields.length} onClick={launch} className={`${primary} disabled:cursor-not-allowed disabled:opacity-40`}>
                                LAUNCH
                            </button>
                        </div>
                    </motion.div>
                )}

                {scene === 'flight' && (
                    <motion.div key="flight" {...motionProps} className="pointer-events-none absolute inset-0 flex flex-col justify-between p-3 pt-16">
                        <div className="flex items-start justify-between gap-3">
                            <div className="w-40 rounded-xl bg-black/50 p-2 backdrop-blur sm:w-56">
                                <div className="mb-1 flex justify-between text-xs font-bold"><span>Hull</span><span>{hud.hull}%</span></div>
                                <div className="h-2.5 overflow-hidden rounded-full bg-white/15">
                                    <div className={`h-full rounded-full transition-all duration-300 ${hud.hull > 50 ? 'bg-emerald-400' : hud.hull > 25 ? 'bg-amber-400' : 'bg-rose-500'}`} style={{ width: `${hud.hull}%` }} />
                                </div>
                            </div>
                            <div className="rounded-xl bg-black/50 px-3 py-2 text-right text-xs font-bold backdrop-blur">
                                <p className="mb-0 text-lg text-yellow-300">{hud.score}</p>
                                <p className="mb-0 text-slate-300">{hud.users} users · threat {hud.threat}/{THREATS.length}</p>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <motion.p
                                key={hud.caption}
                                initial={reduceMotion ? false : { scale: 0.85, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                role="status"
                                className={`mx-auto mb-0 max-w-lg rounded-xl border px-4 py-2 text-center text-sm font-bold backdrop-blur ${
                                    hud.tone === 'bad' ? 'border-rose-400 bg-rose-950/80 text-rose-100' : hud.tone === 'good' ? 'border-emerald-400 bg-emerald-950/80 text-emerald-100' : 'border-white/20 bg-black/60'
                                }`}
                            >
                                {hud.caption}
                            </motion.p>
                            <button type="button" onClick={autopilot} className={`${ghost} pointer-events-auto mx-auto flex`}>Use autopilot</button>
                        </div>
                    </motion.div>
                )}

                {scene === 'report' && result && (
                    <motion.div key="report" {...motionProps} className="absolute inset-0 overflow-y-auto p-3 pt-14 sm:p-6 sm:pt-16">
                        <div className="mx-auto max-w-xl space-y-3 text-center">
                            <motion.p
                                initial={reduceMotion ? false : { scale: 4, rotate: -30, opacity: 0 }}
                                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                                transition={{ type: 'spring', stiffness: 160, damping: 13, delay: 0.25 }}
                                className="mx-auto mb-0 flex h-16 w-16 items-center justify-center rounded-full border-4 border-yellow-300 bg-black/50 text-3xl font-black sm:h-24 sm:w-24 sm:text-5xl text-yellow-300 shadow-[0_0_40px_rgba(253,224,71,0.6)]"
                            >
                                <span className="sr-only">Grade </span>{result.grade}
                            </motion.p>
                            <h2 className="mb-0 font-heading text-2xl font-black text-white sm:text-3xl">{ENDINGS[result.ending].title}</h2>
                            <Say line={ENDINGS[result.ending].line} short={ENDINGS[result.ending].line} reduceMotion={reduceMotion} />
                            <dl className="grid grid-cols-3 gap-2">
                                {[['Score', result.score], ['Users aboard', result.users], ['Hull', `${result.hull}%`]].map(([label, value]) => (
                                    <div key={label} className="rounded-xl border border-white/15 bg-black/55 p-2 backdrop-blur">
                                        <dt className="text-xs text-slate-300">{label}</dt>
                                        <dd className="text-xl font-black text-cyan-200">{value}</dd>
                                    </div>
                                ))}
                            </dl>
                            <p className="mb-0 rounded-xl bg-black/60 p-2 text-xs text-slate-200 backdrop-blur sm:p-3 sm:text-sm">
                                In real life your ship is a <strong className="text-cyan-300">{level.label}</strong> level app: roughly {level.timeframe}, delivered in stages. These are rough guides, and a proposal sets the real scope.
                            </p>
                            <div className="flex flex-wrap justify-center gap-3">
                                <Link href={`/custom-order?brief=${encodeURIComponent(toBrief(missionBrief(modules, shields)))}`} className={primary}>
                                    Build this ship for real <FiArrowRight aria-hidden="true" className="!text-white" />
                                </Link>
                                <button type="button" onClick={restart} className={ghost}>
                                    <FiRotateCcw aria-hidden="true" className="!text-white" /> Fly again
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MissionLaunch;
