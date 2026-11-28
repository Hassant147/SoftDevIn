import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SectionLabel from '../../../components/SectionLabel';
import ServiceTitle from '../../../components/services/ServiceTitle';
import ServiceCta from '../../../components/services/ServiceCta';
import GameFrame from '../../../components/games/GameFrame';
import BlueprintBuilder from '../../../components/games/BlueprintBuilder';
import SpreadsheetEscape from '../../../components/games/SpreadsheetEscape';
import LaunchDay from '../../../components/games/LaunchDay';
import { games, getGame } from '../../../data/games';
import { toJsonLd, createBreadcrumbs } from '../../../lib/seo';

const COMPONENTS = {
    'blueprint-builder': BlueprintBuilder,
    'spreadsheet-escape': SpreadsheetEscape,
    'launch-day': LaunchDay,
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
                <header className="page-hero bg-white border-b border-slate-200">
                    <div className="content-container page-hero__content">
                        <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
                            <ol className="flex flex-wrap items-center justify-center gap-2">
                                <li><Link href="/" className="hover:text-primary-700">Home</Link></li>
                                <li aria-hidden="true">/</li>
                                <li><Link href="/games" className="hover:text-primary-700">Games</Link></li>
                                <li aria-hidden="true">/</li>
                                <li aria-current="page" className="text-slate-700">{game.title}</li>
                            </ol>
                        </nav>
                        <SectionLabel>{game.level}</SectionLabel>
                        <ServiceTitle normalText={game.title} Tag="h1" />
                        <p className="page-hero__description">{game.summary}</p>
                    </div>
                </header>

                <section className="py-10 md:py-14" aria-labelledby="game-heading">
                    <div className="content-container max-w-4xl">
                        <h2 id="game-heading" className="sr-only">Play {game.title}</h2>
                        <GameFrame>
                            <Game />
                        </GameFrame>
                    </div>
                </section>

                <section className="py-12 bg-white" aria-labelledby="privacy-heading">
                    <div className="content-container max-w-3xl">
                        <h2 id="privacy-heading" className="mb-4 text-2xl font-heading font-bold text-slate-900">Nothing personal is collected</h2>
                        <p className="text-slate-700 leading-relaxed">
                            The game runs in your browser. If you send the result to us, only your choices are included, and you
                            add your own name and details on the quote form. Game plays are counted only as a number, with no details.
                        </p>
                        <p className="mb-0 mt-4 text-sm text-slate-500">
                            Related service:{' '}
                            <Link href={`/services/${game.service.slug}`} className="font-semibold text-primary-700 underline underline-offset-4">
                                {game.service.label}
                            </Link>
                        </p>
                    </div>
                </section>

                <ServiceCta heading="Want a real plan for your project?" />
            </div>
        </>
    );
}
