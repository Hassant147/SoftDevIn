import React from 'react';
import CareersContent from '../../components/CareersContent';

export const metadata = {
    title: 'Careers - Join SoftDevIn',
    description: 'Join our global team of engineers and designers building the future of software.',
    keywords: 'software engineering jobs, remote jobs, developer careers, softdevin careers',
    alternates: {
        canonical: '/careers',
    },
    openGraph: {
        title: 'Careers - Join SoftDevIn',
        description: 'Join our global team of engineers and designers building the future of software.',
        url: '/careers',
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
        title: 'Careers - Join SoftDevIn',
        description: 'Join our global team of engineers and designers building the future of software.',
        images: ['/twitter-image.png'],
    },
};

export default function Page() {
    return <CareersContent />;
}
