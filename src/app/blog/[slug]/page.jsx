import React from 'react';
import { notFound } from 'next/navigation';
import BlogPostContent from '../../../components/BlogPostContent';
import { blogPosts, getAuthorSchema, ORGANIZATION_ID } from '../../../data/blogPosts';
import { SITE_URL, toJsonLd, createBreadcrumbs, absoluteUrl } from '../../../lib/seo';

export const dynamicParams = false;
export const dynamic = 'force-static';

export async function generateStaticParams() {
    return blogPosts.map((post) => ({
        slug: post.slug,
    }));
}

const resolveSlug = (params) => {
    const rawSlug = params?.slug;
    if (!rawSlug) {
        return null;
    }
    return Array.isArray(rawSlug) ? rawSlug.join('/') : rawSlug;
};

export async function generateMetadata({ params }) {
    const resolvedParams = await params;
    const slug = resolveSlug(resolvedParams);
    const normalizedSlug = slug ? decodeURIComponent(String(slug)).trim() : slug;
    const post = blogPosts.find((item) => item.slug === normalizedSlug);

    if (!post) {
        return {
            title: 'Post Not Found',
            description: 'The article you are looking for may have been moved or unpublished.',
            robots: {
                index: false,
                follow: false,
            },
        };
    }

    const url = `${SITE_URL}/blog/${post.slug}`;
    const imageUrl = post.ogImage || '/opengraph-image.png';

    return {
        title: post.seoTitle || post.title,
        description: post.seoDescription || post.excerpt,
        keywords: post.tags.join(', '),
        alternates: {
            canonical: url,
        },
        openGraph: {
            title: post.title,
            description: post.seoDescription || post.excerpt,
            type: 'article',
            url,
            siteName: 'SoftDevIn',
            images: [
                {
                    url: imageUrl,
                    width: 1200,
                    height: 630,
                    alt: post.title,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: post.title,
            description: post.seoDescription || post.excerpt,
            images: [imageUrl],
        },
    };
}

export default async function Page({ params }) {
    const resolvedParams = await params;
    const slug = resolveSlug(resolvedParams);
    const normalizedSlug = slug ? decodeURIComponent(String(slug)).trim() : slug;
    const post = blogPosts.find((item) => item.slug === normalizedSlug);

    if (!post) {
        notFound();
    }

    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        datePublished: post.date,
        dateModified: post.date,
        inLanguage: 'en-US',
        image: absoluteUrl(post.ogImage || '/opengraph-image.png'),
        author: getAuthorSchema(post.author),
        description: post.seoDescription || post.excerpt,
        url: `${SITE_URL}/blog/${post.slug}`,
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${SITE_URL}/blog/${post.slug}`,
        },
        publisher: {
            '@type': 'Organization',
            '@id': ORGANIZATION_ID,
            name: 'SoftDevIn',
            logo: {
                '@type': 'ImageObject',
                url: `${SITE_URL}/apple-touch-icon.png`,
            },
        },
    };

    const breadcrumbSchema = createBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
        { name: post.title, path: `/blog/${post.slug}` },
    ]);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(articleSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }}
            />
            <BlogPostContent post={post} />
        </>
    );
}

