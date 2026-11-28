'use client';

import React from 'react';
import { useReducedMotion } from 'framer-motion';

// Shared wrapper for every game: a card with a visible "sample" label, plus a reduced-motion flag
// that games read through the `reduceMotion` prop so they can drop their animations.
const GameFrame = ({ label = 'Sample game, not a client project', children }) => {
    const reduceMotion = Boolean(useReducedMotion());
    return (
        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-200/70 sm:p-8">
            <p className="mb-4 inline-flex rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900">
                {label}
            </p>
            {typeof children === 'function' ? children({ reduceMotion }) : children}
        </div>
    );
};

export default GameFrame;
