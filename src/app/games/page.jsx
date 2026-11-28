import React from 'react';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import SectionLabel from '../../components/SectionLabel';
import ServiceTitle from '../../components/services/ServiceTitle';
import ServiceCta from '../../components/services/ServiceCta';
import { games } from '../../data/games';
import { toJsonLd, createBreadcrumbs } from '../../lib/seo';

const title = 'Software Games: Plan, Fix and Launch';
const description =
    'Short browser games from SoftDevIn: plan an app, fix a messy spreadsheet and prepare a launch. No sign-up, and nothing personal collected.';

export const metadata = {
    title,
    description,
    alternates: { canonical: '/games' },
    openGraph: {
        title: `${title} | SoftDevIn`,
        description,
        url: '/games',
        type: 'website',
        siteName: 'SoftDevIn',
        images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: 'SoftDevIn games' }],
    },
    twitter: { card: 'summary_large_image', title: `${title} | SoftDevIn`, description, images: ['/opengraph-image.png'] },
};

export default function Page() {
    const breadcrumbSchema = createBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Games', path: '/games' },
    ]);

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }} />
            <div className="page-wrapper">
                <header className="page-hero bg-white border-b border-slate-200">
                    <div className="content-container page-hero__content">
                        <SectionLabel>Play</SectionLabel>
                        <ServiceTitle normalText="Games for people" highlightText="who ship software" Tag="h1" />
                        <p className="page-hero__description">
                            Three short games about the work we do. Each one ends with something you can send us if it helps.
                        </p>
                    </div>
                </header>

                <section className="py-12 md:py-16" aria-labelledby="games-list-heading">
                    <div className="content-container max-w-5xl">
                        <h2 id="games-list-heading" className="sr-only">Choose a game</h2>
                        <div className="grid gap-6 md:grid-cols-3">
                            {games.map((game) => (
                                <Link
                                    key={game.slug}
                                    href={`/games/${game.slug}`}
                                    className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                                >
                                    <span className="mb-3 self-start rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{game.level}</span>
                                    <h3 className="mb-2 text-xl font-semibold text-slate-900">{game.title}</h3>
                                    <p className="flex-1 text-slate-600 leading-relaxed">{game.summary}</p>
                                    <span className="mt-4 inline-flex items-center gap-2 font-semibold text-primary-700">
                                        Play now
                                        <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                <ServiceCta heading="Ready to talk about your project?" />
            </div>
        </>
    );
}
