import React from 'react';
import HomeContent from '../components/HomeContent';
import { servicesinfo } from '../export';
import { SITE_URL, toJsonLd } from '../lib/seo';

export const metadata = {
    title: 'Custom Software Development & AI Solutions Agency',
    description: 'Technology-agnostic custom software development agency delivering web, mobile, and AI products. SoftDevIn builds scalable solutions across any stack.',
    keywords: 'software development, react agency, ai solutions, mobile app development, enterprise software',
    alternates: {
        canonical: '/',
    },
    openGraph: {
        title: 'Custom Software Development & AI Solutions Agency',
        description: 'Technology-agnostic custom software development agency delivering web, mobile, and AI products. SoftDevIn builds scalable solutions across any stack.',
        url: '/',
        type: 'website',
        siteName: 'SoftDevIn',
        images: [
            {
                url: '/opengraph-image.png',
                width: 1200,
                height: 630,
                alt: 'SoftDevIn',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Custom Software Development & AI Solutions Agency',
        description: 'Technology-agnostic custom software development agency delivering web, mobile, and AI products. SoftDevIn builds scalable solutions across any stack.',
        images: ['/twitter-image.png'],
    },
};

export default function Page() {
    const servicesSchema = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'SoftDevIn Services',
        url: SITE_URL,
        itemListElement: servicesinfo.map((service, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
                '@type': 'Service',
                name: service.title,
                description: service.about,
                provider: {
                    '@type': 'Organization',
                    name: 'SoftDevIn',
                    url: SITE_URL,
                },
            },
        })),
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(servicesSchema) }}
            />
            <HomeContent />
        </>
    );
}
