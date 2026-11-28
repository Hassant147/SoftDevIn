'use client';

/**
 * Analytics Provider Component
 *
 * Configurable analytics integration for Google Analytics 4.
 *
 * Page views: gtag('config') sends the first one. Client-side route changes are
 * counted by GA4 Enhanced Measurement ("Page changes based on browser history
 * events"), so this file must not send them a second time.
 *
 * Events must never carry personal data (names, emails, phone numbers, company
 * names or message text).
 */
import React, { useEffect, createContext, useContext } from 'react';
import Script from 'next/script';

const AnalyticsContext = createContext(null);

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

// Creates the gtag command queue and configures GA4 once. gtag.js reads the queue
// when it loads, so commands issued before then are kept, in order.
const ensureGtag = () => {
    if (!measurementId || typeof window === 'undefined') return null;

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function gtag() {
        // gtag.js expects the arguments object itself, not an array.
        window.dataLayer.push(arguments);
    };

    if (!window.gtagConfigured) {
        window.gtagConfigured = true;
        window.gtag('js', new Date());
        window.gtag('config', measurementId);
    }

    return window.gtag;
};

// Track custom events
export const trackEvent = (eventName, params = {}) => {
    try {
        ensureGtag()?.('event', eventName, params);
    } catch {
        // Analytics must never break a page or a form, for example when a blocker interferes.
    }
};

// One delegated listener covers every email, phone, WhatsApp and booking link on the site.
// Only the method is sent, never the address, number or URL.
const handleContactClick = (event) => {
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!link) return;

    const href = link.getAttribute('href');
    let method = link.dataset.contactMethod;
    if (!method && /^mailto:/i.test(href)) method = 'email';
    if (!method && /^tel:/i.test(href)) method = 'phone';

    // data-contact-method="none" marks addresses that are not sales contacts.
    if (method && method !== 'none') trackEvent('contact_click', { method });
};

export const AnalyticsProvider = ({ children }) => {
    useEffect(() => {
        try {
            ensureGtag();
        } catch {
            // See trackEvent.
        }

        // Capture phase, so a component that stops propagation cannot hide a click.
        document.addEventListener('click', handleContactClick, true);
        return () => document.removeEventListener('click', handleContactClick, true);
    }, []);

    return (
        <AnalyticsContext.Provider value={{ trackEvent }}>
            {measurementId && (
                <Script
                    src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
                    strategy="afterInteractive"
                />
            )}
            {children}
        </AnalyticsContext.Provider>
    );
};

export const useAnalytics = () => {
    const context = useContext(AnalyticsContext);
    if (!context) {
        return { trackEvent };
    }
    return context;
};

export default AnalyticsProvider;
