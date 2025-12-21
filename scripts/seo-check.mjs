import { execSync, spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
import { blogPosts } from '../src/data/blogPosts.js';

const PORT = process.env.SEO_CHECK_PORT || 3010;
const BASE_URL = `http://localhost:${PORT}`;

const routes = [
    '/',
    '/about',
    '/work',
    '/technologies',
    '/careers',
    '/custom-order',
    '/blog',
];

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

const jsonLdRoutes = new Set(['/', blogSlug ? `/blog/${blogSlug}` : null].filter(Boolean));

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
        console.log('seo:check passed.');
    } finally {
        server.kill('SIGTERM');
    }
};

run().catch((error) => {
    console.error(`seo:check failed: ${error.message}`);
    process.exit(1);
});
