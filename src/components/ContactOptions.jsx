// Optional "Book a call" and "WhatsApp" links, each shown only when its env var is set.
// No hooks or event handlers, so server and client components can both render it.
// Clicks are tracked by the delegated listener in AnalyticsProvider via data-contact-method.
import React from 'react';
import { FiCalendar, FiMessageCircle } from 'react-icons/fi';

const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
// wa.me accepts digits only (country code followed by the number).
const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '');

const linkClass =
    'inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-primary-600 text-primary-700 font-semibold hover:-translate-y-0.5 transition-transform bg-primary-50';

const ContactOptions = ({ className = '' }) => {
    if (!bookingUrl && !whatsappNumber) return null;

    return (
        <div className={`flex flex-wrap gap-3 ${className}`}>
            {bookingUrl && (
                <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-contact-method="booking"
                    className={linkClass}
                >
                    <FiCalendar aria-hidden="true" /> Book a call
                    <span className="sr-only"> (opens in a new tab)</span>
                </a>
            )}
            {whatsappNumber && (
                <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-contact-method="whatsapp"
                    className={linkClass}
                >
                    <FiMessageCircle aria-hidden="true" /> WhatsApp
                    <span className="sr-only"> (opens in a new tab)</span>
                </a>
            )}
        </div>
    );
};

export default ContactOptions;
