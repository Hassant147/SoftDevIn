import React from 'react';
import { SITE_URL, toJsonLd, createBreadcrumbs } from '../../lib/seo';

export const metadata = {
    title: 'Privacy Policy',
    description: 'How SoftDevIn collects, uses, stores and protects personal data from this website and its enquiry forms, and the rights you have over that data.',
    alternates: {
        canonical: '/privacy',
    },
    openGraph: {
        title: 'Privacy Policy | SoftDevIn',
        description: 'How SoftDevIn collects, uses, stores and protects personal data submitted through this website.',
        url: '/privacy',
        type: 'website',
        siteName: 'SoftDevIn',
        images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: 'SoftDevIn' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Privacy Policy | SoftDevIn',
        description: 'How SoftDevIn collects, uses, stores and protects personal data submitted through this website.',
        images: ['/twitter-image.png'],
    },
};

const LAST_UPDATED = 'November 2026';

export default function Page() {
    const breadcrumbSchema = createBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Privacy Policy', path: '/privacy' },
    ]);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }}
            />
            <div className="page-wrapper">
                {/* TODO legal review: this privacy notice is a template and must be reviewed by qualified counsel before publication. */}
                <section className="content-container pt-[calc(var(--header-h)+5.5rem)] md:pt-[calc(var(--header-h)+6.75rem)] pb-24">
                    <div className="max-w-3xl mx-auto space-y-8 text-neutral-700 leading-relaxed">
                        <header className="space-y-3">
                            <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Privacy Policy</h1>
                            <p className="text-sm text-slate-500">Last updated: {LAST_UPDATED}</p>
                        </header>

                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-slate-900">1. Who we are</h2>
                            <p>
                                This notice explains how SoftDevIn
                                (&quot;SoftDevIn&quot;, &quot;we&quot;, &quot;us&quot;), handles personal data when you visit this website
                                ({SITE_URL.replace('https://', '')}) or contact us through it. SoftDevIn is the controller of the
                                personal data described here. Our office is in Gulberg Greens, Islamabad, Pakistan.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-slate-900">2. What we collect</h2>
                            <p>When you submit an enquiry or project brief through our contact forms, we may collect:</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>your name;</li>
                                <li>your email address;</li>
                                <li>your phone number;</li>
                                <li>your company name (where you provide it); and</li>
                                <li>the project details you choose to share, such as requirements, timelines and budget ranges.</li>
                            </ul>
                            <p>
                                If you send us a CV or portfolio, we use it only to consider you for roles with us, and you can ask us to
                                delete it at any time.
                            </p>
                            <p>When you browse the site we also collect the usage data described in section 7.</p>
                            <p>
                                We do not ask you for sensitive personal data. Please do not include such data in project details.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-slate-900">3. Why we use your data and our legal bases</h2>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>
                                    To respond to your enquiry and prepare a proposal or quote. This is necessary to take steps at your
                                    request before entering a contract (UK GDPR Article 6(1)(b)).
                                </li>
                                <li>
                                    To maintain our business relationship and keep a record of enquiries. This relies on our legitimate
                                    interests (Article 6(1)(f)). You can object to this processing at any time, as described in section 6.
                                </li>
                                <li>
                                    Where you ask us to contact you about something beyond your enquiry, we rely on your consent
                                    (Article 6(1)(a)), which you may withdraw at any time.
                                </li>
                            </ul>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-slate-900">4. Who processes your data</h2>
                            <p>
                                We use the following third-party service providers to operate this website and deliver enquiry emails:
                            </p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>
                                    <strong>Resend</strong>, an email delivery service that sends contact form submissions to our team.
                                </li>
                                <li>
                                    <strong>Vercel</strong>, our website hosting and visit statistics provider.
                                </li>
                                <li>
                                    <strong>Google</strong>, which provides Google Analytics.
                                </li>
                            </ul>
                            <p>
                                We are based in Pakistan, so the details you send us are received and handled there. Neither the
                                European Commission nor the UK has made an adequacy decision for Pakistan.
                            </p>
                            <p>
                                These providers process data on our behalf under contractual terms. Some may transfer data outside your
                                country. Where this happens we rely on appropriate safeguards, such as standard contractual clauses.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-slate-900">5. How long we keep your data</h2>
                            <p>
                                We keep enquiry and project brief data for 24 months from the date we receive it or from our last
                                communication with you, whichever is later. After that we delete or anonymise it, unless we are
                                required by law to keep it longer.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-slate-900">6. Your rights</h2>
                            <p>Depending on where you live, you may have the right to:</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>access the personal data we hold about you;</li>
                                <li>have inaccurate data corrected;</li>
                                <li>have your data erased;</li>
                                <li>object to our processing, or ask us to restrict it; and</li>
                                <li>withdraw consent at any time where we rely on it.</li>
                            </ul>
                            <p>
                                To exercise any of these rights, email <a className="text-primary-700 underline" data-contact-method="none" href="mailto:support@softdevin.com">support@softdevin.com</a>.
                                We aim to respond within one month. Where the law where you live sets a different time limit, we follow it.
                            </p>
                            <p>
                                You may also complain to the data protection authority where you live. In the UK this is the Information
                                Commissioner&apos;s Office (ICO) at{' '}
                                <a className="text-primary-700 underline" href="https://ico.org.uk" rel="noopener noreferrer" target="_blank">ico.org.uk</a>.
                                We would welcome the chance to address your concern first.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-slate-900">7. Cookies and analytics</h2>
                            <p>
                                We use Google Analytics to understand how this site is used. It sets cookies in your browser and
                                records information such as the pages you view, your approximate location and the type of device
                                you use. We also record that an enquiry was sent (with the service, project type and budget range
                                chosen) and that an email, phone, WhatsApp or booking link was clicked. Our event records do not
                                include your name, email address, phone number, company or message.
                            </p>
                            <p>
                                We also use Vercel Web Analytics for aggregated visit statistics. You can block or delete cookies in
                                your browser settings, or use Google&apos;s{' '}
                                <a className="text-primary-700 underline" href="https://tools.google.com/dlpage/gaoptout" rel="noopener noreferrer" target="_blank">
                                    Google Analytics opt-out add-on
                                </a>.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-slate-900">8. Changes to this notice</h2>
                            <p>
                                We may update this notice from time to time. The date at the top shows when it was last changed.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-slate-900">9. Contact us</h2>
                            <p>
                                SoftDevIn, Gulberg Greens, Islamabad, Pakistan.
                                Email: <a className="text-primary-700 underline" data-contact-method="none" href="mailto:support@softdevin.com">support@softdevin.com</a>.
                            </p>
                        </section>
                    </div>
                </section>
            </div>
        </>
    );
}
