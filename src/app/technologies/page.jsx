import React from 'react';
import TechnologiesContent from '../../components/TechnologiesContent';
import { SITE_URL, toJsonLd, createBreadcrumbs } from '../../lib/seo';

export const metadata = {
    title: 'Technology Stack - React, Next.js, Node.js, Python & AI',
    description: 'Explore SoftDevIn’s engineering stack: Next.js, React, Node.js, Python, TensorFlow, PyTorch, Docker, Kubernetes, and AWS/GCP cloud architectures.',
    keywords: [
        'react agency',
        'nextjs development company',
        'python ai engineering',
        'node.js enterprise backend',
        'tensorflow pytorch agency',
        'aws gcp cloud architects',
        'full stack development stack',
    ],
    alternates: {
        canonical: '/technologies',
    },
    openGraph: {
        title: 'Technology Stack - React, Next.js, Node.js, Python & AI | SoftDevIn',
        description: 'Explore SoftDevIn’s engineering stack: Next.js, React, Node.js, Python, TensorFlow, PyTorch, Docker, Kubernetes, and AWS/GCP cloud architectures.',
        url: '/technologies',
        type: 'website',
        siteName: 'SoftDevIn',
        images: [
            {
                url: '/opengraph-image.png',
                width: 1200,
                height: 630,
                alt: 'SoftDevIn Technology Stack',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Technology Stack - React, Next.js, Node.js, Python & AI | SoftDevIn',
        description: 'Explore SoftDevIn’s engineering stack: Next.js, React, Node.js, Python, TensorFlow, PyTorch, Docker, Kubernetes, and AWS/GCP cloud architectures.',
        images: ['/twitter-image.png'],
    },
};

export default function Page() {
    const techSchema = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'SoftDevIn Engineering Stack',
        description:
            'Overview of our core technology stack including frontend, backend, AI/ML, and cloud infrastructure.',
        url: `${SITE_URL}/technologies`,
        mainEntity: {
            '@type': 'ItemList',
            name: 'Core Technologies',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Next.js & React' },
                { '@type': 'ListItem', position: 2, name: 'Node.js & TypeScript' },
                { '@type': 'ListItem', position: 3, name: 'Python & AI/ML Frameworks' },
                { '@type': 'ListItem', position: 4, name: 'AWS, GCP & Cloud Native Infrastructure' },
                { '@type': 'ListItem', position: 5, name: 'Docker, Kubernetes & DevOps CI/CD' },
            ],
        },
    };

    const breadcrumbSchema = createBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Technologies', path: '/technologies' },
    ]);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(techSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }}
            />
            <TechnologiesContent />
        </>
    );
}

