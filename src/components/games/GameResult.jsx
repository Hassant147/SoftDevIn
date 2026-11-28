'use client';

import React from 'react';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { toBrief } from '../../data/games';

// The end-of-game panel. `brief` is the visitor's own choices in plain text, passed to the quote form
// through the URL. The text is only a list of choices, so it is safe to put in a link.
const GameResult = ({ title, text, brief, ctaLabel, ctaText, reset }) => {
    const href = brief ? `/custom-order?brief=${encodeURIComponent(toBrief(brief))}` : '/custom-order';
    return (
        <div role="status" className="rounded-2xl border border-primary-100 bg-primary-50 p-6">
            <h3 className="mb-2 text-xl font-semibold text-slate-900">{title}</h3>
            <p className="mb-4 text-slate-700 leading-relaxed">{text}</p>
            {brief && (
                <p className="mb-4 rounded-xl bg-white px-4 py-3 text-sm text-slate-700 shadow-sm">
                    <span className="font-semibold text-slate-900">Summary: </span>
                    {toBrief(brief)}
                </p>
            )}
            <div className="flex flex-wrap items-center gap-4">
                <Link
                    href={href}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-gradient-to-r from-primary-500 to-primary-700 px-6 font-semibold text-white"
                >
                    {ctaLabel}
                    <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                {reset && (
                    <button type="button" onClick={reset} className="min-h-[44px] font-semibold text-primary-700 underline underline-offset-4">
                        Play again
                    </button>
                )}
            </div>
            <p className="mb-0 mt-3 text-sm text-slate-500">{ctaText}</p>
        </div>
    );
};

export default GameResult;
