import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SectionLabel from '../../../components/SectionLabel';
import ServiceTitle from '../../../components/services/ServiceTitle';
import ServiceCta from '../../../components/services/ServiceCta';
import BookingDemo from '../../../components/demos/BookingDemo';
import AssistantDemo from '../../../components/demos/AssistantDemo';
import FleetDemo from '../../../components/demos/FleetDemo';
import { demos, getDemo } from '../../../data/demos';
import { toJsonLd, createBreadcrumbs } from '../../../lib/seo';
import { slugify } from '../../../lib/slug';

const COMPONENTS = {
    'booking-app': BookingDemo,
    'document-assistant': AssistantDemo,
    'fleet-tracking': FleetDemo,
};

export const dynamicParams = false;

export function generateStaticParams() {
    return demos.map((demo) => ({ demo: demo.slug }));
}

export async function generateMetadata({ params }) {
    const { demo: slug } = await params;
    const demo = getDemo(slug);
    if (!demo) {
        return {};
    }

    const { metaTitle, metaDescription: description } = demo;
    const path = `/demos/${demo.slug}`;
    const images = [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: `SoftDevIn ${demo.title}` }];

    return {
        title: metaTitle,
        description,
        alternates: { canonical: path },
        openGraph: { title: `${metaTitle} | SoftDevIn`, description, url: path, type: 'website', siteName: 'SoftDevIn', images },
        twitter: { card: 'summary_large_image', title: `${metaTitle} | SoftDevIn`, description, images: ['/opengraph-image.png'] },
    };
}

const List = ({ items }) => (
    <ul className="list-disc space-y-2 pl-5 text-slate-700">
        {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
);

export default async function Page({ params }) {
    const { demo: slug } = await params;
    const demo = getDemo(slug);
    if (!demo) {
        notFound();
    }
    const Demo = COMPONENTS[demo.slug];

    const breadcrumbSchema = createBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Example projects', path: '/work' },
        { name: demo.title, path: `/demos/${demo.slug}` },
    ]);

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }} />
            <div className="page-wrapper">
                <header className="page-hero bg-white border-b border-slate-200">
                    <div className="content-container page-hero__content">
                        <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
                            <ol className="flex flex-wrap items-center justify-center gap-2">
                                <li><Link href="/" className="hover:text-primary-700">Home</Link></li>
                                <li aria-hidden="true">/</li>
                                <li><Link href="/work" className="hover:text-primary-700">Examples</Link></li>
                                <li aria-hidden="true">/</li>
                                <li aria-current="page" className="text-slate-700">{demo.title}</li>
                            </ol>
                        </nav>
                        <SectionLabel>{demo.level} level sample</SectionLabel>
                        <ServiceTitle normalText={demo.title} Tag="h1" />
                        <p className="page-hero__description">{demo.summary}</p>
                        <p className="mx-auto max-w-xl rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-900">
                            Sample demo with made-up data, not a client project. It runs in your browser, and nothing you type is saved or sent.
                        </p>
                    </div>
                </header>

                <section className="py-10 md:py-14" aria-labelledby="demo-heading">
                    <div className="content-container max-w-5xl">
                        <h2 id="demo-heading" className="sr-only">Try the demo</h2>
                        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-200/70 sm:p-8">
                            <noscript><p>This demo needs JavaScript.</p></noscript>
                            <Demo />
                        </div>
                    </div>
                </section>

                <section className="py-12 bg-white" aria-labelledby="shows-heading">
                    <div className="content-container max-w-5xl grid gap-8 md:grid-cols-2">
                        <div>
                            <h2 id="shows-heading" className="mb-4 text-2xl font-heading font-bold text-slate-900">What this sample shows</h2>
                            <List items={demo.shows} />
                        </div>
                        <div>
                            <h2 className="mb-4 text-2xl font-heading font-bold text-slate-900">What a real build would add</h2>
                            <List items={demo.adds} />
                        </div>
                    </div>
                    <div className="content-container mt-8 flex max-w-5xl flex-wrap gap-x-8 gap-y-2">
                        <Link href={`/work#${slugify(demo.projectTitle)}`} className="inline-flex min-h-[44px] items-center font-semibold text-primary-700 underline underline-offset-4">
                            Read the project outline
                        </Link>
                        <Link href={`/services/${demo.service.slug}`} className="inline-flex min-h-[44px] items-center font-semibold text-primary-700 underline underline-offset-4">
                            {demo.service.label}
                        </Link>
                    </div>
                </section>

                <ServiceCta heading="Want something like this for your business?" />
            </div>
        </>
    );
}
