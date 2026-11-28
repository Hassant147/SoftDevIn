'use client';

import { Suspense, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { MotionConfig } from 'framer-motion';
// import { HelmetProvider } from 'react-helmet-async'; // Removed for Next.js
import AOS from 'aos';
import 'aos/dist/aos.css';
import { AnalyticsProvider } from './AnalyticsProvider';

function ScrollToTop() {
    const pathname = usePathname();

    useEffect(() => {
        const hash = window.location.hash;
        if (hash) {
            // Deep links like /work#case-study: scroll to the target once it has rendered.
            const id = decodeURIComponent(hash.slice(1));
            const timer = setTimeout(() => {
                document.getElementById(id)?.scrollIntoView({ block: 'start' });
            }, 50);
            return () => clearTimeout(timer);
        }
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}

export default function ClientProviders({ children }) {
    useEffect(() => {
        AOS.init({
            offset: 100,
            duration: 500,
            easing: 'ease-in-sine',
            once: true,
            disable: 'mobile',
        });
    }, []);

    // reducedMotion="user" makes framer-motion honour prefers-reduced-motion.
    // Children are optional so the layout can wrap the page content in this provider.
    return (
        <MotionConfig reducedMotion="user">
            <Suspense fallback={null}>
                <AnalyticsProvider />
                <ScrollToTop />
            </Suspense>
            {children}
        </MotionConfig>
    );
}
