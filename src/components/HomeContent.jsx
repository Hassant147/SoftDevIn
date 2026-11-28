'use client';

// Home page content - Client Component
import React from 'react';
import Hero from './Hero';
import PlayBanner from './PlayBanner';
import About from './About';
import Services from './Services';
import TechStack from './TechStack';
import Pricing from './Pricing';
import FeaturedWork from './FeaturedWork';
import Contact from './Contact';

// We don't need SeoWrapper here anymore as it's handled by metadata in page.js
// We also don't need SchemaJsonLd here as it's handled in page.js
// Clients (testimonials) is intentionally not rendered until real, permissioned testimonials are available.

// Every section is rendered on the server so its content is in the delivered HTML.
const HomeContent = () => {
    return (
        <>
            <Hero />
            <PlayBanner />
            <About />
            <Services />
            <TechStack />
            <Pricing />
            <FeaturedWork />
            <Contact />
        </>
    );
};

export default HomeContent;
