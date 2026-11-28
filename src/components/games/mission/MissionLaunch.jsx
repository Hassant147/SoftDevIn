'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiHelpCircle, FiPause, FiPlay, FiVolume2, FiVolumeX } from 'react-icons/fi';
import { PiHandSwipeRightDuotone } from 'react-icons/pi';
import { useGameTracking } from '../useGameTracking';
import {
    EXAMPLE_MODULES, EXAMPLE_SHIELDS, HULL_MAX, SHIELDS, THREATS,
    endingFor, starsFor, summarise, toggleFeature, toggleShield,
} from './missionLogic';
import { createFlight, stepFlight } from './flight';
import { burst, drawPlanet, drawShieldBubble, drawShip, drawSpace, drawThreat, drawUserOrb, makeStars, stepParticles } from './art';
import { createSound } from './sound';
import { Build, Guide, HelpDialog, Protect, Ready, Report, Stepper, Title, ghost, glow } from './screens';

const STEP_OF = { build: 0, shields: 1, ready: 2, flight: 2, report: 3 };
const COUNTDOWN = 3;

// A coloured ring and a plain label tell the player at a glance whether a problem can hurt.
function drawProblemLabel(ctx, threat, width, clock) {
    const colour = threat.shielded ? '#4ade80' : '#fb7185';
    ctx.save();
    ctx.strokeStyle = colour;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(threat.x, threat.y, threat.r + 10 + (threat.shielded ? 0 : Math.sin(clock * 10) * 3), 0, Math.PI * 2);
    ctx.stroke();
    const lines = [threat.info.name, threat.shielded ? 'You are protected' : 'Move out of the way!'];
    const x = Math.max(80, Math.min(width - 80, threat.x));
    const top = threat.y - threat.r - 52;
    const y = top < 120 ? threat.y + threat.r + 18 : top;
    ctx.fillStyle = 'rgba(2,6,23,0.85)';
    ctx.beginPath();
    ctx.roundRect(x - 76, y, 152, 38, 8);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(lines[0], x, y + 15);
    ctx.font = 'bold 12px sans-serif';
    ctx.fillStyle = colour;
    ctx.fillText(lines[1], x, y + 31);
    ctx.restore();
}

const freshHud = () => ({ hull: HULL_MAX, users: 0, problem: 0, caption: 'Collect the yellow dots!', tone: 'info' });

