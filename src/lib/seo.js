export const SITE_URL = 'https://www.softdevin.com';

export const toJsonLd = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

export const absoluteUrl = (path = '') => {
    if (!path) {
        return SITE_URL;
    }
    if (path.startsWith('http://') || path.startsWith('https://')) {
        return path;
    }
    return `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
};

export const createBreadcrumbs = (items) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.path),
    })),
});
