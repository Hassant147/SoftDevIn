'use client';

/**
 * Analytics Provider Component
 * 
 * Configurable analytics integration for Google Analytics 4.
 */
import React, { useEffect, createContext, useContext } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import Script from 'next/script';

const AnalyticsContext = createContext(null);

// Track page views
export const trackPageView = (url) => {
    if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('config', process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, {
            page_path: url,
        });
    }
};

// Track custom events
export const trackEvent = (eventName, params = {}) => {
    if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', eventName, params);
    }
};

export const AnalyticsProvider = ({ children }) => {
    const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // Construct full URL including query params for key
    const fullPath = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '');

    useEffect(() => {
        if (measurementId) {
            trackPageView(fullPath);
        }
    }, [fullPath, measurementId]);

    return (
        <AnalyticsContext.Provider value={{ trackPageView, trackEvent }}>
            {measurementId && (
                <>
                    <Script
                        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
                        strategy="afterInteractive"
                    />
                    <Script
                        id="ga4-init"
                        strategy="afterInteractive"
                        dangerouslySetInnerHTML={{
                            __html: `
                                window.dataLayer = window.dataLayer || [];
                                function gtag(){dataLayer.push(arguments);}
                                window.gtag = gtag;
                                gtag('js', new Date());
                                gtag('config', '${measurementId}', { page_path: window.location.pathname });
                            `,
                        }}
                    />
                </>
            )}
            {children}
        </AnalyticsContext.Provider>
    );
};

export const useAnalytics = () => {
    const context = useContext(AnalyticsContext);
    if (!context) {
        throw new Error('useAnalytics must be used within AnalyticsProvider');
    }
    return context;
};

export default AnalyticsProvider;
