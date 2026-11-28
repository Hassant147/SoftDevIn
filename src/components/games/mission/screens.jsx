'use client';

// The guidance and menu screens of Mission: Launch. Plain words, one task per screen.
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiArrowRight, FiCheck, FiRotateCcw, FiX } from 'react-icons/fi';
import { PiRocketLaunchFill, PiShieldCheckFill, PiWarningFill } from 'react-icons/pi';
import Nova from './Nova';
import { CollectArt, DodgeArt, ModuleIcon, MoveArt, SafeArt, ShieldIcon, Star, StepIcon } from './icons';
import { toBrief } from '../../../data/games';
import {
    ENDINGS, HOW_TO, MODULES, SHIELDS, SHIELD_SLOTS, STEPS, THREATS,
    levelFor, missionBrief, totalPoints,
} from './missionLogic';

export const glow = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950';
export const primary = `inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-600 via-violet-600 to-cyan-600 px-6 text-base font-bold !text-white shadow-[0_0_30px_rgba(167,139,250,0.55)] transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100 ${glow}`;
export const ghost = `inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/30 bg-black/40 px-4 text-sm font-semibold !text-white hover:bg-white/15 ${glow}`;

const panel = (reduceMotion) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, transition: { duration: 0.15 } },
    transition: { duration: 0.35, ease: 'easeOut' },
});

// Moves keyboard and screen-reader focus to each new screen's heading.
const Heading = ({ children, className = '' }) => {
    const ref = useRef(null);
    useEffect(() => {
        ref.current?.focus({ preventScroll: true });
    }, []);
    return (
        <h2 ref={ref} tabIndex={-1} className={`mb-0 rounded-lg font-heading font-black text-white focus:outline-none ${className}`}>
            {children}
        </h2>
    );
};

