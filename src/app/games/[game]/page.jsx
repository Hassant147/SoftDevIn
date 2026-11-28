import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ServiceCta from '../../../components/services/ServiceCta';
import MissionLaunch from '../../../components/games/mission/MissionLaunch';
import { games, getGame } from '../../../data/games';
import { toJsonLd, createBreadcrumbs } from '../../../lib/seo';

const COMPONENTS = {
    'mission-launch': MissionLaunch,
};

export const dynamicParams = false;

export function generateStaticParams() {
    return games.map((game) => ({ game: game.slug }));
}

export async function generateMetadata({ params }) {
    const { game: slug } = await params;
    const game = getGame(slug);
    if (!game) {
        return {};
    }

    const { metaTitle, metaDescription: description } = game;
    const path = `/games/${game.slug}`;
    const images = [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: `SoftDevIn ${game.title}` }];

    return {
        title: metaTitle,
        description,
        alternates: { canonical: path },
        openGraph: { title: `${metaTitle} | SoftDevIn`, description, url: path, type: 'website', siteName: 'SoftDevIn', images },
        twitter: { card: 'summary_large_image', title: `${metaTitle} | SoftDevIn`, description, images: ['/opengraph-image.png'] },
    };
}

export default async function Page({ params }) {
    const { game: slug } = await params;
    const game = getGame(slug);
    if (!game) {
        notFound();
    }
    const Game = COMPONENTS[game.slug];

    const breadcrumbSchema = createBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Games', path: '/games' },
        { name: game.title, path: `/games/${game.slug}` },
    ]);

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }} />
            <div className="page-wrapper">
                <section className="px-3 pb-10 pt-[calc(var(--header-h)+1.25rem)] sm:px-6" aria-labelledby="game-heading">
                    <div className="mx-auto max-w-6xl">
                        <h1 id="game-heading" className="sr-only">{game.title}</h1>
                        <Game />
                        <p className="mb-0 mt-4 text-center text-sm text-slate-600">
                            A story game, not a client project.{' '}
                            <Link href={`/services/${game.service.slug}`} className="font-semibold text-primary-700 underline underline-offset-4">
                                {game.service.label}
                            </Link>
                        </p>
                    </div>
                </section>

                <section className="bg-white py-12" aria-labelledby="privacy-heading">
                    <div className="content-container max-w-3xl">
                        <h2 id="privacy-heading" className="mb-4 text-2xl font-heading font-bold text-slate-900">Nothing personal is collected</h2>
                        <p className="mb-0 text-slate-700 leading-relaxed">
                            The game runs in your browser. Our analytics records that a game was started or finished, with the
                            ending reached. If you send the result to us, your choices travel to the quote form in its page
                            address, so analytics can record them too. They contain nothing that identifies you, and you add your
                            own name and details on the form.
                        </p>
                    </div>
                </section>

                <ServiceCta heading="Want a real plan for your project?" />
            </div>
        </>
    );
}
