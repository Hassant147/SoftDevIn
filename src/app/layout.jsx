import '../index.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ClientProviders from '../components/ClientProviders';
import { Analytics } from '@vercel/analytics/next';
import { SITE_URL, toJsonLd } from '../lib/seo';

export const metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: 'SoftDevIn - Custom Software Development & AI Solutions Agency',
        template: '%s | SoftDevIn',
    },
    description: 'Technology-agnostic custom software development agency delivering high-performance web, mobile, cloud architectures, and production-grade AI solutions.',
    keywords: [
        'custom software development',
        'AI solutions agency',
        'enterprise software engineering',
        'react nextjs agency',
        'mobile app development',
        'cloud migration AWS GCP',
        'dedicated developers hire',
        'generative AI development',
        'software company islamabad',
        'software agency pakistan',
    ],
    authors: [{ name: 'SoftDevIn Team', url: SITE_URL }],
    creator: 'SoftDevIn',
    publisher: 'SoftDevIn',
    category: 'technology',
    alternates: {
        canonical: SITE_URL,
    },
    verification: {
        google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
        other: {
            'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || undefined,
        },
    },
    openGraph: {
        title: 'SoftDevIn - Custom Software Development & AI Solutions Agency',
        description: 'Technology-agnostic custom software development agency delivering high-performance web, mobile, cloud architectures, and production-grade AI solutions.',
        siteName: 'SoftDevIn',
        url: SITE_URL,
        type: 'website',
        locale: 'en_US',
        images: [
            {
                url: '/opengraph-image.png',
                width: 1200,
                height: 630,
                alt: 'SoftDevIn - Custom Software & AI Development Agency',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'SoftDevIn - Custom Software Development & AI Solutions Agency',
        description: 'Technology-agnostic custom software development agency delivering high-performance web, mobile, cloud architectures, and production-grade AI solutions.',
        images: ['/twitter-image.png'],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    icons: {
        icon: '/favicon.svg',
    },
};

export default function RootLayout({ children }) {
    const organizationSchema = {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: 'SoftDevIn',
        url: SITE_URL,
        logo: `${SITE_URL}/web-logo1.svg`,
        image: `${SITE_URL}/opengraph-image.png`,
        description:
            'Technology-agnostic custom software development agency delivering web, mobile, cloud, and enterprise AI solutions.',
        sameAs: [
            'https://www.linkedin.com/company/softdevin',
            'https://twitter.com/softdevin',
            'https://github.com/softdevin',
        ],
        address: {
            '@type': 'PostalAddress',
            streetAddress: 'Gulberg Greens',
            addressLocality: 'Islamabad',
            addressRegion: 'Federal Capital',
            postalCode: '44000',
            addressCountry: 'PK',
        },
        geo: {
            '@type': 'GeoCoordinates',
            latitude: 33.6068,
            longitude: 73.1257,
        },
        contactPoint: [
            {
                '@type': 'ContactPoint',
                telephone: '+92-336-5690614',
                contactType: 'customer service',
                email: 'support@softdevin.com',
                areaServed: ['US', 'GB', 'PK', 'CA', 'AU', 'AE', 'EU'],
                availableLanguage: ['en', 'ur'],
            },
        ],
        priceRange: '$$$',
        telephone: '+92-336-5690614',
        email: 'support@softdevin.com',
        openingHoursSpecification: [
            {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                opens: '09:00',
                closes: '18:00',
            },
        ],
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Software Engineering Services',
            itemListElement: [
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Service',
                        name: 'Custom Software Development',
                        description: 'End-to-end full-stack web and mobile application engineering.',
                    },
                },
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Service',
                        name: 'AI & Machine Learning Solutions',
                        description: 'Custom LLM integrations, predictive analytics, and automated AI pipelines.',
                    },
                },
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Service',
                        name: 'Cloud Infrastructure & DevOps',
                        description: 'AWS, Azure, GCP infrastructure with Kubernetes, Docker, and CI/CD automation.',
                    },
                },
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Service',
                        name: 'Dedicated Engineering Teams',
                        description: 'Pre-vetted senior software engineers to scale client product velocity.',
                    },
                },
            ],
        },
        aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.9',
            reviewCount: '28',
            bestRating: '5',
            worstRating: '1',
        },
    };

    return (
        <html lang="en">
            <body suppressHydrationWarning={true}>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: toJsonLd(organizationSchema) }}
                />
                <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-slate-900 focus:shadow-lg">
                    Skip to content
                </a>
                <ClientProviders>
                    <Header />
                    <main id="main-content">
                        {children}
                    </main>
                    <Footer />
                </ClientProviders>
                <Analytics />
            </body>
        </html>
    );
}
