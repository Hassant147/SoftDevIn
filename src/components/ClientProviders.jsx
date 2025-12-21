'use client';

import { Suspense, useEffect } from 'react';
import { usePathname } from 'next/navigation';
// import { HelmetProvider } from 'react-helmet-async'; // Removed for Next.js
import AOS from 'aos';
import 'aos/dist/aos.css';
import { AnalyticsProvider } from './AnalyticsProvider';

function ScrollToTop() {
    const pathname = usePathname();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}

export default function ClientProviders() {
    useEffect(() => {
        AOS.init({
            offset: 100,
            duration: 500,
            easing: 'ease-in-sine',
            once: true,
            disable: 'mobile',
        });
    }, []);

    return (
        <Suspense fallback={null}>
            <AnalyticsProvider />
            <ScrollToTop />
        </Suspense>
    );
}
