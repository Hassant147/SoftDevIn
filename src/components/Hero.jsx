// src/components/Hero.jsx - Updated for routing
import React from 'react';
import Link from 'next/link';

// Commitments, not track-record figures.
const heroStats = [
    { label: 'Free discovery call', value: '30 min' },
    { label: 'Reply, in business days', value: '1 day' },
    { label: 'Sprints with a demo', value: '2 weeks' },
];

const Hero = () => {
    return (
        <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white text-slate-900">
            <div className="absolute inset-0">
                <div className="absolute w-72 h-72 bg-primary-200/40 rounded-full blur-3xl -left-10 -top-16" />
                <div className="absolute w-80 h-80 bg-cyan-300/40 rounded-full blur-3xl right-0 top-10" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(15,23,42,0.04),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(15,23,42,0.05),transparent_25%)]" />
            </div>

            <div className="content-container relative pt-[calc(var(--header-h)+4.5rem)] pb-20 md:pb-24">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-700 border border-primary-100 text-sm font-semibold">
                            Software agency in Islamabad · Remote projects worldwide
                        </span>
                        <h1 className="text-3xl/tight sm:text-4xl/tight md:text-5xl/tight lg:text-[2.75rem]/tight xl:text-5xl/tight font-heading font-bold text-balance">
                            Custom software, AI and mobile app development for growing businesses
                        </h1>
                        <p className="text-lg text-slate-700 max-w-2xl">
                            We build secure, maintainable software for startups and growing businesses, combining AI, automation and cross‑platform engineering to turn requirements into working products.
                        </p>

                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="/custom-order"
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary-500 to-primary-700 text-white px-5 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5 shadow-md"
                            >
                                Request Consultation
                            </Link>
                            <Link
                                href="/work"
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100"
                            >
                                See example projects
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
                            {heroStats.map((stat) => (
                                <div
                                    key={stat.label}
                                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-lg shadow-slate-200/70"
                                >
                                    <p className="text-2xl font-bold">{stat.value}</p>
                                    <p className="text-xs uppercase tracking-[0.14em] text-slate-500">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative" style={{ perspective: '1400px' }}>
                        <div className="absolute -left-10 top-6 w-24 h-24 rounded-full bg-primary-100 blur-2xl" />
                        <div className="absolute -right-6 bottom-10 w-28 h-28 rounded-full bg-cyan-200 blur-2xl" />

                        <p className="relative text-xs text-slate-500 mb-2">How a project runs</p>
                        <div className="relative min-h-[430px]">
                            <div className="tilt-card tilt-card-1">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="text-sm uppercase tracking-[0.16em] text-slate-500">Before we build</div>
                                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold">Proposal</span>
                                </div>
                                <ul className="space-y-2 text-sm text-slate-800">
                                    <li className="flex items-center justify-between">
                                        <span>Scope</span>
                                        <span className="text-slate-900 font-semibold">Written down</span>
                                    </li>
                                    <li className="flex items-center justify-between">
                                        <span>Timeline</span>
                                        <span className="text-slate-900 font-semibold">Estimated</span>
                                    </li>
                                    <li className="flex items-center justify-between">
                                        <span>Investment</span>
                                        <span className="text-slate-900 font-semibold">Set out</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="tilt-card tilt-card-2">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="text-sm uppercase tracking-[0.16em] text-slate-500">Delivery</div>
                                    <span className="text-lg font-bold text-slate-900">Sprints</span>
                                </div>
                                <p className="text-xs text-slate-600 mt-2">Working software to review at the end of every two weeks.</p>
                            </div>

                            <div className="tilt-card tilt-card-3">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="text-sm uppercase tracking-[0.16em] text-slate-500">Stack options</div>
                                    <span className="text-xs px-2 py-1 rounded-full bg-primary-50 text-primary-700">Chosen per project</span>
                                </div>
                                <div className="grid grid-cols-2 gap-3 text-sm text-slate-900">
                                    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm">Next.js</div>
                                    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm">Node.js</div>
                                    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm">Python</div>
                                    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm">AWS</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
