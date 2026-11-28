import React from 'react';
import CareersContent from '../../components/CareersContent';
import { SITE_URL, toJsonLd, createBreadcrumbs } from '../../lib/seo';

export const metadata = {
    title: 'Careers',
    description: 'Careers at SoftDevIn, a software agency in Islamabad. There are no open roles right now, and you can still send us your portfolio or résumé.',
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
        title: 'Careers | SoftDevIn',
        description: 'Careers at SoftDevIn, a software agency in Islamabad. There are no open roles right now, and you can still send us your portfolio or résumé.',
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
        title: 'Careers | SoftDevIn',
        description: 'Careers at SoftDevIn, a software agency in Islamabad. There are no open roles right now, and you can still send us your portfolio or résumé.',
        images: ['/twitter-image.png'],
    },
};

export default function Page() {
    const careersSchema = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'SoftDevIn Careers',
        description:
            'Careers at SoftDevIn, a software agency in Islamabad. There are no open roles right now.',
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

