import { SITE_URL } from '../lib/seo';

export default function manifest() {
    return {
        name: 'SoftDevIn - Custom Software & AI Development Agency',
        short_name: 'SoftDevIn',
        description:
            'Technology-agnostic custom software development agency delivering web, mobile, and AI solutions.',
        start_url: '/',
        display: 'standalone',
        background_color: '#0f172a',
        theme_color: '#0284c7',
        icons: [
            {
                src: '/favicon.svg',
                sizes: 'any',
                type: 'image/svg+xml',
            },
            {
                src: '/opengraph-image.png',
                sizes: '1200x630',
                type: 'image/png',
            },
        ],
    };
}
