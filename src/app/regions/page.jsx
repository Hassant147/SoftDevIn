import React from 'react';
import Link from 'next/link';
import SectionLabel from '../../components/SectionLabel';
import ServiceTitle from '../../components/services/ServiceTitle';
import ServiceCta from '../../components/services/ServiceCta';
import { regions } from '../../data/regions';
import { toJsonLd, createBreadcrumbs } from '../../lib/seo';

const title = 'Working With Our Team From Abroad';
const description =
    'How to work with SoftDevIn in Pakistan from the USA, UK, Europe, Australia or the Gulf: time differences, data rules, tax questions and what to agree first.';

export const metadata = {
    title,
    description,
    alternates: { canonical: '/regions' },
    openGraph: {
        title: `${title} | SoftDevIn`,
        description,
        url: '/regions',
        type: 'website',
        siteName: 'SoftDevIn',
        images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: 'SoftDevIn: working with us from abroad' }],
    },
    twitter: { card: 'summary_large_image', title: `${title} | SoftDevIn`, description, images: ['/opengraph-image.png'] },
};

const agreeFirst = [
    'Which law governs the agreement and how disputes are handled',
    'Who owns the code, and when ownership passes to you',
    'Repository, cloud, domain and app store accounts held in your company’s name',
    'What personal data developers may see, and under which safeguard',
    'Currency, payment schedule and who bears any tax deducted from payments',
    'Meeting window, written updates and how either side ends the work',
];

export default function Page() {
    const breadcrumbSchema = createBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Regions', path: '/regions' },
    ]);

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }} />
            <div className="page-wrapper">
                <header className="page-hero bg-white border-b border-slate-200">
                    <div className="content-container page-hero__content">
                        <SectionLabel>Working with us</SectionLabel>
                        <ServiceTitle normalText="Working with our team" highlightText="from abroad" Tag="h1" />
                        <p className="page-hero__description">
                            We are based in Islamabad, Pakistan, and work remotely. Pick your region to see the time difference, the rules worth checking and a sensible first project.
                        </p>
                    </div>
                </header>

                <section className="py-12 md:py-16" aria-labelledby="regions-heading">
                    <div className="content-container max-w-4xl">
                        <h2 id="regions-heading" className="text-2xl md:text-3xl font-heading font-bold text-slate-900 mb-6">Choose your region</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {regions.map((region) => (
                                <Link
                                    key={region.slug}
                                    href={`/regions/${region.slug}`}
                                    className="block h-full rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm transition-all hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                                >
                                    <h3 className="text-xl font-semibold text-slate-900 mb-3">{region.name}</h3>
                                    <p className="mb-0 text-slate-600 leading-relaxed">{region.cardSummary}</p>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-12 md:py-16 bg-white" aria-labelledby="agree-heading">
                    <div className="content-container max-w-4xl">
                        <h2 id="agree-heading" className="text-2xl md:text-3xl font-heading font-bold text-slate-900 mb-6">Agree these before any team abroad starts</h2>
                        <ul className="list-disc pl-6 space-y-2 text-slate-700">
                            {agreeFirst.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                        <p className="mt-6 mb-0 text-slate-700">
                            More detail is in our{' '}
                            <Link href="/blog/outsourcing-software-development-pakistan-checklist" className="font-semibold text-primary-700 underline underline-offset-4">
                                buyer’s checklist for outsourcing to Pakistan
                            </Link>
                            .
                        </p>
                    </div>
                </section>

                <ServiceCta heading="Tell us about your project" />
            </div>
        </>
    );
}
