import React from 'react';
import Link from 'next/link';
import { FiChevronDown, FiExternalLink } from 'react-icons/fi';
import SectionLabel from '../SectionLabel';
import ServiceTitle from '../services/ServiceTitle';
import ServiceLinkCard from '../services/ServiceLinkCard';
import ServiceCta from '../services/ServiceCta';
import { getService } from '../../data/services';
import { regions } from '../../data/regions';
import { blogPosts } from '../../data/blogPosts';

const headingClass = 'text-2xl md:text-3xl font-heading font-bold text-slate-900 mb-6';

const Section = ({ id, title, white = false, children }) => (
    <section className={`py-12 md:py-16 ${white ? 'bg-white' : ''}`} aria-labelledby={id}>
        <div className="content-container max-w-4xl">
            <h2 id={id} className={headingClass}>{title}</h2>
            {children}
        </div>
    </section>
);

const checkedOn = (isoDate) =>
    new Date(`${isoDate}T00:00:00Z`).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
    });

const SourceLinks = ({ sources }) => (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
        {sources.map((source) => (
            <li key={source.url}>
                <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[24px] items-center gap-1 text-primary-700 underline underline-offset-4"
                >
                    Source: {source.label}
                    <FiExternalLink aria-hidden="true" />
                </a>
            </li>
        ))}
    </ul>
);

const RegionDetail = ({ region }) => (
    <article className="page-wrapper">
        <header className="page-hero bg-white border-b border-slate-200">
            <div className="content-container page-hero__content">
                <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
                    <ol className="flex flex-wrap items-center justify-center gap-2">
                        <li><Link href="/" className="hover:text-primary-700">Home</Link></li>
                        <li aria-hidden="true">/</li>
                        <li><Link href="/regions" className="hover:text-primary-700">Regions</Link></li>
                        <li aria-hidden="true">/</li>
                        <li aria-current="page" className="text-slate-700">{region.shortName}</li>
                    </ol>
                </nav>
                <SectionLabel>Working with us</SectionLabel>
                <ServiceTitle normalText={region.heading} Tag="h1" />
                <p className="page-hero__description">{region.intro}</p>
            </div>
        </header>

        <Section id="time-heading" title="Time difference and working week">
            <ul className="space-y-3">
                {region.timeRows.map((row) => (
                    <li key={row.place} className="bg-white border border-slate-200 rounded-2xl p-5">
                        <h3 className="text-lg font-semibold text-slate-900 mb-1">{row.place}</h3>
                        <p className="mb-0 text-slate-700">{row.difference}.</p>
                        <p className="mb-0 text-sm text-slate-500">{row.week}.</p>
                    </li>
                ))}
            </ul>
            <p className="mt-4 mb-0 text-slate-700 leading-relaxed">{region.timeNote}</p>
            {region.timeSources && (
                <div className="mt-3">
                    <SourceLinks sources={region.timeSources} />
                </div>
            )}
        </Section>

        <Section id="facts-heading" title="What to settle before the project" white>
            <div className="space-y-6">
                {region.facts.map((fact) => (
                    <div key={fact.title}>
                        <h3 className="text-xl font-semibold text-slate-900 mb-2">{fact.title}</h3>
                        <p className="mb-2 text-slate-700 leading-relaxed">{fact.text}</p>
                        <SourceLinks sources={fact.sources} />
                    </div>
                ))}
            </div>
            <p className="mt-8 mb-0 text-sm text-slate-500">
                Checked on {checkedOn(region.updated)}. Rules change, and this is general information, not legal or tax advice.
            </p>
        </Section>

        <Section id="first-heading" title={region.firstProject.title}>
            <p className="mb-0 text-slate-700 leading-relaxed">{region.firstProject.text}</p>
            <h3 className="mt-8 mb-3 text-lg font-semibold text-slate-900">Related guides</h3>
            <ul className="space-y-2">
                {region.guides.map((slug) => (
                    <li key={slug}>
                        <Link href={`/blog/${slug}`} className="inline-flex min-h-[24px] items-center font-semibold text-primary-700 underline underline-offset-4">
                            {blogPosts.find((post) => post.slug === slug).title}
                        </Link>
                    </li>
                ))}
            </ul>
        </Section>

        <Section id="questions-heading" title="Questions buyers ask" white>
            <div className="space-y-3">
                {region.faqs.map((faq) => (
                    <details key={faq.question} className="group border border-slate-200 rounded-2xl bg-white shadow-sm">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500 [&::-webkit-details-marker]:hidden">
                            <h3 className="text-base font-semibold text-slate-900">{faq.question}</h3>
                            <FiChevronDown className="w-5 h-5 shrink-0 text-primary-600 transition-transform group-open:rotate-180" aria-hidden="true" />
                        </summary>
                        <p className="mb-0 px-5 pb-5 text-slate-600 leading-relaxed">{faq.answer}</p>
                    </details>
                ))}
            </div>
        </Section>

        <section className="py-12 md:py-16" aria-labelledby="related-heading">
            <div className="content-container">
                <h2 id="related-heading" className={`${headingClass} text-center`}>Services to start with</h2>
                <div className="grid md:grid-cols-3 gap-6">
                    {region.firstProject.services.map((slug) => (
                        <ServiceLinkCard key={slug} service={getService(slug)} />
                    ))}
                </div>
                <p className="mt-8 mb-0 text-center text-slate-600">
                    Based somewhere else?{' '}
                    {regions
                        .filter((other) => other.slug !== region.slug)
                        .map((other, index) => (
                            <React.Fragment key={other.slug}>
                                {index > 0 && ' · '}
                                <Link href={`/regions/${other.slug}`} className="font-semibold text-primary-700 underline underline-offset-4">
                                    {other.shortName}
                                </Link>
                            </React.Fragment>
                        ))}
                </p>
            </div>
        </section>

        <ServiceCta heading="Tell us about your project" />
    </article>
);

export default RegionDetail;
