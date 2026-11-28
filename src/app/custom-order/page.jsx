import React from 'react';
import CustomOrderContent from '../../components/CustomOrderContent';
import { toBrief } from '../../data/games';
import { SITE_URL, toJsonLd, createBreadcrumbs } from '../../lib/seo';

export const metadata = {
    title: 'Start a Project & Request a Software Quote',
    description: 'Tell us about your project requirements. Get an architectural assessment, timeline estimate, and quote for custom web, mobile, or AI product development.',
    keywords: [
        'hire developers',
        'custom software quote',
        'software development cost estimate',
        'hire dedicated engineering team',
        'ai product development quote',
        'software project brief',
    ],
    alternates: {
        canonical: '/custom-order',
    },
    openGraph: {
        title: 'Start a Project & Request a Software Quote | SoftDevIn',
        description: 'Tell us about your project requirements. Get an architectural assessment, timeline estimate, and quote for custom web, mobile, or AI product development.',
        url: '/custom-order',
        type: 'website',
        siteName: 'SoftDevIn',
        images: [
            {
                url: '/opengraph-image.png',
                width: 1200,
                height: 630,
                alt: 'Start a Project with SoftDevIn',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Start a Project & Request a Software Quote | SoftDevIn',
        description: 'Tell us about your project requirements. Get an architectural assessment, timeline estimate, and quote for custom web, mobile, or AI product development.',
        images: ['/twitter-image.png'],
    },
};

// A game result arrives as ?brief=... (only the visitor's choices, never personal details).
export default async function Page({ searchParams }) {
    const { brief } = await searchParams;
    const initialBrief = typeof brief === 'string' ? toBrief(brief) : '';

    const contactPageSchema = {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Start a Project with SoftDevIn',
        description:
            'Submit your custom software or AI project brief to receive scope and cost estimates.',
        url: `${SITE_URL}/custom-order`,
        mainEntity: {
            '@type': 'Organization',
            '@id': `${SITE_URL}/#organization`,
            name: 'SoftDevIn',
            url: SITE_URL,
            email: 'support@softdevin.com',
            telephone: '+92-336-5690614',
        },
    };

    const breadcrumbSchema = createBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Start a Project', path: '/custom-order' },
    ]);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(contactPageSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }}
            />
            <CustomOrderContent initialBrief={initialBrief} />
        </>
    );
}

