import { blogPosts } from '../data/blogPosts';
import { services } from '../data/services';
import { regions } from '../data/regions';
import { demos } from '../data/demos';
import { games } from '../data/games';
import { SITE_URL } from '../lib/seo';

export default function sitemap() {
    // lastModified is only set where there is a real date to report.
    const staticRoutes = [
        { url: `${SITE_URL}`, changeFrequency: 'weekly', priority: 1.0 },
        { url: `${SITE_URL}/about`, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${SITE_URL}/work`, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${SITE_URL}/technologies`, changeFrequency: 'monthly', priority: 0.7 },
        { url: `${SITE_URL}/careers`, changeFrequency: 'weekly', priority: 0.6 },
        { url: `${SITE_URL}/custom-order`, changeFrequency: 'monthly', priority: 0.9 },
        { url: `${SITE_URL}/blog`, changeFrequency: 'daily', priority: 0.8 },
        { url: `${SITE_URL}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
        { url: `${SITE_URL}/terms`, changeFrequency: 'yearly', priority: 0.3 },
    ];

    // The hub changes whenever one of its services does (ISO dates sort as text).
    const latestServiceUpdate = services.map((service) => service.updated).sort().at(-1);

    const serviceRoutes = [
        {
            url: `${SITE_URL}/services`,
            lastModified: new Date(latestServiceUpdate),
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        ...services.map((service) => ({
            url: `${SITE_URL}/services/${service.slug}`,
            lastModified: new Date(service.updated),
            changeFrequency: 'monthly',
            priority: 0.8,
        })),
    ];

    const latestRegionUpdate = regions.map((region) => region.updated).sort().at(-1);

    const regionRoutes = [
        {
            url: `${SITE_URL}/regions`,
            lastModified: new Date(latestRegionUpdate),
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        ...regions.map((region) => ({
            url: `${SITE_URL}/regions/${region.slug}`,
            lastModified: new Date(region.updated),
            changeFrequency: 'monthly',
            priority: 0.7,
        })),
    ];

    const demoRoutes = demos.map((demo) => ({
        url: `${SITE_URL}/demos/${demo.slug}`,
        lastModified: new Date(demo.updated),
        changeFrequency: 'monthly',
        priority: 0.6,
    }));

    const gameRoutes = [
        {
            url: `${SITE_URL}/games`,
            lastModified: new Date('2026-11-30'),
            changeFrequency: 'monthly',
            priority: 0.6,
        },
        ...games.map((game) => ({
            url: `${SITE_URL}/games/${game.slug}`,
            lastModified: new Date(game.updated),
            changeFrequency: 'monthly',
            priority: 0.6,
        })),
    ];

    const blogRoutes = blogPosts.map((post) => ({
        url: `${SITE_URL}/blog/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: 'monthly',
        priority: 0.7,
    }));

    return [...staticRoutes, ...serviceRoutes, ...regionRoutes, ...demoRoutes, ...gameRoutes, ...blogRoutes];
}
