import React from 'react';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import SectionLabel from './SectionLabel';
import ServiceTitle from './services/ServiceTitle';
import { projectLevels, exampleProjects, projectsByLevel } from '../data/projects';
import { slugify } from '../lib/slug';
import { demos } from '../data/demos';

const LEVEL_STYLES = {
    medium: { badge: 'bg-emerald-50 text-emerald-800 border-emerald-200', bar: 'bg-emerald-500', bars: 1 },
    advanced: { badge: 'bg-primary-50 text-primary-700 border-primary-200', bar: 'bg-primary-500', bars: 2 },
    expert: { badge: 'bg-amber-50 text-amber-900 border-amber-200', bar: 'bg-amber-500', bars: 3 },
};

const COMPARISON = [
    ['Rough timeframe', 'timeframe'],
    ['Who uses it', 'users'],
    ['Integrations', 'integrations'],
    ['Data', 'data'],
    ['Reliability', 'reliability'],
];

const LevelMeter = ({ level }) => (
    <span className="flex items-end gap-1" aria-hidden="true">
        {[1, 2, 3].map((step) => (
            <span
                key={step}
                className={`w-1.5 rounded-full ${step <= LEVEL_STYLES[level].bars ? LEVEL_STYLES[level].bar : 'bg-slate-200'}`}
                style={{ height: `${6 + step * 5}px` }}
            />
        ))}
    </span>
);

const Flow = ({ steps, title }) => (
    <ol className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2" aria-label={`How data moves: ${title}`}>
        {steps.map((step, index) => (
            <li key={step} className="flex flex-col sm:flex-row items-center gap-2">
                <span className="w-full sm:w-auto rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-center text-sm font-medium text-slate-800 shadow-sm">
                    {step}
                </span>
                {index < steps.length - 1 && (
                    <FiArrowRight className="w-4 h-4 shrink-0 rotate-90 sm:rotate-0 text-slate-400" aria-hidden="true" />
                )}
            </li>
        ))}
    </ol>
);

const demoFor = (project) => demos.find((demo) => demo.projectTitle === project.title);

const ProjectCard = ({ project, level }) => (
    <article id={slugify(project.title)} className="scroll-mt-28 rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${LEVEL_STYLES[level.id].badge}`}>{level.name} level</span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{project.category}</span>
                <span className="text-xs text-slate-500">Example blueprint</span>
            </div>
            <h3 className="text-2xl font-heading font-bold text-slate-900 mb-2">{project.title}</h3>
            <p className="mb-6 text-lg text-slate-700 leading-relaxed">{project.description}</p>
            {demoFor(project) && (
                <Link
                    href={`/demos/${demoFor(project).slug}`}
                    className="mb-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-primary-200 bg-primary-50 px-4 text-sm font-semibold text-primary-700 hover:border-primary-400"
                >
                    Try the sample demo<span className="sr-only">: {project.title}</span>
                    <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
            )}

            <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                    <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-500 mb-2">The problem</h4>
                    <p className="mb-0 text-slate-700 leading-relaxed">{project.problem}</p>
                </div>
                <div>
                    <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-500 mb-2">Our approach</h4>
                    <p className="mb-0 text-slate-700 leading-relaxed">{project.approach}</p>
                </div>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
                <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-500 mb-3">How it fits together</h4>
                <Flow steps={project.flow} title={project.title} />
            </div>

            {/* Native disclosure: the detail is in the HTML for search engines, and opens without JavaScript */}
            <details className="group mt-4 rounded-2xl border border-slate-200">
                <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-3 font-semibold text-slate-900 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 [&::-webkit-details-marker]:hidden">
                    <span>Hard parts, first release and measures</span>
                    <FiArrowRight className="w-5 h-5 shrink-0 text-primary-600 transition-transform group-open:rotate-90" aria-hidden="true" />
                </summary>
                <div className="space-y-5 px-5 pb-5">
                    <div className="grid md:grid-cols-3 gap-4">
                        {project.challenges.map((challenge) => (
                            <div key={challenge.title} className="rounded-2xl bg-slate-50 p-4">
                                <h4 className="font-semibold text-slate-900 mb-1">{challenge.title}</h4>
                                <p className="mb-0 text-sm text-slate-700 leading-relaxed">{challenge.text}</p>
                            </div>
                        ))}
                    </div>
                    <dl className="grid md:grid-cols-2 gap-4 text-slate-700">
                        <div>
                            <dt className="font-semibold text-slate-900">A first release would include</dt>
                            <dd className="mt-1 text-sm leading-relaxed">{project.firstRelease}</dd>
                        </div>
                        <div>
                            <dt className="font-semibold text-slate-900">What we would measure</dt>
                            <dd className="mt-1 text-sm leading-relaxed">{project.measure}</dd>
                        </div>
                    </dl>
                </div>
            </details>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-slate-200 bg-slate-50 px-6 py-4 sm:px-8">
            <ul className="flex flex-wrap gap-2" aria-label="Suggested technologies">
                {project.technologies.map((name) => (
                    <li key={name} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700">
                        {name}
                    </li>
                ))}
            </ul>
            <Link
                href={`/services/${project.service.slug}`}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-600"
            >
                {project.service.label}
                <FiArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
        </div>
    </article>
);

