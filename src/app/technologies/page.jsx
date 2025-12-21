import React from 'react';
import TechnologiesContent from '../../components/TechnologiesContent';

export const metadata = {
    title: 'Technology Stack - React, Node.js, Python, AI',
    description: 'Our modern tech stack includes React, Next.js, Node.js, Python, and AI frameworks like TensorFlow. We choose the right tools for scalable software.',
    keywords: 'react, node.js, python, tensorflow, aws, docker, kubernetes, tech stack',
    alternates: {
        canonical: '/technologies',
    },
    openGraph: {
        title: 'Technology Stack - React, Node.js, Python, AI',
        description: 'Our modern tech stack includes React, Next.js, Node.js, Python, and AI frameworks like TensorFlow. We choose the right tools for scalable software.',
        url: '/technologies',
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
        title: 'Technology Stack - React, Node.js, Python, AI',
        description: 'Our modern tech stack includes React, Next.js, Node.js, Python, and AI frameworks like TensorFlow. We choose the right tools for scalable software.',
        images: ['/twitter-image.png'],
    },
};

export default function Page() {
    return <TechnologiesContent />;
}
