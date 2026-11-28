'use client';

// The game's icon set and the animated scenes of the pre-flight briefing.
import React, { useId } from 'react';
import { motion } from 'framer-motion';
import {
    PiArrowCounterClockwiseDuotone, PiBellRingingDuotone, PiChartLineUpDuotone, PiCreditCardDuotone,
    PiDatabaseDuotone, PiFingerprintDuotone, PiFlaskDuotone, PiGaugeDuotone, PiLockKeyDuotone,
    PiMapPinLineDuotone, PiPuzzlePieceDuotone, PiRocketLaunchDuotone, PiShieldCheckDuotone,
    PiSirenDuotone, PiSlidersHorizontalDuotone, PiSparkleDuotone, PiUsersThreeDuotone, PiWifiSlashDuotone,
} from 'react-icons/pi';

const MODULE_ART = {
    accounts: [PiFingerprintDuotone, '#818cf8', '#4338ca'],
    payments: [PiCreditCardDuotone, '#34d399', '#047857'],
    notifications: [PiBellRingingDuotone, '#fbbf24', '#b45309'],
    admin: [PiSlidersHorizontalDuotone, '#94a3b8', '#334155'],
    'ai-documents': [PiSparkleDuotone, '#e879f9', '#7e22ce'],
    'live-map': [PiMapPinLineDuotone, '#fb7185', '#be123c'],
    offline: [PiWifiSlashDuotone, '#38bdf8', '#0369a1'],
    analytics: [PiChartLineUpDuotone, '#2dd4bf', '#0f766e'],
};

const SHIELD_ART = {
    tests: [PiFlaskDuotone, '#34d399', '#047857'],
    backup: [PiDatabaseDuotone, '#60a5fa', '#1d4ed8'],
    security: [PiLockKeyDuotone, '#f472b6', '#be185d'],
    load: [PiUsersThreeDuotone, '#fbbf24', '#b45309'],
    monitoring: [PiSirenDuotone, '#22d3ee', '#0e7490'],
    staged: [PiGaugeDuotone, '#a78bfa', '#6d28d9'],
    rollback: [PiArrowCounterClockwiseDuotone, '#fb7185', '#be123c'],
};

const STEP_ART = [
    [PiPuzzlePieceDuotone, '#a78bfa', '#6d28d9'],
    [PiShieldCheckDuotone, '#22d3ee', '#0e7490'],
    [PiRocketLaunchDuotone, '#f472b6', '#be185d'],
];

const SIZES = {
    sm: 'h-9 w-9 rounded-xl text-xl',
    md: 'h-11 w-11 rounded-2xl text-2xl',
    lg: 'h-14 w-14 rounded-[18px] text-3xl',
};

// A glossy gradient tile with a duotone icon: highlight on top, soft glow underneath.
const Tile = ({ art, size = 'md', className = '' }) => {
    const [Icon, from, to] = art;
    return (
        <span
            aria-hidden="true"
            className={`relative flex shrink-0 items-center justify-center !text-white ${SIZES[size]} ${className}`}
            style={{
                background: `linear-gradient(145deg, ${from}, ${to})`,
                boxShadow: `0 8px 18px -6px ${from}aa, inset 0 1px 0 rgba(255,255,255,0.45), inset 0 -6px 12px rgba(0,0,0,0.22)`,
            }}
        >
            <span className="pointer-events-none absolute inset-x-1 top-0.5 h-2/5 rounded-[inherit] bg-gradient-to-b from-white/35 to-transparent" />
            <Icon className="relative drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)]" />
        </span>
    );
};

export const ModuleIcon = ({ id, ...props }) => <Tile art={MODULE_ART[id]} {...props} />;
export const ShieldIcon = ({ id, ...props }) => <Tile art={SHIELD_ART[id]} {...props} />;
export const StepIcon = ({ index, ...props }) => <Tile art={STEP_ART[index]} {...props} />;

export const Star = ({ filled, className = '' }) => {
    const id = useId();
    return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
            <defs>
                <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#fff7ae" />
                    <stop offset="0.55" stopColor="#facc15" />
                    <stop offset="1" stopColor="#d97706" />
                </linearGradient>
            </defs>
            <path
                d="M24 4.5l5.7 12.2 13.3 1.7-9.8 9.2 2.6 13.2L24 34.3l-11.8 6.5 2.6-13.2L5 18.4l13.3-1.7z"
                fill={filled ? `url(#${id})` : 'rgba(255,255,255,0.08)'}
                stroke={filled ? '#fde68a' : 'rgba(255,255,255,0.35)'}
                strokeWidth="1.6"
                strokeLinejoin="round"
            />
        </svg>
    );
};

const loop = (reduceMotion, animate, duration = 2) =>
    reduceMotion ? {} : { animate, transition: { duration, repeat: Infinity, ease: 'easeInOut' } };