export const Stepper = ({ step }) => (
    <ol className="flex items-center gap-1 rounded-full bg-black/55 px-2 py-1 backdrop-blur sm:gap-2" aria-label="Your progress">
        {STEPS.map((name, index) => (
            <li
                key={name}
                aria-current={index === step ? 'step' : undefined}
                className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold ${
                    index === step ? 'bg-cyan-400 text-slate-950' : index < step ? 'text-cyan-300' : 'text-slate-400'
                }`}
            >
                <span className="flex items-center">{index < step ? <FiCheck aria-label="Done" className="h-3.5 w-3.5 stroke-[3]" /> : index + 1}</span>
                <span className={index === step ? '' : 'sr-only sm:not-sr-only'}>{name}</span>
            </li>
        ))}
    </ol>
);

const HowToCards = () => (
    <ol className="grid gap-2 sm:grid-cols-3 sm:gap-3">
        {HOW_TO.map((item, index) => (
            <li key={item.title} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.09] to-white/[0.02] p-3 text-left shadow-xl backdrop-blur-md sm:flex-col sm:p-4 sm:text-center">
                <StepIcon index={index} size="lg" />
                <span>
                    <span className="block font-heading text-base font-bold text-white">
                        <span className="mr-1 text-cyan-300">{index + 1}.</span>
                        {item.title}
                    </span>
                    <span className="block text-sm text-slate-300">{item.text}</span>
                </span>
            </li>
        ))}
    </ol>
);

export const Title = ({ reduceMotion, onStart }) => (
    <motion.div key="title" {...panel(reduceMotion)} className="absolute inset-0 flex flex-col items-center justify-end gap-4 p-6 pb-12 text-center">
        <h2 className="mb-0 bg-gradient-to-b from-white via-violet-200 to-fuchsia-400 bg-clip-text font-heading text-5xl font-black leading-none text-transparent drop-shadow-[0_0_25px_rgba(167,139,250,0.6)] sm:text-7xl">
            MISSION:<br />LAUNCH
        </h2>
        <p className="mb-0 max-w-md text-lg text-slate-100">See how an app idea becomes a real product, and what can go wrong on the way.</p>
        <button type="button" onClick={onStart} className={primary}>
            Play now <FiArrowRight aria-hidden="true" />
        </button>
        <p className="mb-0 text-sm text-slate-300">No tech knowledge needed · about 2 minutes · free</p>
    </motion.div>
);

export const Guide = ({ reduceMotion, onNext }) => (
    <motion.div key="guide" {...panel(reduceMotion)} className="absolute inset-0 flex flex-col justify-end gap-3 overflow-y-auto p-3 pt-14 sm:justify-center sm:p-6">
        <div className="mx-auto w-full max-w-3xl space-y-3">
            <Nova line="Hi, I’m Nova, your guide! We’ll turn your app idea into a spaceship and launch it. Here’s how." reduceMotion={reduceMotion} />
            <Heading className="text-center text-xl sm:text-2xl">How to play</Heading>
            <HowToCards />
            <div className="flex justify-center">
                <button type="button" onClick={onNext} className={primary}>
                    Got it, start <FiArrowRight aria-hidden="true" />
                </button>
            </div>
        </div>
    </motion.div>
);

export const HelpDialog = ({ onClose }) => {
    const closeRef = useRef(null);
    useEffect(() => {
        closeRef.current?.focus({ preventScroll: true });
        const onKey = (event) => event.key === 'Escape' && onClose();
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onClose]);
    return (
        <div className="absolute inset-0 z-30 flex items-center justify-center overflow-y-auto bg-slate-950/85 p-4 backdrop-blur" role="dialog" aria-modal="true" aria-labelledby="help-title">
            <div className="w-full max-w-3xl space-y-3">
                <h2 id="help-title" className="mb-0 text-center font-heading text-2xl font-black text-white">How to play</h2>
                <HowToCards />
                <p className="mb-0 text-center text-sm text-slate-200">Flying: drag your finger, move the mouse or use the arrow keys.</p>
                <div className="flex justify-center">
                    <button ref={closeRef} type="button" onClick={onClose} className={primary}>
                        <FiX aria-hidden="true" /> Close and continue
                    </button>
                </div>
            </div>
        </div>
    );
};

// The shared layout of the two choosing steps: instruction, choices, then Back / Next.
const ChooseLayout = ({ reduceMotion, id, task, hint, onExample, exampleLabel, status, children, footer }) => (
    <motion.div key={id} {...panel(reduceMotion)} className="absolute inset-0 flex flex-col gap-2 p-3 pt-[124px] sm:ml-auto sm:w-[58%] sm:justify-center sm:p-5 sm:pt-16">
        <div className="rounded-2xl border border-cyan-300/40 bg-slate-950/85 p-2 sm:p-3">
            <Heading className="text-lg leading-snug sm:text-xl">{task}</Heading>
            <p className="mb-0 mt-1 hidden text-sm text-slate-200 sm:block">{hint}</p>
            <div className="mt-1 flex flex-wrap items-center justify-between gap-x-3">
                <p className="mb-0 text-sm font-bold text-cyan-300" aria-live="polite">{status}</p>
                <button type="button" onClick={onExample} className={`min-h-[36px] text-sm font-semibold text-violet-200 underline underline-offset-4 ${glow}`}>
                    {exampleLabel}
                </button>
            </div>
        </div>
        <div className="grid min-h-0 auto-rows-max grid-cols-2 gap-2 overflow-y-auto pb-1">{children}</div>
        <div className="flex items-center justify-between gap-2">{footer}</div>
    </motion.div>
);

const Choice = ({ on, disabled, onClick, icon, title, text, small, colour, reduceMotion }) => (
    <motion.button
        type="button"
        whileTap={reduceMotion ? undefined : { scale: 0.95 }}
        aria-pressed={on}
        disabled={disabled}
        onClick={onClick}
        style={on ? { borderColor: colour || '#67e8f9', boxShadow: `0 0 22px -4px ${colour || '#67e8f9'}` } : undefined}
        className={`grid min-h-[64px] grid-cols-[auto_1fr_auto] items-start gap-x-2.5 gap-y-1.5 rounded-2xl border p-2.5 text-left leading-tight backdrop-blur-md transition-colors disabled:opacity-40 ${glow} ${
            on ? 'bg-gradient-to-br from-white/[0.16] to-white/[0.04]' : 'border-white/10 bg-gradient-to-br from-white/[0.07] to-slate-950/70 hover:border-violet-300/70'
        }`}
    >
        {icon}
        <span className="order-last col-span-3 min-w-0 sm:order-none sm:col-span-1">
            <span className="block text-sm font-bold text-white">{title}</span>
            <span className="block text-xs text-slate-300">{text}</span>
            {small && <span className="hidden text-[11px] text-slate-400 sm:block">{small}</span>}
        </span>
        <span
            aria-hidden="true"
            className={`col-start-3 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                on ? 'bg-gradient-to-br from-cyan-200 to-cyan-400 !text-slate-950' : 'border border-white/30'
            }`}
        >
            {on && <FiCheck className="h-3.5 w-3.5 stroke-[3.5]" />}
        </span>
    </motion.button>
);

export const Build = ({ reduceMotion, modules, onToggle, onExample, onNext }) => {
    const level = levelFor(totalPoints(modules));
    return (
        <ChooseLayout
            reduceMotion={reduceMotion}
            id="build"
            task="What should your app do?"
            hint="Tap anything you like. Watch your spaceship grow."
            status={modules.length ? `${modules.length} chosen · size: ${level.label}, about ${level.timeframe}` : 'Nothing chosen yet'}
            onExample={onExample}
            exampleLabel="Not sure? Use an example"
            footer={
                <>
                    <p className="mb-0 text-sm text-slate-300">{modules.length ? '' : 'Pick at least one to continue'}</p>
                    <button type="button" disabled={!modules.length} onClick={onNext} className={primary}>
                        Next: protect it <FiArrowRight aria-hidden="true" />
                    </button>
                </>
            }
        >
            {MODULES.map((module) => (
                <Choice key={module.id} reduceMotion={reduceMotion} on={modules.includes(module.id)} onClick={() => onToggle(module.id)} icon={<ModuleIcon id={module.id} size="sm" />} title={module.label} text={module.help} />
            ))}
        </ChooseLayout>
    );
};

export const Protect = ({ reduceMotion, shields, onToggle, onExample, onBack, onNext }) => (
    <ChooseLayout
        reduceMotion={reduceMotion}
        id="shields"
        task={`Pick up to ${SHIELD_SLOTS} protections`}
        hint="Things go wrong on launch day. Each protection stops one kind of problem."
        status={`${shields.length} of ${SHIELD_SLOTS} picked${shields.length === SHIELD_SLOTS ? ' · tap one again to swap' : ''}`}
        onExample={onExample}
        exampleLabel="Choose for me"
        footer={
            <>
                <button type="button" onClick={onBack} className={ghost}>
                    <FiArrowLeft aria-hidden="true" /> Back
                </button>
                <button type="button" disabled={!shields.length} onClick={onNext} className={primary}>
                    Next: how to fly <FiArrowRight aria-hidden="true" />
                </button>
            </>
        }
    >
        {SHIELDS.map((shield) => (
            <Choice
                key={shield.id}
                reduceMotion={reduceMotion}
                on={shields.includes(shield.id)}
                disabled={!shields.includes(shield.id) && shields.length >= SHIELD_SLOTS}
                onClick={() => onToggle(shield.id)}
                icon={<ShieldIcon id={shield.id} size="sm" />}
                title={shield.name}
                text={shield.stops}
                small={shield.real}
                colour={shield.colour}
            />
        ))}
    </ChooseLayout>
);

const Lesson = ({ art, title, text, accent }) => (
    <li className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] px-2 pb-3 pt-2 text-center">
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />
        {art}
        <p className="mb-0 mt-1 font-heading text-sm font-bold sm:text-base" style={{ color: accent }}>{title}</p>
        <p className="mb-0 text-xs leading-snug text-slate-300 sm:text-sm">{text}</p>
    </li>
);

export const Ready = ({ reduceMotion, shields, onFly, onBack }) => {
    const unprotected = THREATS.filter((threat) => !shields.includes(threat.check));
    return (
        <motion.div key="ready" {...panel(reduceMotion)} className="absolute inset-0 flex flex-col overflow-y-auto p-3 pt-16 sm:p-6 sm:pt-16">
            <div className="m-auto w-full max-w-2xl rounded-[28px] bg-gradient-to-br from-fuchsia-400/60 via-white/10 to-cyan-400/60 p-px shadow-[0_30px_80px_-20px_rgba(124,58,237,0.7)]">
                <div className="space-y-3 rounded-[27px] bg-slate-950/85 p-3 text-center backdrop-blur-xl sm:space-y-4 sm:p-6">
                    <div>
                        <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.35em] text-cyan-300">Pre-flight briefing</p>
                        <Heading className="text-2xl sm:text-3xl">Before you take off</Heading>
                    </div>
                    <ul className="grid grid-cols-2 gap-2 sm:gap-3">
                        <Lesson art={<MoveArt reduceMotion={reduceMotion} />} accent="#67e8f9" title="Steer" text="Drag, mouse or arrow keys" />
                        <Lesson art={<CollectArt reduceMotion={reduceMotion} />} accent="#fde047" title="Collect" text="Gold orbs are new users" />
                        <Lesson art={<SafeArt reduceMotion={reduceMotion} />} accent="#4ade80" title="Green ring" text="Protected. It can’t hurt" />
                        <Lesson art={<DodgeArt reduceMotion={reduceMotion} />} accent="#fb7185" title="Red ring" text="Move up or down. Dodge!" />
                    </ul>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-2.5">
                        <p className="mb-2 flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-slate-300">
                            {unprotected.length ? <PiWarningFill aria-hidden="true" className="h-4 w-4 text-rose-400" /> : <PiShieldCheckFill aria-hidden="true" className="h-4 w-4 text-emerald-400" />}
                            {unprotected.length ? 'You will need to dodge' : 'You are fully protected'}
                        </p>
                        {unprotected.length > 0 && (
                            <ul className="flex flex-wrap justify-center gap-1.5">
                                {unprotected.map((threat) => (
                                    <li key={threat.id} className="rounded-full border border-rose-400/40 bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-100">
                                        {threat.name}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <button type="button" onClick={onFly} className={`${primary} group relative w-full overflow-hidden text-lg sm:w-72`}>
                            {!reduceMotion && (
                                <motion.span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-y-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                                    initial={{ left: '-25%' }}
                                    animate={{ left: '125%' }}
                                    transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1.6, ease: 'easeInOut' }}
                                />
                            )}
                            <PiRocketLaunchFill aria-hidden="true" className="relative h-6 w-6" />
                            <span className="relative">Take off</span>
                        </button>
                        <button type="button" onClick={onBack} className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-slate-300 hover:text-white ${glow}`}>
                            <FiArrowLeft aria-hidden="true" /> Change protections
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const Outcome = ({ tone, label, names }) =>
    names.length > 0 && (
        <li className={`rounded-lg px-3 py-1.5 ${tone}`}>
            <strong>{label}</strong> {names.join(', ')}
        </li>
    );

export const Report = ({ reduceMotion, result, modules, shields, onAgain }) => {
    const level = levelFor(totalPoints(modules));
    const ending = ENDINGS[result.ending];
    const stopped = result.summary.blocked.length + result.summary.dodged.length;
    return (
        <motion.div key="report" {...panel(reduceMotion)} className="absolute inset-0 overflow-y-auto p-3 pt-14 sm:p-6 sm:pt-16">
            <div className="mx-auto max-w-xl space-y-2 text-center sm:space-y-3">
                <div className="flex items-end justify-center gap-2">
                    {[0, 1, 2].map((index) => (
                        <motion.span
                            key={index}
                            initial={reduceMotion ? false : { scale: 0, rotate: -90 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: 'spring', stiffness: 220, damping: 13, delay: 0.25 + index * 0.18 }}
                            className={index === 1 ? '-translate-y-1' : ''}
                        >
                            <Star
                                filled={index < result.stars}
                                className={`${index === 1 ? 'h-14 w-14 sm:h-20 sm:w-20' : 'h-11 w-11 sm:h-14 sm:w-14'} ${index < result.stars ? 'drop-shadow-[0_0_14px_rgba(250,204,21,0.75)]' : ''}`}
                            />
                        </motion.span>
                    ))}
                    <span className="sr-only">{result.stars} out of 3 stars</span>
                </div>
                <Heading className="text-2xl sm:text-3xl">{ending.title}</Heading>
                <p className="mb-0 text-sm text-slate-100 sm:text-base">{ending.line}</p>
                <dl className="grid grid-cols-3 gap-2">
                    {[['Problems avoided', `${stopped} of ${THREATS.length}`], ['Users won', result.users], ['Ship health', `${result.hull}%`]].map(([label, value]) => (
                        <div key={label} className="rounded-xl border border-white/15 bg-black/60 p-2">
                            <dt className="text-xs text-slate-300">{label}</dt>
                            <dd className="text-xl font-black text-cyan-200">{value}</dd>
                        </div>
                    ))}
                </dl>
                <ul className="space-y-1 text-left text-sm">
                    <Outcome tone="bg-emerald-950/80 text-emerald-100" label="Your protections stopped:" names={result.summary.blocked} />
                    <Outcome tone="bg-sky-950/80 text-sky-100" label="You dodged:" names={result.summary.dodged} />
                    <Outcome tone="bg-rose-950/80 text-rose-100" label="Got through:" names={result.summary.hit} />
                </ul>
                <div className="rounded-2xl border border-cyan-300/40 bg-slate-950/85 p-3">
                    <p className="mb-2 text-sm text-slate-100">
                        A real app like yours is roughly <strong className="text-cyan-300">{level.label}</strong> size: about {level.timeframe}, built in stages. This is a rough guide, not a quote.
                    </p>
                    <Link href={`/custom-order?brief=${encodeURIComponent(toBrief(missionBrief(modules, shields)))}`} className={primary}>
                        Talk to us about my app <FiArrowRight aria-hidden="true" />
                    </Link>
                    <p className="mb-0 mt-2 text-xs text-slate-300">Opens a short form with your choices filled in. We reply within one business day.</p>
                </div>
                <button type="button" onClick={onAgain} className={ghost}>
                    <FiRotateCcw aria-hidden="true" /> Play again
                </button>
            </div>
        </motion.div>
    );
};
