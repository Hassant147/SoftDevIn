'use client';

// Home page content - Client Component
import React, { Suspense, lazy } from 'react';
import Hero from './Hero';
import About from './About';
// Lazy load non-critical sections
import Services from './Services';
import TechStack from './TechStack';
import Pricing from './Pricing';
import FeaturedWork from './FeaturedWork';
import Clients from './Clients';
import Contact from './Contact';

import LazySection from './common/LazySection';

// We don't need SeoWrapper here anymore as it's handled by metadata in page.js
// We also don't need SchemaJsonLd here as it's handled in page.js

const HomeContent = () => {
    return (
        <>
            {/* Hero and About are critical for LCP/ATF, keep them eager */}
            <Hero />
            <About />

            {/* Lazy load remaining sections to reduce TBT and initial bundle execution */}
            <LazySection>
                <Services />
            </LazySection>

            <LazySection>
                <TechStack />
            </LazySection>

            <LazySection>
                <Pricing />
            </LazySection>

            <LazySection minHeight="60vh">
                <FeaturedWork />
            </LazySection>

            <LazySection>
                <Clients />
            </LazySection>

            <LazySection>
                <Contact />
            </LazySection>
        </>
    );
};

export default HomeContent;
