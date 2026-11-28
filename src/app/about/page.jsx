import React from 'react';
import AboutContent from '../../components/AboutPageContent';
import { SITE_URL, toJsonLd, createBreadcrumbs } from '../../lib/seo';

export const metadata = {
    title: 'About Us - Software Engineering & AI Agency',
    description: "Learn about SoftDevIn's mission to deliver enterprise-grade software, AI solutions, and dedicated engineering teams with global delivery standards.",
    keywords: [
        'about softdevin',
        'software development company islamabad',
        'ai engineering team',
        'software agency leadership',
        'custom software builders',
        'enterprise engineering agency',
    ],
    alternates: {
        canonical: '/about',
    },
    openGraph: {
        title: 'About Us - Software Engineering & AI Agency | SoftDevIn',
        description: "Learn about SoftDevIn's mission to deliver enterprise-grade software, AI solutions, and dedicated engineering teams with global delivery standards.",
        url: '/about',
        type: 'website',
        siteName: 'SoftDevIn',
        images: [
            {
                url: '/opengraph-image.png',
                width: 1200,
                height: 630,
                alt: 'About SoftDevIn - Software Development Agency',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'About Us - Software Engineering & AI Agency | SoftDevIn',
        description: "Learn about SoftDevIn's mission to deliver enterprise-grade software, AI solutions, and dedicated engineering teams with global delivery standards.",
        images: ['/twitter-image.png'],
    },
};

export default function Page() {
    const aboutSchema = {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About SoftDevIn',
        description:
            'SoftDevIn is a software engineering studio delivering full-stack web, mobile, and AI solutions.',
        url: `${SITE_URL}/about`,
        mainEntity: {
            '@type': 'Organization',
            '@id': `${SITE_URL}/#organization`,
            name: 'SoftDevIn',
            url: SITE_URL,
            foundingDate: '2023',
            knowsAbout: [
                'Custom Software Development',
                'Generative AI',
                'Next.js',
                'Cloud Architecture',
                'Distributed Systems',
            ],
        },
    };

    const breadcrumbSchema = createBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
    ]);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(aboutSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }}
            />
            <AboutContent />
        </>
    );
}

