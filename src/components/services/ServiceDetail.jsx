import React from 'react';
import Link from 'next/link';
import { FiCheck, FiChevronDown } from 'react-icons/fi';
import SectionLabel from '../SectionLabel';
import ServiceTitle from './ServiceTitle';
import EngagementSteps from './EngagementSteps';
import ServiceLinkCard from './ServiceLinkCard';
import ServiceCta from './ServiceCta';
import { getService } from '../../data/services';
import { blogPosts } from '../../data/blogPosts';
import { demos } from '../../data/demos';

const headingClass = 'text-2xl md:text-3xl font-heading font-bold text-slate-900 mb-6';
const cardClass = 'bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm';

const CheckList = ({ items }) => (
    <ul className="space-y-3">
        {items.map((item) => (
            <li key={item} className="flex gap-3 text-slate-700 leading-relaxed">
                <FiCheck className="mt-1 w-5 h-5 shrink-0 text-primary-600" aria-hidden="true" />
                <span>{item}</span>
            </li>
        ))}
    </ul>
);

const Section = ({ id, title, white = false, children }) => (
    <section className={`py-12 md:py-16 ${white ? 'bg-white' : ''}`} aria-labelledby={id}>
        <div className="content-container max-w-4xl">
            <h2 id={id} className={headingClass}>{title}</h2>
            {children}
        </div>
    </section>
);

// Demos and articles that point to this service. Renders nothing when there are none.
const ReadingList = ({ slug }) => {
    const items = [
        ...demos
            .filter((demo) => demo.service.slug === slug)
            .map((demo) => ({ href: `/demos/${demo.slug}`, kind: 'Sample demo', title: demo.title })),
        ...blogPosts
            .filter((post) => post.relatedService?.slug === slug)
            .map((post) => ({ href: `/blog/${post.slug}`, kind: 'Article', title: post.title })),
    ];

    if (items.length === 0) {
        return null;
    }

    return (
        <Section id="reading-heading" title="Read and try">
            <ul className="grid sm:grid-cols-2 gap-4">
                {items.map((item) => (
                    <li key={item.href}>
                        <Link
                            href={item.href}
                            className="block h-full bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:border-primary-300 hover:shadow-md transition"
                        >
                            <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-primary-700 mb-2">{item.kind}</span>
                            <span className="font-semibold text-slate-900">{item.title}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </Section>
    );
};

const ServiceDetail = ({ service }) => (
    <article className="page-wrapper">
        <header className="page-hero bg-white border-b border-slate-200">
            <div className="content-container page-hero__content">
                <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
                    <ol className="flex flex-wrap items-center justify-center gap-2">
                        <li><Link href="/" className="hover:text-primary-700">Home</Link></li>
                        <li aria-hidden="true">/</li>
                        <li><Link href="/services" className="hover:text-primary-700">Services</Link></li>
                        <li aria-hidden="true">/</li>
                        <li aria-current="page" className="text-slate-700">{service.name}</li>
                    </ol>
                </nav>
                <SectionLabel>Services</SectionLabel>
                <ServiceTitle normalText={service.name} Tag="h1" />
                <p className="page-hero__description">{service.intro}</p>
            </div>
        </header>

        <Section id="audience-heading" title="Who it is for">
            <div className={cardClass}>
                <CheckList items={service.audience} />
            </div>
        </Section>

        <Section id="problems-heading" title="Problems it solves" white>
            <div className="grid md:grid-cols-3 gap-4">
                {service.problems.map((problem) => (
                    <div key={problem.title} className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
                        <h3 className="text-lg font-semibold text-slate-900 mb-2">{problem.title}</h3>
                        <p className="mb-0 text-slate-600 leading-relaxed">{problem.text}</p>
                    </div>
                ))}
            </div>
        </Section>

        {service.focus && (
            <Section id="focus-heading" title={service.focus.heading}>
                {service.focus.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-slate-700 leading-relaxed">{paragraph}</p>
                ))}
                <Link href={service.focus.link.href} className="font-semibold text-primary-600 hover:text-primary-700 underline underline-offset-4">
                    {service.focus.link.label}
                </Link>
            </Section>
        )}

        <Section id="deliverables-heading" title="What is delivered">
            <div className={cardClass}>
                <CheckList items={service.deliverables} />
            </div>
        </Section>

        <Section id="tradeoffs-heading" title="Trade-offs to weigh first" white>
            <div className="space-y-6">
                {service.tradeoffs.map((tradeoff) => (
                    <div key={tradeoff.title}>
                        <h3 className="text-xl font-semibold text-slate-900 mb-2">{tradeoff.title}</h3>
                        <p className="mb-0 text-slate-700 leading-relaxed">{tradeoff.text}</p>
                    </div>
                ))}
            </div>
        </Section>

        <Section id="prepare-heading" title="What to prepare">
            <div className={cardClass}>
                <p className="text-slate-600">None of this has to be perfect, but it makes the first conversation far more useful.</p>
                <CheckList items={service.prepare} />
            </div>
        </Section>

        <Section id="engagement-heading" title="How an engagement runs" white>
            <EngagementSteps notes={service.engagement} steps={service.engagement.steps} />
            <p className="mt-4 mb-0 text-slate-700 leading-relaxed">{service.engagement.model}</p>
        </Section>

        <Section id="technologies-heading" title="Relevant technologies">
            <ul className="flex flex-wrap gap-2 mb-5">
                {service.technologies.map((name) => (
                    <li key={name} className="px-4 py-2 rounded-full bg-white border border-slate-200 text-sm font-medium text-slate-700">
                        {name}
                    </li>
                ))}
            </ul>
            <Link href="/technologies" className="font-semibold text-primary-600 hover:text-primary-700 underline underline-offset-4">
                See our full technology stack
            </Link>
        </Section>

        <Section id="questions-heading" title="Questions buyers ask" white>
            <div className="space-y-3">
                {service.faqs.map((faq) => (
                    <details key={faq.question} className="group border border-slate-200 rounded-2xl bg-white shadow-sm">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500 [&::-webkit-details-marker]:hidden">
                            <h3 className="text-base font-semibold text-slate-900">{faq.question}</h3>
                            <FiChevronDown
                                className="w-5 h-5 shrink-0 text-primary-600 transition-transform group-open:rotate-180"
                                aria-hidden="true"
                            />
                        </summary>
                        <p className="mb-0 px-5 pb-5 text-slate-600 leading-relaxed">{faq.answer}</p>
                    </details>
                ))}
            </div>
        </Section>

        <ReadingList slug={service.slug} />

        <section className="py-12 md:py-16" aria-labelledby="related-heading">
            <div className="content-container">
                <h2 id="related-heading" className={`${headingClass} text-center`}>Related services</h2>
                <div className="grid md:grid-cols-3 gap-6">
                    {service.related.map((slug) => (
                        <ServiceLinkCard key={slug} service={getService(slug)} />
                    ))}
                </div>
            </div>
        </section>

        <ServiceCta heading="Tell us about your project" />
    </article>
);

export default ServiceDetail;
