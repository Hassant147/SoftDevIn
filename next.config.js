/** @type {import('next').NextConfig} */
const contentSecurityPolicy = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com",
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self' data:",
    "img-src 'self' data: https:",
    "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com",
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'self'",
].join('; ');

const nextConfig = {
    reactStrictMode: true,
    images: {
        unoptimized: true, // For consistent behavior with previous img tags initially
    },
    trailingSlash: false,
    async redirects() {
        return [
            // Games removed in favour of Mission: Launch. Keep old links working.
            ...['blueprint-builder', 'spreadsheet-escape', 'launch-day'].map((slug) => ({
                source: `/games/${slug}`,
                destination: '/games/mission-launch',
                permanent: true,
            })),
            {
                source: '/:path+/',
                destination: '/:path*',
                permanent: true,
            },
        ];
    },
    async headers() {
        return [
            {
                source: '/(.*)',
                headers: [
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
                    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
                    { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
                    // Report-only so nothing breaks while the policy is tuned. Switch to Content-Security-Policy once clean.
                    { key: 'Content-Security-Policy-Report-Only', value: contentSecurityPolicy },
                ],
            },
        ];
    },
    // Ensure we can import from outside app directory if needed
    experimental: {
        // any experimental features if needed
    },
}

export default nextConfig