const MissionLaunch = () => {
    const reduceMotion = Boolean(useReducedMotion());
    const { start, complete } = useGameTracking('mission-launch');
    const [scene, setScene] = useState('title');
    const [modules, setModules] = useState([]);
    const [shields, setShields] = useState([]);
    const [hud, setHud] = useState(freshHud);
    const [count, setCount] = useState(0);
    const [paused, setPaused] = useState(false);
    const [help, setHelp] = useState(false);
    const [result, setResult] = useState(null);
    const [soundOn, setSoundOn] = useState(false);

    const stageRef = useRef(null);
    const canvasRef = useRef(null);
    const soundRef = useRef(null);
    const liveRef = useRef({ scene, modules, shields, frozen: false });
    const inputRef = useRef({ keys: new Set(), pointer: null, drag: null });
    const flightRef = useRef(null);

    const frozen = paused || help || count > 0;
    useEffect(() => {
        liveRef.current = { scene, modules, shields, frozen };
    }, [scene, modules, shields, frozen]);

    const play = useCallback((name) => soundRef.current?.play(name), []);

    const finish = useCallback((state) => {
        const facts = { hull: state.hull, users: state.users, hits: state.hits };
        const ending = endingFor(facts);
        setResult({ ...facts, ending, stars: starsFor(facts), summary: summarise(state.outcomes) });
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
            const { modules: parts, shields: active, frozen: stopped } = liveRef.current;
            if (!flightRef.current) flightRef.current = createFlight(width, height, active);
            const state = flightRef.current;
            const { keys, pointer } = inputRef.current;
            const events = stopped ? [] : stepFlight(state, dt, {
                dx: (keys.has('ArrowRight') ? 1 : 0) - (keys.has('ArrowLeft') ? 1 : 0),
                dy: (keys.has('ArrowDown') ? 1 : 0) - (keys.has('ArrowUp') ? 1 : 0),
                targetX: pointer?.x,
                targetY: pointer?.y,
            });

            let update = null;
            events.forEach((event) => {
                if (event.type === 'warn') {
                    play('warn');
                    update = {
                        problem: event.number,
                        caption: event.shielded
                            ? `Coming: ${event.threat.name}. Your protection will stop it.`
                            : `Coming: ${event.threat.name}. Move out of its way!`,
                        tone: event.shielded ? 'good' : 'bad',
                    };
                } else if (event.type === 'block') {
                    play('block');
                    burst(particles, event.x, event.y, event.colour, 70, 380);
                    update = { caption: `Stopped: ${event.threat.name}. Nice choice!`, tone: 'good' };
                } else if (event.type === 'hit') {
                    play('hit');
                    burst(particles, state.ship.x, state.ship.y, '#fb923c', event.boss ? 60 : 14, 260);
                    if (event.boss) update = { caption: `Ouch! ${event.threat.name} hit your ship.`, tone: 'bad' };
                } else if (event.type === 'dodge') {
                    update = { caption: `Great dodge! You avoided ${event.threat.name}.`, tone: 'good' };
                } else if (event.type === 'user') {
                    play('user');
                    burst(particles, event.x, event.y, '#fde047', 14, 160);
                }
            });

            ctx.save();
            if (state.shake && !reduceMotion && !stopped) ctx.translate((Math.random() - 0.5) * state.shake * 16, (Math.random() - 0.5) * state.shake * 16);
            drawSpace(ctx, width, height, stars, clock, stopped ? 0 : 220);
            state.orbs.forEach((orb) => drawUserOrb(ctx, orb.x, orb.y, clock));
            drawShip(ctx, state.ship.x, state.ship.y, state.size, parts, clock, 1.2);
            drawShieldBubble(ctx, state.ship.x, state.ship.y, state.size * 0.72, SHIELDS.filter((s) => active.includes(s.id)).map((s) => s.colour), clock, state.flash);
            state.threats.forEach((threat) => {
                drawThreat(ctx, threat, clock);
                if (threat.boss) drawProblemLabel(ctx, threat, width, clock);
            });
            stepParticles(ctx, particles, dt);
            ctx.restore();

            if (events.length) setHud((current) => ({ ...current, hull: state.hull, users: state.users, ...(update || {}) }));
            if (state.done) {
                flightRef.current = null;
                finish(state);
            }
        };

        const sceneFrame = (dt, current) => {
            const { modules: parts, shields: active } = liveRef.current;
            const narrow = width < 620;
            const size = Math.min(width * 0.36, height * 0.34, 200);
            const bob = reduceMotion ? 0 : Math.sin(clock * 1.4) * 6;
            drawSpace(ctx, width, height, stars, clock, reduceMotion ? 0 : 18);
            if (current === 'title' || current === 'guide') {
                drawPlanet(ctx, width * 0.84, height * 0.2, Math.min(width, height) * 0.1, clock);
                if (current === 'title') {
                    const drift = reduceMotion ? 0.5 : (clock * 0.07) % 1.4;
                    drawShip(ctx, -80 + drift * (width + 160), height * (narrow ? 0.27 : 0.4) + Math.sin(clock) * 14, size * 0.55, ['ai-documents', 'live-map', 'payments'], clock);
                }
            } else if (current === 'build' || current === 'shields') {
                const x = width * (narrow ? 0.5 : 0.22);
                const y = narrow ? 96 + bob * 0.5 : height * 0.52 + bob;
                const s = narrow ? Math.min(size * 0.55, 72) : size * 0.85;
                drawShip(ctx, x, y, s, parts, clock, 0.6);
                if (current === 'shields') {
                    drawShieldBubble(ctx, x, y, s * 0.75, SHIELDS.filter((item) => active.includes(item.id)).map((item) => item.colour), clock, 0.5);
                }
            } else if (current === 'report') {
                drawPlanet(ctx, width * 0.5, height * 1.15, Math.max(width * 0.4, height * 0.34), clock);
                if (!reduceMotion && Math.random() < dt * 2) {
                    burst(particles, Math.random() * width, Math.random() * height * 0.3, ['#f472b6', '#fde047', '#67e8f9', '#a3e635'][Math.floor(Math.random() * 4)], 30, 160);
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

    // 3, 2, 1 before the flight begins. Opening help holds the countdown.
    useEffect(() => {
        if (scene !== 'flight' || count === 0 || help) return undefined;
        const timer = setTimeout(() => setCount((value) => value - 1), 800);
        return () => clearTimeout(timer);
    }, [scene, count, help]);

    // Pause if the player switches tab or app mid-flight.
    useEffect(() => {
        const onHide = () => document.hidden && liveRef.current.scene === 'flight' && setPaused(true);
        document.addEventListener('visibilitychange', onHide);
        return () => document.removeEventListener('visibilitychange', onHide);
    }, []);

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

    const intoView = () => stageRef.current?.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });

    const go = (next) => {
        play('click');
        setScene(next);
        intoView();
    };

    const takeOff = () => {
        flightRef.current = null;
        inputRef.current.pointer = null;
        setHud(freshHud());
        setPaused(false);
        setCount(COUNTDOWN);
        play('launch');
        setScene('flight');
        stageRef.current?.focus({ preventScroll: true });
        intoView();
    };

    const restart = () => {
        setModules([]);
        setShields([]);
        setResult(null);
        go('title');
    };

    // Mouse: the ship follows the pointer. Touch: dragging moves the ship, so the finger never covers it.
    const pointerPosition = (event) => {
        const rect = canvasRef.current.getBoundingClientRect();
        return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const pointerDown = (event) => {
        if (scene !== 'flight' || !flightRef.current) return;
        const at = pointerPosition(event);
        if (event.pointerType === 'mouse') inputRef.current.pointer = at;
        else inputRef.current.drag = { from: at, ship: { x: flightRef.current.ship.x, y: flightRef.current.ship.y } };
    };
    const pointerMove = (event) => {
        if (scene !== 'flight') return;
        const at = pointerPosition(event);
        const { drag } = inputRef.current;
        if (event.pointerType === 'mouse') inputRef.current.pointer = at;
        else if (drag) inputRef.current.pointer = { x: drag.ship.x + (at.x - drag.from.x) * 1.3, y: drag.ship.y + (at.y - drag.from.y) * 1.3 };
    };
    const pointerUp = () => {
        inputRef.current.drag = null;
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

    const closeHelp = useCallback(() => setHelp(false), []);
    const iconButton = `pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-black/55 !text-white backdrop-blur ${glow}`;

    return (
        <div
            ref={stageRef}
            tabIndex={-1}
            className="mission-stage relative h-[min(780px,calc(100svh-96px))] min-h-[540px] scroll-mt-20 overflow-hidden rounded-3xl border border-violet-500/40 bg-slate-950 text-white shadow-[0_30px_80px_-20px_rgba(76,29,149,0.65)] focus:outline-none"
        >
            <canvas
                ref={canvasRef}
                onPointerDown={pointerDown}
                onPointerMove={pointerMove}
                onPointerUp={pointerUp}
                onPointerCancel={pointerUp}
                className={`absolute inset-0 h-full w-full ${scene === 'flight' ? 'cursor-crosshair touch-none' : ''}`}
                role="img"
                aria-label="Animated space scene with your spaceship"
            />

            <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-2 p-3">
                {scene in STEP_OF ? <Stepper step={STEP_OF[scene]} /> : <span />}
                <div className="flex gap-2">
                    <button type="button" onClick={() => setHelp(true)} className={iconButton}>
                        <FiHelpCircle aria-hidden="true" className="h-5 w-5" />
                        <span className="sr-only">How to play</span>
                    </button>
                    <button type="button" onClick={toggleSound} aria-pressed={soundOn} className={iconButton}>
                        {soundOn ? <FiVolume2 aria-hidden="true" className="h-5 w-5" /> : <FiVolumeX aria-hidden="true" className="h-5 w-5" />}
                        <span className="sr-only">Sound</span>
                    </button>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {scene === 'title' && <Title key="title" reduceMotion={reduceMotion} onStart={() => { start(); go('guide'); }} />}
                {scene === 'guide' && <Guide key="guide" reduceMotion={reduceMotion} onNext={() => go('build')} />}
                {scene === 'build' && (
                    <Build
                        key="build"
                        reduceMotion={reduceMotion}
                        modules={modules}
                        onToggle={(id) => { play('module'); setModules(toggleFeature(modules, id)); }}
                        onExample={() => { play('module'); setModules(EXAMPLE_MODULES); }}
                        onNext={() => go('shields')}
                    />
                )}
                {scene === 'shields' && (
                    <Protect
                        key="shields"
                        reduceMotion={reduceMotion}
                        shields={shields}
                        onToggle={(id) => { play('module'); setShields(toggleShield(shields, id)); }}
                        onExample={() => { play('module'); setShields(EXAMPLE_SHIELDS); }}
                        onBack={() => go('build')}
                        onNext={() => go('ready')}
                    />
                )}
                {scene === 'ready' && <Ready key="ready" reduceMotion={reduceMotion} shields={shields} onFly={takeOff} onBack={() => go('shields')} />}
                {scene === 'flight' && (
                    <motion.div key="flight" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pointer-events-none absolute inset-0 flex flex-col justify-between p-3 pt-16">
                        <div className="flex items-start justify-between gap-2">
                            <div className="w-40 rounded-xl bg-black/60 p-2 sm:w-56">
                                <div className="mb-1 flex justify-between text-xs font-bold"><span>Ship health</span><span>{hud.hull}%</span></div>
                                <div className="h-3 overflow-hidden rounded-full bg-white/15">
                                    <div className={`h-full rounded-full transition-all duration-300 ${hud.hull > 50 ? 'bg-emerald-400' : hud.hull > 25 ? 'bg-amber-400' : 'bg-rose-500'}`} style={{ width: `${hud.hull}%` }} />
                                </div>
                            </div>
                            <div className="rounded-xl bg-black/60 px-3 py-2 text-right text-xs font-bold">
                                <p className="mb-0 text-yellow-300">{hud.users} {hud.users === 1 ? 'user' : 'users'}</p>
                                <p className="mb-0 text-slate-200">{hud.problem ? `Problem ${hud.problem} of ${THREATS.length}` : `${THREATS.length} problems ahead`}</p>
                            </div>
                        </div>

                        <div className="flex flex-col items-center gap-2">
                            <motion.p
                                key={hud.caption}
                                initial={reduceMotion ? false : { scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                role="status"
                                className={`mb-0 max-w-lg rounded-xl border-2 px-4 py-2 text-center text-base font-bold ${
                                    hud.tone === 'bad' ? 'border-rose-400 bg-rose-950/90 text-rose-50' : hud.tone === 'good' ? 'border-emerald-400 bg-emerald-950/90 text-emerald-50' : 'border-yellow-300 bg-black/70 text-yellow-100'
                                }`}
                            >
                                {hud.caption}
                            </motion.p>
                            <div className="pointer-events-auto flex gap-2">
                                <button type="button" onClick={() => setPaused((value) => !value)} className={ghost}>
                                    {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
                                    {paused ? 'Resume' : 'Pause'}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
                {scene === 'report' && result && <Report key="report" reduceMotion={reduceMotion} result={result} modules={modules} shields={shields} onAgain={restart} />}
            </AnimatePresence>

            {scene === 'flight' && (count > 0 || paused) && !help && (
                <div className="pointer-events-none absolute inset-x-0 top-28 z-10 flex flex-col items-center gap-2 px-3 text-center" aria-live="assertive">
                    <p className="mb-0 font-heading text-7xl font-black text-white drop-shadow-[0_0_20px_rgba(103,232,249,0.9)]">{count > 0 ? count : 'Paused'}</p>
                    {count > 0 && <p className="mb-0 flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-4 py-1.5 text-base text-white backdrop-blur">
                        <PiHandSwipeRightDuotone aria-hidden="true" className="h-5 w-5 shrink-0 text-cyan-300" /> Drag, move the mouse or use arrow keys
                    </p>}
                </div>
            )}

            {help && <HelpDialog onClose={closeHelp} />}
        </div>
    );
};

export default MissionLaunch;
