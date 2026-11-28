import React from 'react';
import Link from 'next/link';
import { toJsonLd, createBreadcrumbs } from '../../lib/seo';

export const metadata = {
    title: 'Terms of Use',
    description: 'Terms of use for the SoftDevIn website, covering permitted use, intellectual property, disclaimers, limitation of liability and governing law.',
    alternates: {
        canonical: '/terms',
    },
    openGraph: {
        title: 'Terms of Use | SoftDevIn',
        description: 'Terms of use for the SoftDevIn website.',
        url: '/terms',
        type: 'website',
        siteName: 'SoftDevIn',
        images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: 'SoftDevIn' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Terms of Use | SoftDevIn',
        description: 'Terms of use for the SoftDevIn website.',
        images: ['/twitter-image.png'],
    },
};

const LAST_UPDATED = 'November 2026';

export default function Page() {
    const breadcrumbSchema = createBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Terms of Use', path: '/terms' },
    ]);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }}
            />
            <div className="page-wrapper">
                {/* TODO legal review: these website terms are a template and must be reviewed by qualified counsel before publication. */}
                <section className="content-container pt-[calc(var(--header-h)+5.5rem)] md:pt-[calc(var(--header-h)+6.75rem)] pb-24">
                    <div className="max-w-3xl mx-auto space-y-8 text-neutral-700 leading-relaxed">
                        <header className="space-y-3">
                            <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Terms of Use</h1>
                            <p className="text-sm text-slate-500">Last updated: {LAST_UPDATED}</p>
                        </header>

                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-slate-900">1. About these terms</h2>
                            <p>
                                These terms govern your use of the SoftDevIn website. The website is operated by SoftDevIn
                                (&quot;SoftDevIn&quot;, &quot;we&quot;, &quot;us&quot;), a software agency based in Gulberg Greens, Islamabad,
                                Pakistan. By using the
                                website you agree to these terms. If you do not agree, please do not use the website.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-slate-900">2. Use of the website</h2>
                            <p>You may use this website for lawful purposes only. You must not:</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>attempt to gain unauthorised access to the website, its servers or connected systems;</li>
                                <li>introduce malicious code, or interfere with the website&apos;s operation or security;</li>
                                <li>scrape, copy or redistribute content at a scale that burdens the service; or</li>
                                <li>submit false, misleading or abusive information through our forms.</li>
                            </ul>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-slate-900">3. Enquiries and project information</h2>
                            <p>
                                Information you submit through our contact or project brief forms is handled as described in our{' '}
                                <Link className="text-primary-700 underline" href="/privacy">Privacy Policy</Link>. Submitting an enquiry does not
                                create a contract. Any engagement for services will be governed by a separate written agreement.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-slate-900">4. Intellectual property</h2>
                            <p>
                                The website, including its text, design, logos and graphics, is owned by SoftDevIn or its licensors and
                                is protected by intellectual property laws. You may view and print pages for personal, non-commercial use.
                                You may not reproduce or reuse them otherwise without our prior written permission.
                            </p>
                            <p>
                                Names of third-party products, technologies and companies mentioned on this site remain the property of
                                their respective owners and are referenced for identification only.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-slate-900">5. Links to other websites</h2>
                            <p>
                                The website may link to third-party sites. We do not control or endorse those sites and are not
                                responsible for their content or privacy practices.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-slate-900">6. No warranty</h2>
                            <p>
                                The website and its content are provided &quot;as is&quot; and &quot;as available&quot;. To the extent permitted by
                                law, we make no warranties, express or implied, about the accuracy, completeness, reliability or
                                availability of the website or its content.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-slate-900">7. Limitation of liability</h2>
                            <p>
                                To the extent permitted by law, SoftDevIn will not be liable for any indirect, incidental or consequential
                                loss arising from your use of, or inability to use, this website. Nothing in these terms limits liability
                                that cannot be limited under applicable law, including liability for death or personal injury caused by
                                negligence or for fraud.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-slate-900">8. Changes to these terms</h2>
                            <p>
                                We may revise these terms at any time. Changes take effect when posted on this page. The date at the top
                                shows when the terms were last updated.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-slate-900">9. Governing law and disputes</h2>
                            <p>
                                We work with people and businesses in different countries. If you sign a written agreement with us for a
                                project, the governing law and dispute process in that agreement apply to that project.
                            </p>
                            <p>
                                These terms, which cover your use of this website, are governed by the laws of the country in which
                                SoftDevIn is based (see section 1), without regard to conflict-of-law rules. If a dispute arises, please contact us
                                first so that we can try to resolve it in good faith. If it cannot be resolved, the courts of that country
                                have non-exclusive jurisdiction.
                            </p>
                            <p>
                                Nothing in these terms removes any right or protection that the law of your own country gives you and
                                that cannot be waived by agreement.
                            </p>
                        </section>

                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-slate-900">10. Contact us</h2>
                            <p>
                                Questions about these terms can be sent to{' '}
                                <a className="text-primary-700 underline" data-contact-method="none" href="mailto:support@softdevin.com">support@softdevin.com</a>.
                            </p>
                        </section>
                    </div>
                </section>
            </div>
        </>
    );
}
