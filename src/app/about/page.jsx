import React from 'react';
import AboutContent from '../../components/AboutPageContent';

export const metadata = {
    title: 'About Us - Software Development Agency',
    description: "Learn about SoftDevIn's mission to deliver enterprise-grade software with a relentless focus on quality, speed, and transparency.",
    keywords: 'about softdevin, software agency mission, tech team pakistan, software development company',
    alternates: {
        canonical: '/about',
    },
    openGraph: {
        title: 'About Us - Software Development Agency',
        description: "Learn about SoftDevIn's mission to deliver enterprise-grade software with a relentless focus on quality, speed, and transparency.",
        url: '/about',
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
        title: 'About Us - Software Development Agency',
        description: "Learn about SoftDevIn's mission to deliver enterprise-grade software with a relentless focus on quality, speed, and transparency.",
        images: ['/twitter-image.png'],
    },
};

export default function Page() {
    return <AboutContent />;
}
