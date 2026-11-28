import React from 'react';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

const ServiceLinkCard = ({ service }) => (
    <Link
        href={`/services/${service.slug}`}
        className="group flex h-full flex-col rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm transition-all hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
    >
        <h3 className="text-xl font-semibold text-slate-900 mb-3">{service.name}</h3>
        <p className="flex-1 text-slate-600 leading-relaxed">{service.summary}</p>
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600" aria-hidden="true">
            Read more
            <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </span>
    </Link>
);

export default ServiceLinkCard;
