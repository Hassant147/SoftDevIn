import React from 'react';

/**
 * SectionLabel - Reusable component for section badges/labels
 * Features:
 * - Animated blinking dot indicator
 * - Consistent styling across all pages
 * - Based on the "Our Services" design
 * - Renders fully visible on first paint (no opacity fade), so hero labels are never blank
 *
 * @param {string} children - The label text to display
 * @param {string} className - Optional additional classes
 */
const SectionLabel = ({ children, className = '' }) => {
    return (
        <span
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-100 text-primary-700 text-xs font-semibold tracking-[0.12em] uppercase ${className}`}
        >
            <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" />
            {children}
        </span>
    );
};

export default SectionLabel;
