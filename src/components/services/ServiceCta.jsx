import React from 'react';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import ContactOptions from '../ContactOptions';

const ServiceCta = ({ heading }) => (
    <section className="section-container border-t border-slate-200" aria-labelledby="service-cta-heading">
        <div className="content-container max-w-4xl">
            <div className="text-center bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-2xl shadow-slate-200">
                <h2 id="service-cta-heading" className="text-2xl md:text-3xl font-heading font-bold text-slate-900 mb-4">
                    {heading}
                </h2>
                <p className="text-lg text-slate-700 mb-8 max-w-2xl mx-auto">
                    Describe what you want to build or fix. We reply to enquiries within one business day, and the first step is a free 30-minute discovery call.
                </p>
                <Link
                    href="/custom-order"
                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary-500 to-primary-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg shadow-primary-500/40 transition-transform hover:-translate-y-0.5"
                >
                    Start your project
                    <FiArrowRight className="w-5 h-5" aria-hidden="true" />
                </Link>
                <ContactOptions className="mt-6 justify-center" />
            </div>
        </div>
    </section>
);

export default ServiceCta;