const WorkContent = () => (
    <div className="page-wrapper">
        <header className="page-hero bg-white border-b border-slate-200">
            <div className="content-container page-hero__content">
                <SectionLabel>Example projects</SectionLabel>
                <ServiceTitle normalText="Medium, advanced and" highlightText="expert projects" Tag="h1" />
                <p className="page-hero__description">
                    {exampleProjects.length} example blueprints showing how we would design and deliver software at three levels of complexity. They are not past client work.
                </p>
                <nav aria-label="Project levels" className="flex flex-wrap justify-center gap-3">
                    {projectLevels.map((level) => (
                        <a
                            key={level.id}
                            href={`#${level.id}`}
                            className="inline-flex min-h-[44px] items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-800 shadow-sm hover:border-primary-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                        >
                            <LevelMeter level={level.id} />
                            {level.name}
                        </a>
                    ))}
                </nav>
            </div>
        </header>

        <section className="py-12 md:py-16 bg-white" aria-labelledby="demos-heading">
            <div className="content-container">
                <h2 id="demos-heading" className="text-2xl md:text-3xl font-heading font-bold text-slate-900 mb-2 text-center">
                    Try a working sample
                </h2>
                <p className="mb-8 text-center text-slate-600">Small demos with made-up data that run in your browser. Not client projects.</p>
                <div className="grid lg:grid-cols-3 gap-6">
                    {demos.map((demo) => (
                        <Link
                            key={demo.slug}
                            href={`/demos/${demo.slug}`}
                            className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                        >
                            <span className={`mb-3 self-start rounded-full border px-3 py-1 text-xs font-semibold ${LEVEL_STYLES[demo.level.toLowerCase()].badge}`}>
                                {demo.level} level
                            </span>
                            <h3 className="text-xl font-semibold text-slate-900 mb-2">{demo.title}</h3>
                            <p className="flex-1 text-slate-600 leading-relaxed">{demo.summary}</p>
                            <span className="inline-flex items-center gap-2 font-semibold text-primary-700">
                                Open the demo
                                <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>

        <section className="py-12 md:py-16" aria-labelledby="compare-heading">
            <div className="content-container">
                <h2 id="compare-heading" className="text-2xl md:text-3xl font-heading font-bold text-slate-900 mb-6 text-center">
                    Which level is your project?
                </h2>
                <div className="grid lg:grid-cols-3 gap-6">
                    {projectLevels.map((level) => (
                        <div key={level.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                            <div className="flex items-center justify-between gap-3 mb-3">
                                <h3 className="text-xl font-semibold text-slate-900">{level.name}</h3>
                                <LevelMeter level={level.id} />
                            </div>
                            <p className="text-slate-700 leading-relaxed">{level.summary}</p>
                            <dl className="space-y-3 border-t border-slate-100 pt-4 text-sm">
                                {COMPARISON.map(([label, key]) => (
                                    <div key={key}>
                                        <dt className="font-semibold text-slate-900">{label}</dt>
                                        <dd className="text-slate-600">{level[key]}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    ))}
                </div>
                <p className="mt-6 mb-0 text-center text-sm text-slate-500">
                    Timeframes are rough guides. A proposal sets out the scope, timeline and cost for your project.
                </p>
            </div>
        </section>

        {projectLevels.map((level, index) => (
            <section
                key={level.id}
                id={level.id}
                className={`scroll-mt-24 py-12 md:py-16 ${index % 2 === 0 ? 'bg-white' : ''}`}
                aria-labelledby={`${level.id}-heading`}
            >
                <div className="content-container max-w-5xl">
                    <div className="mb-8 flex items-center gap-4">
                        <LevelMeter level={level.id} />
                        <div>
                            <h2 id={`${level.id}-heading`} className="text-2xl md:text-3xl font-heading font-bold text-slate-900">
                                {level.name} level projects
                            </h2>
                            <p className="mb-0 text-slate-600">{level.summary}</p>
                        </div>
                    </div>
                    <div className="space-y-8">
                        {projectsByLevel(level.id).map((project) => (
                            <ProjectCard key={project.id} project={project} level={level} />
                        ))}
                    </div>
                </div>
            </section>
        ))}

        <section className="py-12 md:py-16" aria-labelledby="work-cta-heading">
            <div className="content-container max-w-3xl text-center">
                <h2 id="work-cta-heading" className="text-2xl md:text-3xl font-heading font-bold text-slate-900 mb-4">Have something similar in mind?</h2>
                <p className="text-slate-700 mb-6">
                    Tell us which example is closest and what is different about yours. We reply within one business day.
                </p>
                <Link
                    href="/custom-order"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gradient-to-r from-primary-500 to-primary-700 px-8 py-3 font-bold text-white shadow-lg shadow-primary-500/30 transition-transform hover:-translate-y-0.5"
                >
                    Start your project
                    <FiArrowRight className="w-5 h-5" aria-hidden="true" />
                </Link>
            </div>
        </section>
    </div>
);

export default WorkContent;
