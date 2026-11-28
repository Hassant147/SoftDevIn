'use client';

// Technologies page - comprehensive tech stack showcase
import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaCode } from 'react-icons/fa';

import SectionLabel from './SectionLabel';
import { technologies, technologyCategories } from '../data/technologies';

const TechnologiesContent = () => {
    const [activeCategory, setActiveCategory] = useState('all');

    const categories = [
        { id: 'all', name: 'All Technologies', Icon: FaCode },
        ...technologyCategories,
    ];

    const filteredTech = activeCategory === 'all'
        ? technologies
        : technologies.filter(tech => tech.category === activeCategory);

    return (
        <div className="page-wrapper">
            {/* Hero Section - rendered visible on first paint (no opacity 0 start) */}
            <section className="page-hero bg-white">
                <div className="content-container page-hero__content">
                    <SectionLabel>Technology</SectionLabel>
                    <h1 className="section-title mb-6 text-center">
                        Our Technology Stack
                    </h1>

                    <motion.p
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        className="page-hero__description"
                    >
                        We select our stack based on stability, ecosystem maturity, and performance. No resume-driven development—just proven engineering tools.
                    </motion.p>
                </div>
            </section>

            {/* Category Filter */}
            <section className="bg-white border-b border-neutral-200 py-12">
                <div className="content-container">
                    <div role="group" aria-label="Filter technologies by category" className="flex flex-wrap justify-center gap-3">
                        {categories.map((category) => {
                            const isActive = activeCategory === category.id;
                            const Icon = category.Icon;
                            return (
                                <button
                                    key={category.id}
                                    type="button"
                                    aria-pressed={isActive}
                                    onClick={() => setActiveCategory(category.id)}
                                    className={`px-6 py-3 rounded-full font-medium transition-all flex items-center gap-2 ${isActive
                                        ? 'bg-gradient-to-r from-primary-500 to-primary-700 text-white shadow-lg shadow-primary-500/30'
                                        : 'bg-white text-slate-600 border border-slate-200 hover:border-primary-200 hover:text-primary-700'
                                        }`}
                                >
                                    <Icon />
                                    {category.name}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Technologies Grid */}
            <section className="section-container">
                <div className="content-container">
                    <h2 className="sr-only">Technologies we use</h2>
                    {filteredTech.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
                            {filteredTech.map((tech, index) => (
                                <motion.div
                                    key={tech.name}
                                    initial={{ scale: 0.9 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 0.4, delay: index * 0.05 }}
                                    className="bg-white rounded-2xl p-8 hover-lift border border-neutral-200 shadow-sm hover:shadow-xl transition-all group"
                                >
                                    <div
                                        className="text-6xl mb-6 flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                                        style={{ color: tech.color }}
                                    >
                                        <tech.Icon aria-hidden="true" />
                                    </div>
                                    <h3 className="text-xl font-heading font-bold text-center text-neutral-800 mb-2">
                                        {tech.name}
                                    </h3>
                                    <p className="text-center text-neutral-500 text-sm font-medium">
                                        {tech.description}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center bg-white border border-slate-200 rounded-2xl p-10">
                            <p className="text-lg text-slate-700">
                                No technologies in this category yet — <Link href="/custom-order" className="font-semibold text-primary-600 hover:text-primary-700 underline underline-offset-4">ask us about your stack.</Link>
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-container bg-gradient-to-b from-white via-slate-50 to-white border-t border-slate-200">
                <div className="content-container">
                    <motion.div
                        initial={{ y: 50 }}
                        whileInView={{ y: 0 }}
                        viewport={{ once: true }}
                        className="text-center bg-white border border-slate-200 rounded-3xl p-10 shadow-2xl shadow-slate-200"
                    >
                        <h2 className="section-heading heading-solid text-center text-slate-900 mb-4">
                            Have a stack in mind? Let&apos;s talk.
                        </h2>
                        <p className="text-lg text-slate-700 mb-8 max-w-2xl mx-auto">
                            Our architects are ready to design a solution that fits your legacy constraints and future goals.
                        </p>
                        <Link
                            href="/custom-order"
                            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary-500 to-primary-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg shadow-primary-500/40 transition-transform hover:-translate-y-0.5"
                        >
                            Start Your Project →
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default TechnologiesContent;
