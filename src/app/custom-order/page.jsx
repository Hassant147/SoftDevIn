import React from 'react';
import CustomOrderContent from '../../components/CustomOrderContent';

export const metadata = {
    title: 'Start a Project - Custom Software Development',
    description: 'Tell us about your project. We build custom web apps, mobile apps, and AI solutions tailored to your business needs.',
    keywords: 'hire developers, custom software quote, app development cost, software project brief',
    alternates: {
        canonical: '/custom-order',
    },
    openGraph: {
        title: 'Start a Project - Custom Software Development',
        description: 'Tell us about your project. We build custom web apps, mobile apps, and AI solutions tailored to your business needs.',
        url: '/custom-order',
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
        title: 'Start a Project - Custom Software Development',
        description: 'Tell us about your project. We build custom web apps, mobile apps, and AI solutions tailored to your business needs.',
        images: ['/twitter-image.png'],
    },
};

export default function Page() {
    return <CustomOrderContent />;
}
