import React from 'react';
import HomeContent from '../components/HomeContent';
import { servicesinfo } from '../export';
import { SITE_URL, toJsonLd } from '../lib/seo';

export const metadata = {
    title: 'Custom Software Development & AI Solutions Agency',
    description: 'SoftDevIn is a premier software engineering studio delivering scalable web applications, cross-platform mobile apps, cloud architectures, and production AI systems.',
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
        title: 'Custom Software Development & AI Solutions Agency | SoftDevIn',
        description: 'SoftDevIn is a premier software engineering studio delivering scalable web applications, cross-platform mobile apps, cloud architectures, and production AI systems.',
        url: '/',
        type: 'website',
        siteName: 'SoftDevIn',
        images: [
            {
                url: '/opengraph-image.png',
                width: 1200,
                height: 630,
                alt: 'SoftDevIn - Custom Software & AI Development Agency',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Custom Software Development & AI Solutions Agency | SoftDevIn',
        description: 'SoftDevIn is a premier software engineering studio delivering scalable web applications, cross-platform mobile apps, cloud architectures, and production AI systems.',
        images: ['/twitter-image.png'],
    },
};

export default function Page() {
    const websiteSchema = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'SoftDevIn',
        url: SITE_URL,
        description:
            'Technology-agnostic custom software development agency delivering web, mobile, and AI products.',
        publisher: {
            '@type': 'Organization',
            name: 'SoftDevIn',
            url: SITE_URL,
        },
    };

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
                dangerouslySetInnerHTML={{ __html: toJsonLd(websiteSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(servicesSchema) }}
            />
            <HomeContent />
        </>
    );
}