// Problem creature, the same shape the player meets in flight.
const Creature = ({ cx, cy, colour }) => (
    <g>
        <path
            d={Array.from({ length: 14 }, (_, i) => {
                const a = (i / 14) * Math.PI * 2;
                const r = i % 2 ? 11 : 17;
                return `${i ? 'L' : 'M'}${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
            }).join(' ') + 'Z'}
            fill={colour}
        />
        <circle cx={cx} cy={cy} r="8.5" fill="#0b1030" />
        <circle cx={cx - 3} cy={cy - 1.5} r="1.8" fill="#fff" />
        <circle cx={cx + 3} cy={cy - 1.5} r="1.8" fill="#fff" />
        <path d={`M${cx - 3.5} ${cy + 4.5}q3.5 -3 7 0`} stroke="#fff" strokeWidth="1.3" fill="none" strokeLinecap="round" />
    </g>
);

const Ship = ({ x, y }) => (
    <g transform={`translate(${x} ${y})`}>
        <path d="M-20 0q-9 0-15 0" stroke="#fb923c" strokeWidth="5" strokeLinecap="round" />
        <path d="M-6-6l-12-11 20 7zM-6 6l-12 11 20-7z" fill="#7c3aed" />
        <path d="M22 0C14-9 4-11-14-8v16C4 11 14 9 22 0z" fill="#e2e8f0" />
        <circle cx="7" cy="-1" r="4.5" fill="#22d3ee" />
    </g>
);

const Scene = ({ children }) => (
    <svg viewBox="0 0 120 64" className="h-14 w-full sm:h-20" aria-hidden="true">
        {children}
    </svg>
);

export const MoveArt = ({ reduceMotion }) => (
    <Scene>
        <path d="M30 8v48" stroke="#67e8f9" strokeWidth="1.5" strokeDasharray="3 4" opacity="0.7" />
        <path d="M26 12l4-5 4 5M26 52l4 5 4-5" stroke="#67e8f9" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <motion.g {...loop(reduceMotion, { y: [-11, 11, -11] }, 2.4)}>
            <Ship x={46} y={32} />
            <circle cx="92" cy="32" r="14" fill="rgba(103,232,249,0.16)" stroke="#67e8f9" strokeWidth="1.5" />
            <path
                d="M89 43V28.5a3 3 0 016 0V36l6.5 1.4c1.8.4 3 2 2.7 3.9l-1.4 8.2a4 4 0 01-4 3.3h-6a4 4 0 01-3.2-1.6l-6-8.2c-1-1.4-.6-3.2.8-4 1.1-.7 2.5-.4 3.4.6z"
                fill="#fff"
                stroke="#4338ca"
                strokeWidth="1.2"
            />
        </motion.g>
    </Scene>
);

export const CollectArt = ({ reduceMotion }) => (
    <Scene>
        <motion.circle cx="76" cy="32" r="22" fill="rgba(250,204,21,0.18)" style={{ transformOrigin: '76px 32px' }} {...loop(reduceMotion, { scale: [0.8, 1.15, 0.8], opacity: [0.9, 0.35, 0.9] }, 1.8)} />
        <circle cx="76" cy="32" r="12" fill="#fde047" />
        <circle cx="76" cy="28.5" r="3.6" fill="#854d0e" />
        <path d="M69.5 39a6.5 6.5 0 0113 0z" fill="#854d0e" />
        <motion.g {...loop(reduceMotion, { x: [-6, 12, -6] }, 1.8)}>
            <Ship x={36} y={32} />
        </motion.g>
        <path d="M99 14v8M95 18h8M104 44v6M101 47h6" stroke="#fef08a" strokeWidth="2" strokeLinecap="round" />
    </Scene>
);

export const SafeArt = ({ reduceMotion }) => (
    <Scene>
        <motion.circle cx="60" cy="32" r="25" fill="rgba(74,222,128,0.14)" stroke="#4ade80" strokeWidth="3" style={{ transformOrigin: '60px 32px' }} {...loop(reduceMotion, { scale: [1, 1.07, 1] }, 1.6)} />
        <Creature cx={60} cy={32} colour="#22d3ee" />
        <circle cx="82" cy="48" r="10" fill="#16a34a" stroke="#bbf7d0" strokeWidth="1.5" />
        <path d="M77.5 48l3.2 3.2 6-6.4" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Scene>
);

export const DodgeArt = ({ reduceMotion }) => (
    <Scene>
        <motion.circle cx="86" cy="32" r="24" fill="rgba(251,113,133,0.16)" stroke="#fb7185" strokeWidth="3" style={{ transformOrigin: '86px 32px' }} {...loop(reduceMotion, { scale: [0.94, 1.1, 0.94] }, 0.9)} />
        <Creature cx={86} cy={32} colour="#f43f5e" />
        <motion.g {...loop(reduceMotion, { y: [0, -16, 0] }, 1.8)}>
            <Ship x={36} y={36} />
        </motion.g>
        <path d="M14 22V8m-5 5l5-5 5 5" stroke="#fda4af" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Scene>
);
