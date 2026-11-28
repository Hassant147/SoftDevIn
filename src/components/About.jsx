import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';

// Listed here rather than imported from data/services so the full service copy stays out of the home bundle.
const SERVICE_LINKS = [
    ['custom-software-development', 'Custom software development'],
    ['ai-development', 'AI and machine learning development'],
    ['mobile-app-development', 'Mobile app development'],
    ['cloud-devops', 'Cloud, DevOps and modernization'],
    ['dedicated-development-teams', 'Dedicated development teams'],
    ['ecommerce-development', 'E-commerce development'],
    ['app-rescue-and-code-audit', 'App rescue and code audit'],
    ['spreadsheet-and-access-replacement', 'Spreadsheet and Access replacement'],
];

const pillars = [
    { title: 'Architecture first', copy: 'Agreeing how the parts fit together, with secure defaults and monitoring planned in.' },
    { title: 'Human-centered product', copy: 'Interfaces that stay fast, accessible, and focused on the outcomes that matter.' },
    { title: 'Measured delivery', copy: 'Clear milestones and a demo of working software every two weeks.' },
    { title: 'Embedded partnership', copy: 'We work as an extension of your team—from discovery through long-term support.' },
];

const About = () => {
    return (
        <section
            id="about"
            className="section-container bg-gradient-to-b from-white via-slate-50 to-white text-slate-900 border-t border-slate-200"
        >
            <div className="content-container grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
                <motion.div
                    initial={{ y: 24 }}
                    whileInView={{ y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true, amount: 0.15 }}
                    className="space-y-5"
                >
                    <SectionLabel>About SoftDevIn</SectionLabel>
                    <h2 className="section-heading text-left">
                        A young agency that builds alongside you
                    </h2>
                    <p className="text-lg text-slate-700">
                        SoftDevIn is a software agency focused on generative AI, automation and cross‑platform apps. We pair engineering with product thinking, aiming for builds that are secure, maintainable and tied to a business goal.
                    </p>

                    <div className="grid sm:grid-cols-2 gap-4">
                        {pillars.map((item, idx) => (
                            <div
                                key={item.title}
                                className="rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-200/70 p-4"
                                style={{ transform: `translateZ(${idx * 6}px)` }}
                            >
                                <p className="text-sm uppercase tracking-[0.12em] text-slate-500 mb-2">{item.title}</p>
                                <p className="text-slate-700 text-sm leading-relaxed">{item.copy}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <div className="relative h-full">
                    <div className="absolute -top-6 -left-10 w-40 h-40 rounded-full bg-primary-100/70 blur-3xl" />
                    <div className="absolute -bottom-8 -right-14 w-48 h-48 rounded-full bg-cyan-100/70 blur-3xl" />
                    <div className="relative rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-200/80 p-6 overflow-hidden">
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Services</p>
                        <h3 className="text-xl font-semibold text-slate-900 mb-4">What we build</h3>
                        <ul className="divide-y divide-slate-100">
                            {SERVICE_LINKS.map(([slug, name]) => (
                                <li key={slug}>
                                    <Link
                                        href={`/services/${slug}`}
                                        className="flex min-h-[44px] items-center py-2 text-sm font-medium text-slate-700 hover:text-primary-700"
                                    >
                                        {name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
