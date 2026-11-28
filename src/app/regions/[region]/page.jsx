import React from 'react';
import { notFound } from 'next/navigation';
import RegionDetail from '../../../components/regions/RegionDetail';
import { regions, getRegion } from '../../../data/regions';
import { SITE_URL, toJsonLd, createBreadcrumbs } from '../../../lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
    return regions.map((region) => ({ region: region.slug }));
}

export async function generateMetadata({ params }) {
    const { region: slug } = await params;
    const region = getRegion(slug);
    if (!region) {
        return {};
    }

    const { metaTitle, metaDescription: description } = region;
    const path = `/regions/${region.slug}`;
    const images = [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: `SoftDevIn: ${region.heading}` }];

    return {
        title: metaTitle,
        description,
        alternates: { canonical: path },
        openGraph: { title: `${metaTitle} | SoftDevIn`, description, url: path, type: 'website', siteName: 'SoftDevIn', images },
        twitter: { card: 'summary_large_image', title: `${metaTitle} | SoftDevIn`, description, images: ['/opengraph-image.png'] },
    };
}

export default async function Page({ params }) {
    const { region: slug } = await params;
    const region = getRegion(slug);
    if (!region) {
        notFound();
    }

    const breadcrumbSchema = createBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Regions', path: '/regions' },
        { name: region.shortName, path: `/regions/${region.slug}` },
    ]);

    // Built from the same data as the visible questions, so the two always match.
    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/regions/${region.slug}#faq`,
        mainEntity: region.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
    };

    return (
        <>
            {[breadcrumbSchema, faqSchema].map((schema) => (
                <script key={schema['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(schema) }} />
            ))}
            <RegionDetail region={region} />
        </>
    );
}
