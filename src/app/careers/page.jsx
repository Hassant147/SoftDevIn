import React from 'react';
import CareersContent from '../../components/CareersContent';
import { SITE_URL, toJsonLd, createBreadcrumbs } from '../../lib/seo';

export const metadata = {
    title: 'Careers - Join Our Engineering & AI Studio',
    description: 'Explore engineering and design career opportunities at SoftDevIn. Work on high-impact cloud architectures, AI models, and enterprise software.',
    keywords: [
        'software engineering jobs',
        'remote developer jobs',
        'ai engineer careers',
        'nextjs developer jobs islamabad',
        'softdevin careers',
        'tech studio jobs pakistan',
    ],
    alternates: {
        canonical: '/careers',
    },
    openGraph: {
        title: 'Careers - Join Our Engineering & AI Studio | SoftDevIn',
        description: 'Explore engineering and design career opportunities at SoftDevIn. Work on high-impact cloud architectures, AI models, and enterprise software.',
        url: '/careers',
        type: 'website',
        siteName: 'SoftDevIn',
        images: [
            {
                url: '/opengraph-image.png',
                width: 1200,
                height: 630,
                alt: 'SoftDevIn Careers',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Careers - Join Our Engineering & AI Studio | SoftDevIn',
        description: 'Explore engineering and design career opportunities at SoftDevIn. Work on high-impact cloud architectures, AI models, and enterprise software.',
        images: ['/twitter-image.png'],
    },
};

export default function Page() {
    const careersSchema = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'SoftDevIn Careers',
        description:
            'Careers and engineering opportunities at SoftDevIn, specializing in AI, full-stack software, and distributed systems.',
        url: `${SITE_URL}/careers`,
    };

    const breadcrumbSchema = createBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Careers', path: '/careers' },
    ]);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(careersSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }}
            />
            <CareersContent />
        </>
    );
}

