import React from 'react';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

// A strip under the hero that sends visitors to the Mission: Launch game.
const PlayBanner = () => (
    <section aria-label="Play Mission: Launch" className="relative overflow-hidden bg-slate-950 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_30%,rgba(124,58,237,0.55),transparent_45%),radial-gradient(circle_at_10%_80%,rgba(34,211,238,0.25),transparent_40%)]" />
        <div className="content-container relative flex flex-col items-start gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
                <p className="mb-1 text-xs font-bold uppercase tracking-[0.3em] text-cyan-300">New: a story game</p>
                <p className="mb-0 font-heading text-xl font-bold !text-white sm:text-2xl">
                    Can your app survive launch day? Build it as a spaceship and find out.
                </p>
            </div>
            <Link
                href="/games/mission-launch"
                className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-500 px-6 font-bold text-white shadow-[0_0_25px_rgba(167,139,250,0.5)] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
                Play Mission: Launch
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
        </div>
    </section>
);

export default PlayBanner;
