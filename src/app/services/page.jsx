import React from 'react';
import Link from 'next/link';
import SectionLabel from '../../components/SectionLabel';
import ServiceTitle from '../../components/services/ServiceTitle';
import ServiceLinkCard from '../../components/services/ServiceLinkCard';
import EngagementSteps from '../../components/services/EngagementSteps';
import ServiceCta from '../../components/services/ServiceCta';
import { services } from '../../data/services';
import { engagementModels } from '../../export';
import { SITE_URL, toJsonLd, createBreadcrumbs } from '../../lib/seo';

const title = 'Software Development Services';
const description =
    'SoftDevIn services: custom software, AI, mobile apps, cloud, e-commerce, dedicated teams, app rescue and spreadsheet or Access replacement.';

export const metadata = {
    title,
    description,
    alternates: {
        canonical: '/services',
    },
    openGraph: {
        title: `${title} | SoftDevIn`,
        description,
        url: '/services',
        type: 'website',
        siteName: 'SoftDevIn',
        images: [
            {
                url: '/opengraph-image.png',
                width: 1200,
                height: 630,
                alt: 'SoftDevIn Software Development Services',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: `${title} | SoftDevIn`,
        description,
        images: ['/opengraph-image.png'],
    },
};

const headingClass = 'text-2xl md:text-3xl font-heading font-bold text-slate-900 mb-6 text-center';

export default function Page() {
    const listSchema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: `${SITE_URL}/services`,
        mainEntity: {
            '@type': 'ItemList',
            itemListElement: services.map((service, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: service.name,
                url: `${SITE_URL}/services/${service.slug}`,
            })),
        },
    };

    const breadcrumbSchema = createBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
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
            <div className="page-wrapper">
                <header className="page-hero bg-white border-b border-slate-200">
                    <div className="content-container page-hero__content">
                        <SectionLabel>Services</SectionLabel>
                        <ServiceTitle normalText="Software development" highlightText="services" Tag="h1" />
                        <p className="page-hero__description">
                            SoftDevIn is a software agency based in Gulberg Greens, Islamabad, taking on remote projects from other countries. Pick the service closest to your need to see what it covers, what to prepare and how the work runs.
                        </p>
                    </div>
                </header>

                <section className="py-12 md:py-16" aria-labelledby="services-heading">
                    <div className="content-container">
                        <h2 id="services-heading" className={headingClass}>What we do</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {services.map((service) => (
                                <ServiceLinkCard key={service.slug} service={service} />
                            ))}
                        </div>
                        <p className="mt-8 mb-0 max-w-3xl mx-auto text-center text-slate-600">
                            Not sure which applies? Many projects touch more than one. Describe the problem in your own words and we can work out the scope from there.{' '}
                            <Link href="/games" className="font-semibold text-primary-700 underline underline-offset-4">Or try a short game</Link>.
                        </p>
                    </div>
                </section>

                <section className="py-12 md:py-16 bg-white" aria-labelledby="models-heading">
                    <div className="content-container">
                        <h2 id="models-heading" className={headingClass}>Ways to work with us</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {engagementModels.map((model) => (
                                <div key={model.type} className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8">
                                    <h3 className="text-xl font-semibold text-slate-900 mb-3">{model.type}</h3>
                                    <p className="mb-0 text-slate-600 leading-relaxed">{model.about}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-12 md:py-16" aria-labelledby="process-heading">
                    <div className="content-container max-w-4xl">
                        <h2 id="process-heading" className={headingClass}>How an engagement runs</h2>
                        <EngagementSteps />
                    </div>
                </section>

                <ServiceCta heading="Tell us about your project" />
            </div>
        </>
    );
}
