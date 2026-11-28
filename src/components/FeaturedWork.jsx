import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';
import { caseStudies } from '../export';
import { slugify } from '../lib/slug';
import SectionLabel from './SectionLabel';

const FeaturedWork = () => {
    // Display only the first 3 case studies
    const featuredProjects = caseStudies.slice(0, 3);
    return (
        <section className="section-container bg-white text-slate-900 border-t border-slate-200">
            <div className="content-container space-y-8">
                <div className="flex flex-col items-center text-center gap-3">
                    <SectionLabel>Case Studies</SectionLabel>
                    <motion.h2
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl sm:text-4xl font-heading font-bold text-slate-900"
                    >
                        Product launches and platform turnarounds
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.05 }}
                        className="text-slate-600 text-lg max-w-3xl"
                    >
                        Releases where we rebuilt core systems, added AI, and shipped resilient customer experiences.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
                    {featuredProjects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.55, delay: index * 0.06 }}
                            className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_12px_38px_-26px_rgba(15,23,42,0.25)] flex flex-col"
                        >
                            <div className="relative bg-white text-slate-900 p-6 md:p-7 min-h-[160px] border-b border-slate-200">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-700 px-3 py-1 rounded-full bg-slate-100">
                                        {project.category}
                                    </span>
                                    <span className="text-[11px] font-semibold text-slate-600 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400" aria-hidden="true" />
                                        Live
                                    </span>
                                </div>
                                <h3 className="text-xl font-heading font-bold leading-tight mt-3">
                                    {project.title}
                                </h3>
                                <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mt-2">
                                    {project.description}
                                </p>
                            </div>

                            <div className="p-6 lg:p-6 flex flex-col gap-3 flex-1">
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 px-3 py-3">
                                        <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500 font-semibold">Impact</p>
                                        <p className="text-[13px] text-slate-800 mt-1 leading-snug">{project.impact}</p>
                                    </div>
                                    <div className="rounded-2xl border border-slate-200 bg-white px-3 py-3">
                                        <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500 font-semibold">Stack</p>
                                        <p className="text-[13px] text-slate-800 mt-1 leading-snug line-clamp-3">{project.technologies.slice(0, 3).join(' • ')}</p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.slice(0, 5).map((tech, i) => (
                                        <span key={i} className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <Link
                                    href={`/work#${slugify(project.title)}`}
                                    className="inline-flex items-center gap-2 text-primary-700 font-semibold hover:text-primary-600 transition-colors mt-auto"
                                >
                                    Read the case study
                                    <FaArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="flex justify-center">
                    <Link
                        href="/work"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-primary-500 to-primary-700 text-white font-semibold shadow-lg shadow-primary-200/60 hover:-translate-y-0.5 transition-transform"
                    >
                        View all case studies
                        <FaArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default FeaturedWork;
