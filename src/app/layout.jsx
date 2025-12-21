import '../index.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ClientProviders from '../components/ClientProviders';
import { SITE_URL, toJsonLd } from '../lib/seo';

export const metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: 'SoftDevIn - Custom Software Development & AI Solutions',
        template: '%s | SoftDevIn',
    },
    description: 'SoftDevIn is a premier software development agency specializing in React, AI solutions, mobile apps, and enterprise software.',
    alternates: {
        canonical: SITE_URL,
    },
    openGraph: {
        title: 'SoftDevIn - Custom Software Development & AI Solutions',
        description: 'SoftDevIn is a premier software development agency specializing in React, AI solutions, mobile apps, and enterprise software.',
        siteName: 'SoftDevIn',
        url: SITE_URL,
        type: 'website',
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
        title: 'SoftDevIn - Custom Software Development & AI Solutions',
        description: 'SoftDevIn is a premier software development agency specializing in React, AI solutions, mobile apps, and enterprise software.',
        images: ['/twitter-image.png'],
    },
    robots: {
        index: true,
        follow: true,
    },
    icons: {
        icon: '/favicon.svg', // Assuming favicon exists in public
    },
};

export default function RootLayout({ children }) {
    const organizationSchema = {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: 'SoftDevIn',
        url: SITE_URL,
        logo: `${SITE_URL}/web-logo1.svg`,
        description:
            'SoftDevIn is a premier software development agency specializing in React, AI solutions, mobile apps, and enterprise software.',
        sameAs: ['https://www.linkedin.com/company/softdevin', 'https://twitter.com/softdevin'],
        address: {
            '@type': 'PostalAddress',
            streetAddress: 'Gulberg Greens',
            addressLocality: 'Islamabad',
            addressCountry: 'PK',
        },
        priceRange: '$$$',
        telephone: '+92-336-5690614',
        email: 'support@softdevin.com',
    };

    return (
        <html lang="en">
            <body suppressHydrationWarning={true}>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: toJsonLd(organizationSchema) }}
                />
                <Header />
                <main id="main-content">
                    {children}
                </main>
                <Footer />
                <ClientProviders />
            </body>
        </html>
    );
}
