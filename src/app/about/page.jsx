import React from 'react';
import AboutContent from '../../components/AboutPageContent';
import { SITE_URL, toJsonLd, createBreadcrumbs } from '../../lib/seo';

export const metadata = {
    title: 'About Us - Software Engineering & AI Agency',
    description: "SoftDevIn is a software agency in Islamabad building web, mobile, cloud and AI software for startups and growing businesses. See how we work.",
    keywords: [
        'about softdevin',
        'software development company islamabad',
        'ai engineering team',
        'software agency for startups',
        'custom software builders',
        'startup software partner',
    ],
    alternates: {
        canonical: '/about',
    },
    openGraph: {
        title: 'About Us - Software Engineering & AI Agency | SoftDevIn',
        description: "SoftDevIn is a software agency in Islamabad building web, mobile, cloud and AI software for startups and growing businesses. See how we work.",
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
        description: "SoftDevIn is a software agency in Islamabad building web, mobile, cloud and AI software for startups and growing businesses. See how we work.",
        images: ['/twitter-image.png'],
    },
};

export default function Page() {
    const aboutSchema = {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About SoftDevIn',
        description:
            'SoftDevIn is a software agency building web, mobile, cloud and AI software.',
        url: `${SITE_URL}/about`,
        mainEntity: {
            '@type': 'Organization',
            '@id': `${SITE_URL}/#organization`,
            name: 'SoftDevIn',
            url: SITE_URL,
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

