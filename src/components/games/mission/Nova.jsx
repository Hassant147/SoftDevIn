'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// NOVA, the ship's mind: an animated face plus a typewriter speech bubble.
const Face = ({ talking, reduceMotion }) => (
    <motion.svg
        viewBox="0 0 64 64"
        className="h-14 w-14 shrink-0 sm:h-16 sm:w-16"
        aria-hidden="true"
        animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
        <defs>
            <radialGradient id="nova-glow" cx="50%" cy="40%" r="60%">
                <stop offset="0" stopColor="#e0f2fe" />
                <stop offset="0.6" stopColor="#38bdf8" />
                <stop offset="1" stopColor="#6d28d9" />
            </radialGradient>
        </defs>
        <circle cx="32" cy="34" r="26" fill="url(#nova-glow)" />
        <rect x="14" y="24" width="36" height="22" rx="11" fill="#0b1030" />
        {[24, 40].map((cx) => (
            <motion.ellipse
                key={cx}
                cx={cx}
                cy="34"
                rx="3.5"
                ry="4.5"
                fill="#67e8f9"
                animate={reduceMotion ? undefined : { scaleY: [1, 1, 0.1, 1] }}
                transition={{ duration: 3.6, repeat: Infinity, times: [0, 0.9, 0.94, 1] }}
                style={{ transformOrigin: `${cx}px 34px` }}
            />
        ))}
        <motion.rect
            x="28" y="40" width="8" height="2" rx="1" fill="#67e8f9"
            animate={talking && !reduceMotion ? { height: [2, 5, 2] } : { height: 2 }}
            transition={{ duration: 0.25, repeat: talking ? Infinity : 0 }}
        />
        <line x1="32" y1="8" x2="32" y2="2" stroke="#a5b4fc" strokeWidth="2" />
        <circle cx="32" cy="3" r="3" fill="#f472b6" />
    </motion.svg>
);

const Nova = ({ line, reduceMotion }) => {
    const [typed, setTyped] = useState({ line, count: reduceMotion ? line.length : 0 });
    // A new line restarts the typing; adjusting state during render avoids an extra effect pass.
    if (typed.line !== line) setTyped({ line, count: reduceMotion ? line.length : 0 });

    useEffect(() => {
        if (reduceMotion || typed.count >= line.length) return undefined;
        const timer = setTimeout(() => setTyped((current) => ({ ...current, count: current.count + 2 })), 28);
        return () => clearTimeout(timer);
    }, [typed.count, line, reduceMotion]);

    const talking = typed.count < line.length;
    return (
        <div className="flex items-start gap-3 rounded-2xl border border-cyan-300/30 bg-slate-950/75 p-3 text-left shadow-[0_0_30px_rgba(34,211,238,0.15)] backdrop-blur sm:p-4">
            <Face talking={talking} reduceMotion={reduceMotion} />
            <div className="min-w-0">
                <p className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">Nova</p>
                <p className="sr-only" aria-live="polite">{line}</p>
                <p className="mb-0 min-h-[3rem] text-sm leading-relaxed text-slate-100 sm:text-base" aria-hidden="true">
                    {reduceMotion ? line : line.slice(0, typed.count)}
                    {talking && <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-cyan-300 align-middle" />}
                </p>
            </div>
        </div>
    );
};

export default Nova;
