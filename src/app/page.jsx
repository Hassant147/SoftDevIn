import React from 'react';
import HomeContent from '../components/HomeContent';
import { SITE_URL, toJsonLd } from '../lib/seo';

const title = 'Custom Software & AI Development Company | SoftDevIn';
const description =
    'SoftDevIn is a software agency in Islamabad building web and mobile apps, cloud infrastructure and AI systems for startups and businesses worldwide.';

export const metadata = {
    title: { absolute: title },
    description,
    keywords: [
        'custom software development',
        'react agency',
        'nextjs development services',
        'ai solutions company',
        'mobile app development',
        'enterprise cloud architecture',
        'hire software engineers',
        'software development islamabad',
    ],
    alternates: {
        canonical: '/',
    },
    openGraph: {
        title,
        description,
        url: '/',
        type: 'website',
        siteName: 'SoftDevIn',
        images: [
            {
                url: '/opengraph-image.png',
                width: 1200,
                height: 630,
                alt: 'SoftDevIn - Custom software, AI and mobile app development',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: ['/twitter-image.png'],
    },
};

export default function Page() {
    const websiteSchema = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'SoftDevIn',
        url: SITE_URL,
        description:
            'Technology-agnostic custom software development agency delivering web, mobile, and AI products.',
        // The organisation node itself is declared in layout.jsx.
        publisher: { '@id': `${SITE_URL}/#organization` },
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(websiteSchema) }}
            />
            <HomeContent />
        </>
    );
}
