export const SITE_URL = 'https://softdevin.com';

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
