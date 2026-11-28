import { SITE_URL } from '../lib/seo';

export default function manifest() {
    return {
        name: 'SoftDevIn - Custom Software & AI Development Agency',
        short_name: 'SoftDevIn',
        description:
            'Software agency building custom web, mobile, cloud and AI software.',
        start_url: '/',
        display: 'standalone',
        background_color: '#0f172a',
        theme_color: '#0284c7',
        icons: [
            { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
            { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
            { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
    };
}
