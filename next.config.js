/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    images: {
        unoptimized: true, // For consistent behavior with previous img tags initially
    },
    trailingSlash: false,
    async redirects() {
        return [
            {
                source: '/:path*',
                has: [{ type: 'host', value: 'www.softdevin.com' }],
                destination: 'https://softdevin.com/:path*',
                permanent: true,
            },
            {
                source: '/:path+/',
                destination: '/:path*',
                permanent: true,
            },
        ];
    },
    // Ensure we can import from outside app directory if needed
    experimental: {
        // any experimental features if needed
    },
}

export default nextConfig
