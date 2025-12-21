import React from 'react';
import WorkContent from '../../components/WorkContent';

export const metadata = {
    title: 'Our Work - Case Studies & Portfolio',
    description: "Explore SoftDevIn's portfolio of enterprise-grade software, mobile apps, and AI solutions delivered for global clients.",
    keywords: 'software portfolio, case studies, app development projects, react projects',
    alternates: {
        canonical: '/work',
    },
    openGraph: {
        title: 'Our Work - Case Studies & Portfolio',
        description: "Explore SoftDevIn's portfolio of enterprise-grade software, mobile apps, and AI solutions delivered for global clients.",
        url: '/work',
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
        title: 'Our Work - Case Studies & Portfolio',
        description: "Explore SoftDevIn's portfolio of enterprise-grade software, mobile apps, and AI solutions delivered for global clients.",
        images: ['/twitter-image.png'],
    },
};

export default function Page() {
    return <WorkContent />;
}
