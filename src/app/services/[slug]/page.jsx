import React from 'react';
import { notFound } from 'next/navigation';
import ServiceDetail from '../../../components/services/ServiceDetail';
import { services, getService } from '../../../data/services';
import { SITE_URL, toJsonLd, createBreadcrumbs } from '../../../lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
    return services.map((service) => ({
        slug: service.slug,
    }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const service = getService(slug);
    if (!service) {
        return {};
    }

    const { metaTitle, metaDescription: description } = service;
    const path = `/services/${service.slug}`;

    return {
        title: metaTitle,
        description,
        alternates: {
            canonical: path,
        },
        openGraph: {
            title: `${metaTitle} | SoftDevIn`,
            description,
            url: path,
            type: 'website',
            siteName: 'SoftDevIn',
            images: [
                {
                    url: '/opengraph-image.png',
                    width: 1200,
                    height: 630,
                    alt: `SoftDevIn ${service.name}`,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: `${metaTitle} | SoftDevIn`,
            description,
            images: ['/opengraph-image.png'],
        },
    };
}

export default async function Page({ params }) {
    const { slug } = await params;
    const service = getService(slug);
    if (!service) {
        notFound();
    }

    const url = `${SITE_URL}/services/${service.slug}`;

    const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${url}#service`,
        name: service.name,
        description: service.metaDescription,
        url,
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: ['US', 'GB', 'EU', 'AU', 'AE', 'SA', 'QA', 'OM', 'KW', 'PK'],
    };

    const breadcrumbSchema = createBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: service.name, path: `/services/${service.slug}` },
    ]);

    // Built from the same data as the visible questions, so the two always match.
    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    };

    return (
        <>
            {[serviceSchema, breadcrumbSchema, faqSchema].map((schema) => (
                <script
                    key={schema['@type']}
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: toJsonLd(schema) }}
                />
            ))}
            <ServiceDetail service={service} />
        </>
    );
}
