'use client';

import React from 'react';
import { useInView } from 'react-intersection-observer';

// Mounts children only when the placeholder approaches the viewport.
// `minHeight` (px number or CSS string) reserves space before mount to prevent layout shift.
const LazySection = ({ children, threshold = 0.1, triggerOnce = true, minHeight = 600 }) => {
    const { ref, inView } = useInView({
        threshold,
        triggerOnce,
        rootMargin: '600px 0px', // Start loading 600px before the section enters the viewport
    });

    return (
        <div ref={ref} style={{ minHeight }}>
            {inView ? children : null}
        </div>
    );
};

export default LazySection;
