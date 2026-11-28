import { execSync, spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
import { blogPosts } from '../src/data/blogPosts.js';
import { services } from '../src/data/services.js';

const PORT = process.env.SEO_CHECK_PORT || 3010;
const BASE_URL = `http://localhost:${PORT}`;
const SITE_URL = 'https://www.softdevin.com';

const routes = [
    '/',
    '/about',
    '/work',
    '/technologies',
    '/careers',
    '/custom-order',
    '/blog',
    '/services',
];

const servicePaths = services.map((service) => `/services/${service.slug}`);
const sampleServicePath = servicePaths[0];
if (sampleServicePath) {
    routes.push(sampleServicePath);
}

const blogSlug = blogPosts[0]?.slug;
if (blogSlug) {
    routes.push(`/blog/${blogSlug}`);
}

const checks = [
    { label: 'title', regex: /<title>.*?<\/title>/i },
    { label: 'meta description', regex: /<meta[^>]+name=\"description\"/i },
    { label: 'canonical', regex: /<link[^>]+rel=\"canonical\"/i },
    { label: 'og:title', regex: /<meta[^>]+property=\"og:title\"/i },
    { label: 'og:description', regex: /<meta[^>]+property=\"og:description\"/i },
    { label: 'twitter:card', regex: /<meta[^>]+name=\"twitter:card\"/i },
];

const jsonLdRoutes = new Set(
    ['/', blogSlug ? `/blog/${blogSlug}` : null, '/services', sampleServicePath].filter(Boolean),
);

const curl = (route) =>
    execSync(`curl -sL ${BASE_URL}${route}`, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });

const waitForServer = async () => {
    const deadline = Date.now() + 30000;
    while (Date.now() < deadline) {
        try {
            const html = curl('/');
            if (html && html.includes('<html')) {
                return;
            }
        } catch (error) {
            // Keep waiting while server boots.
        }
        await sleep(500);
    }
    throw new Error('Server did not become ready in time.');
};

const runChecks = () => {
    for (const route of routes) {
        const html = curl(route);
        for (const check of checks) {
            if (!check.regex.test(html)) {
                throw new Error(`Missing ${check.label} on ${route}`);
            }
        }
        if (jsonLdRoutes.has(route) && !/application\/ld\+json/i.test(html)) {
            throw new Error(`Missing JSON-LD on ${route}`);
        }
        // A self-referencing canonical also shows the route rendered rather than the 404 page.
        if (route.startsWith('/services') && !html.includes(`href="${SITE_URL}${route}"`)) {
            throw new Error(`Wrong canonical on ${route}`);
        }
        if (html.includes('aggregateRating')) {
            throw new Error(`Found aggregateRating on ${route}`);
        }
        if (route === '/' && !html.includes('Send a quick brief')) {
            throw new Error('Homepage HTML is missing "Send a quick brief"');
        }
        if (route === '/about' && html.includes('>0+<')) {
            throw new Error('/about HTML contains a "0+" counter');
        }
    }
};

const checkSitemap = () => {
    const xml = curl('/sitemap.xml');
    for (const path of ['/services', ...servicePaths]) {
        if (!xml.includes(`<loc>${SITE_URL}${path}</loc>`)) {
            throw new Error(`Sitemap is missing ${path}`);
        }
    }
};

const run = async () => {
    execSync('npm run build', { stdio: 'inherit' });

    const server = spawn('npm', ['run', 'start', '--', '-p', String(PORT)], {
        stdio: 'inherit',
    });

    try {
        await waitForServer();
        runChecks();
        checkSitemap();
        console.log('seo:check passed.');
    } finally {
        server.kill('SIGTERM');
    }
};

run().catch((error) => {
    console.error(`seo:check failed: ${error.message}`);
    process.exit(1);
});
