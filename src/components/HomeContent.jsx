'use client';

// Home page content - Client Component
import React from 'react';
import Hero from './Hero';
import About from './About';
// Lazy load non-critical sections
import Services from './Services';
import TechStack from './TechStack';
import Pricing from './Pricing';
import FeaturedWork from './FeaturedWork';
import Contact from './Contact';

import LazySection from './common/LazySection';

// We don't need SeoWrapper here anymore as it's handled by metadata in page.js
// We also don't need SchemaJsonLd here as it's handled in page.js
// Clients (testimonials) is intentionally not rendered until real, permissioned testimonials are available.

const HomeContent = () => {
    return (
        <>
            {/* Hero and About are critical for LCP/ATF, keep them eager */}
            <Hero />
            <About />

            {/* Lazy load remaining sections to reduce TBT and initial bundle execution.
                minHeight reserves approximate space so the page does not jump (CLS) when sections mount. */}
            <LazySection minHeight={1100}>
                <Services />
            </LazySection>

            <LazySection minHeight={500}>
                <TechStack />
            </LazySection>

            <LazySection minHeight={900}>
                <Pricing />
            </LazySection>

            <LazySection minHeight={1000}>
                <FeaturedWork />
            </LazySection>

            <LazySection minHeight={800}>
                <Contact />
            </LazySection>
        </>
    );
};

export default HomeContent;
