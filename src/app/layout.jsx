import { Inter, Space_Grotesk } from 'next/font/google';
import '../index.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ClientProviders from '../components/ClientProviders';
import { Analytics } from '@vercel/analytics/next';
import { SITE_URL, toJsonLd } from '../lib/seo';
import { services } from '../data/services';

// Self-hosted by Next.js. CSS and Tailwind reach these fonts through the variables, never by family name.
const inter = Inter({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-space-grotesk',
});

export const metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: 'Custom Software & AI Development Company | SoftDevIn',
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
        title: 'Custom Software & AI Development Company | SoftDevIn',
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
                alt: 'SoftDevIn - Custom software, AI and mobile app development',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Custom Software & AI Development Company | SoftDevIn',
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
        icon: [
            { url: '/favicon.ico', sizes: '32x32' },
            { url: '/favicon.svg', type: 'image/svg+xml' },
        ],
        apple: '/apple-touch-icon.png',
    },
};

export default function RootLayout({ children }) {
    const organizationSchema = {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/#organization`,
        name: 'SoftDevIn',
        url: SITE_URL,
        foundingDate: '2023',
        logo: `${SITE_URL}/apple-touch-icon.png`,
        image: `${SITE_URL}/opengraph-image.png`,
        description:
            'Technology-agnostic custom software development agency delivering web, mobile, cloud, and enterprise AI solutions.',
        sameAs: ['https://www.linkedin.com/company/softdevin-limited'],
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
            itemListElement: services.map((service) => ({
                '@type': 'Offer',
                itemOffered: {
                    '@type': 'Service',
                    '@id': `${SITE_URL}/services/${service.slug}#service`,
                    name: service.name,
                    url: `${SITE_URL}/services/${service.slug}`,
                },
            })),
        },
    };

    return (
        <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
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
