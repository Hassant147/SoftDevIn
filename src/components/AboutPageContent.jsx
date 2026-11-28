'use client'; // Assuming interactivity due to animations/hooks

import React from 'react';
import { motion } from 'framer-motion';
import { FiCpu, FiUsers, FiZap, FiShield, FiActivity } from 'react-icons/fi';
// SeoWrapper is not needed here as we will handle metadata in page.js, BUT keeping it for now if it renders internal head tags or just removing it if we move to layout/page.
// AboutPage in pages/ uses SeoWrapper. We should move that to metadata in src/app/about/page.jsx
import SectionLabel from './SectionLabel';
import SectionTitle from './SectionTitle';

const values = [
    { icon: <FiCpu />, title: 'Engineering Excellence', description: 'We aim for readable code that is reviewed, tested and checked for performance.' },
    { icon: <FiUsers />, title: 'Radical Transparency', description: 'You can follow the work through a shared repository, task board and chat.' },
    { icon: <FiZap />, title: 'Velocity with Quality', description: 'We use CI/CD pipelines and automated tests so we can release often and catch problems early.' },
    { icon: <FiShield />, title: 'Security First', description: 'Security is considered from the first design decisions, using OWASP guidance.' },
];

// What a client can expect from us. These are commitments, not track-record figures.
const commitments = [
    { value: '1 day', label: 'We reply within one business day' },
    { value: '30 min', label: 'Free discovery call' },
    { value: '2 weeks', label: 'Sprints, each ending in a demo' },
    { value: 'Written', label: 'Proposal before work starts' },
];

const AboutContent = () => {
    return (
        <div className="page-wrapper">
            {/* Hero Section */}
            <section className="page-hero">
                <div className="content-container">
                    <motion.div
                        initial={{ y: 30 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="page-hero__content space-y-6"
                    >
                        <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-100 text-sm font-semibold text-primary-700">
                            <FiActivity className="text-primary-600" />
                            Who we are
                        </p>
                        <SectionTitle normalText="About" highlightText="SoftDevIn" Tag="h1" />
                        <p className="page-hero__description">
                            SoftDevIn is a young software agency based in Islamabad, Pakistan. We build web, mobile, cloud and AI software, and take on remote projects from other countries.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Commitments */}
            <section className="section-container">
                <div className="content-container max-w-6xl space-y-8">
                    <div className="text-center space-y-2">
                        <SectionLabel>How we work</SectionLabel>
                        <SectionTitle normalText="What you can" highlightText="expect" />
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
                        {commitments.map((item) => (
                            <div key={item.label} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                                <p className="text-2xl md:text-3xl font-bold text-slate-900 mb-2 leading-none">{item.value}</p>
                                <p className="text-sm text-slate-600">{item.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="section-container bg-white">
                <div className="content-container max-w-6xl grid md:grid-cols-2 gap-8">
                    <motion.div
                        initial={{ y: 20 }}
                        whileInView={{ y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="bg-white border border-slate-200 text-slate-900 rounded-3xl p-8 shadow-lg shadow-slate-200/80"
                    >
                        <h2 className="section-heading heading-solid text-left text-primary-700 mb-3">Mission</h2>
                        <p className="text-slate-700 text-lg leading-relaxed">
                            Build useful software for startups and growing businesses, with a clear scope, steady delivery and honest communication.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ y: 20 }}
                        whileInView={{ y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm"
                    >
                        <h2 className="section-heading heading-solid text-left text-primary-700 mb-3">Vision</h2>
                        <p className="text-slate-700 text-lg leading-relaxed">
                            Become a product partner that clients in any country are glad to come back to.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Core Values */}
            <section className="section-container">
                <div className="content-container max-w-6xl">
                    <div className="text-center space-y-3 mb-12">
                        <SectionTitle normalText="Our Core" highlightText="Values" />
                        <p className="text-neutral-600 text-lg max-w-3xl mx-auto">
                            Principles that shape how we build, communicate and deliver.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                        {values.map((value, idx) => (
                            <motion.div
                                key={value.title}
                                initial={{ y: 20 }}
                                whileInView={{ y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.05 }}
                                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all"
                            >
                                <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-700 border border-primary-100 flex items-center justify-center mb-4">
                                    {value.icon}
                                </div>
                                <h3 className="text-xl font-semibold mb-2 text-slate-900">{value.title}</h3>
                                <p className="text-neutral-600 text-sm leading-relaxed">{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    );
};

export default AboutContent;
