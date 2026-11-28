import React from 'react';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import SectionLabel from '../../components/SectionLabel';
import ServiceTitle from '../../components/services/ServiceTitle';
import ServiceCta from '../../components/services/ServiceCta';
import { games } from '../../data/games';
import { toJsonLd, createBreadcrumbs } from '../../lib/seo';

const title = 'Mission: Launch and Other Games';
const description =
    'Play Mission: Launch, our browser story game: build your app as a spaceship and fly it through launch day. No sign-up needed.';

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
                        <ServiceTitle normalText="Can your idea" highlightText="survive launch day?" Tag="h1" />
                        <p className="page-hero__description">
                            A short story game about building and launching an app. It ends with something you can send us if it helps.
                        </p>
                    </div>
                </header>

                <section className="py-12 md:py-16" aria-labelledby="games-list-heading">
                    <div className="content-container max-w-5xl">
                        <h2 id="games-list-heading" className="sr-only">Play</h2>
                        {games.map((game) => (
                            <Link
                                key={game.slug}
                                href={`/games/${game.slug}`}
                                className="group block overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_80%_20%,#6d28d9_0%,#1e1b4b_40%,#020617_75%)] p-8 text-white shadow-2xl shadow-violet-300/50 transition-transform hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-500 sm:p-12"
                            >
                                <span className="text-xs font-bold uppercase tracking-[0.35em] text-cyan-300">{game.level}</span>
                                <h3 className="mb-3 mt-3 font-heading text-4xl font-black text-white sm:text-6xl">{game.title}</h3>
                                <p className="mb-6 max-w-xl text-lg text-slate-200">{game.summary}</p>
                                <span className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 font-bold text-slate-900">
                                    Start the mission
                                    <FiArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>

                <ServiceCta heading="Ready to talk about your project?" />
            </div>
        </>
    );
}
