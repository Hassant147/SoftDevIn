import React from 'react';
import BlogContent from '../../components/BlogContent';
import { blogPosts } from '../../data/blogPosts';
import { SITE_URL, toJsonLd, createBreadcrumbs } from '../../lib/seo';

export const metadata = {
    title: 'Blog - Engineering, AI & Product Insights',
    description: 'Engineering, AI, and product delivery insights from the SoftDevIn team—practical write‑ups on architecture, automation, and shipping reliable software.',
    keywords: 'software engineering blog, ai insights, product development, tech blog',
    alternates: {
        canonical: '/blog',
    },
    openGraph: {
        title: 'Blog - Engineering, AI & Product Insights',
        description: 'Engineering, AI, and product delivery insights from the SoftDevIn team—practical write‑ups on architecture, automation, and shipping reliable software.',
        url: '/blog',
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
        title: 'Blog - Engineering, AI & Product Insights',
        description: 'Engineering, AI, and product delivery insights from the SoftDevIn team—practical write‑ups on architecture, automation, and shipping reliable software.',
        images: ['/twitter-image.png'],
    },
};

export default function Page() {
    const listSchema = {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'SoftDevIn Insights',
        description:
            'Engineering, AI, and product delivery insights from the SoftDevIn team.',
        url: `${SITE_URL}/blog`,
        blogPost: blogPosts.map((post) => ({
            '@type': 'BlogPosting',
            headline: post.title,
            datePublished: post.date,
            author: {
                '@type': 'Person',
                name: post.author,
            },
            description: post.seoDescription || post.excerpt,
            url: `${SITE_URL}/blog/${post.slug}`,
        })),
    };

    const breadcrumbSchema = createBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
    ]);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(listSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }}
            />
            <BlogContent />
        </>
    );
}

