import React from 'react';
import WorkContent from '../../components/WorkContent';
import { caseStudies } from '../../export';
import { SITE_URL, toJsonLd, createBreadcrumbs } from '../../lib/seo';

export const metadata = {
    title: 'Case Studies: Custom Software & AI Work',
    description: "Explore SoftDevIn's portfolio of enterprise software, mobile apps, and generative AI platforms delivered for international clients.",
    keywords: [
        'software portfolio',
        'software case studies',
        'custom app development portfolio',
        'react nextjs projects',
        'AI platform case studies',
        'enterprise cloud transformations',
    ],
    alternates: {
        canonical: '/work',
    },
    openGraph: {
        title: 'Case Studies: Custom Software & AI Work | SoftDevIn',
        description: "Explore SoftDevIn's portfolio of enterprise software, mobile apps, and generative AI platforms delivered for international clients.",
        url: '/work',
        type: 'website',
        siteName: 'SoftDevIn',
        images: [
            {
                url: '/opengraph-image.png',
                width: 1200,
                height: 630,
                alt: 'SoftDevIn Portfolio and Case Studies',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Case Studies: Custom Software & AI Work | SoftDevIn',
        description: "Explore SoftDevIn's portfolio of enterprise software, mobile apps, and generative AI platforms delivered for international clients.",
        images: ['/twitter-image.png'],
    },
};

export default function Page() {
    const portfolioSchema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'SoftDevIn Case Studies & Portfolio',
        description:
            "Explore SoftDevIn's client case studies across FinTech, Healthcare AI, and scalable SaaS platforms.",
        url: `${SITE_URL}/work`,
        mainEntity: {
            '@type': 'ItemList',
            itemListElement: caseStudies.map((item, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                item: {
                    '@type': 'CreativeWork',
                    name: item.title,
                    description: item.fullDescription,
                    genre: item.category,
                    provider: {
                        '@type': 'Organization',
                        '@id': `${SITE_URL}/#organization`,
                        name: 'SoftDevIn',
                        url: SITE_URL,
                    },
                },
            })),
        },
    };

    const breadcrumbSchema = createBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Our Work', path: '/work' },
    ]);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(portfolioSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }}
            />
            <WorkContent />
        </>
    );
}

