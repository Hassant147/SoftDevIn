import React from 'react';
import WorkContent from '../../components/WorkContent';
import { exampleProjects } from '../../data/projects';
import { SITE_URL, toJsonLd, createBreadcrumbs } from '../../lib/seo';
import { slugify } from '../../lib/slug';

export const metadata = {
    title: 'Software Project Examples by Complexity',
    description: "Medium, advanced and expert software project examples: apps, SaaS, AI and modernization, with architecture, hard parts and timeframes. Not client work.",
    keywords: [
        'example software projects',
        'AI document assistant project',
        'booking app development',
        'online store rebuild',
        'internal dashboard development',
    ],
    alternates: {
        canonical: '/work',
    },
    openGraph: {
        title: 'Software Project Examples by Complexity | SoftDevIn',
        description: "Medium, advanced and expert software project examples: apps, SaaS, AI and modernization, with architecture, hard parts and timeframes. Not client work.",
        url: '/work',
        type: 'website',
        siteName: 'SoftDevIn',
        images: [
            {
                url: '/opengraph-image.png',
                width: 1200,
                height: 630,
                alt: 'SoftDevIn example projects',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Software Project Examples by Complexity | SoftDevIn',
        description: "Medium, advanced and expert software project examples: apps, SaaS, AI and modernization, with architecture, hard parts and timeframes. Not client work.",
        images: ['/twitter-image.png'],
    },
};

export default function Page() {
    const examplesSchema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'SoftDevIn example projects',
        description:
            'Illustrative project blueprints at medium, advanced and expert level showing how SoftDevIn would design and deliver them. They are not past client work.',
        url: `${SITE_URL}/work`,
        mainEntity: {
            '@type': 'ItemList',
            itemListElement: exampleProjects.map((item, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: item.title,
                url: `${SITE_URL}/work#${slugify(item.title)}`,
            })),
        },
    };

    const breadcrumbSchema = createBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Example projects', path: '/work' },
    ]);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(examplesSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }}
            />
            <WorkContent />
        </>
    );
}

