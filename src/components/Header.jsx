'use client';

// src/components/Header.jsx - Updated for Next.js
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
// import logo from '../assets/web-logo.svg'; // Removed for Next.js best practices
// Import Image if we want to optimize later, but generic img is fine for now with unoptimized config

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  // Close the mobile menu when the route changes (adjust state during render, no effect needed)
  const [menuPathname, setMenuPathname] = useState(pathname);
  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    setIsMenuOpen(false);
  }

  // While the mobile menu is open: close on Escape and lock body scroll
  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const navItems = [
    { link: 'Home', path: '/' },
    { link: 'Work', path: '/work' },
    { link: 'Blog', path: '/blog' },
    { link: 'About', path: '/about' },
    { link: 'Careers', path: '/careers' },
    { link: 'Technologies', path: '/technologies' },
    { link: 'Get Started', path: '/custom-order' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200 shadow-sm">
      <div className="w-full max-w-[1200px] mx-auto px-4 md:px-6">
        <nav className="flex items-center justify-between py-2">
          <Link href="/" className="flex items-center gap-3">
            <img src="/web-logo.svg" alt="SoftDevIn Logo" className="h-9 w-auto" width="150" height="40" />
            {/* <span className="hidden sm:inline-flex text-sm font-semibold text-slate-900 tracking-wide">
              SoftDevIn
            </span> */}
          </Link>

          <ul className="hidden lg:flex items-center gap-2">
            {navItems.map(({ link, path }) => {
              const isActive = pathname === path;
              return (
                <li key={path}>
                  <Link
                    href={path}
                    className={`px-3 py-2 text-sm font-semibold transition-colors border-b-2 inline-flex ${isActive
                      ? 'text-slate-900 border-primary-500'
                      : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-primary-200'
                      }`}
                  >
                    {link}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              href="/custom-order"
              className="hidden md:inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary-500 to-primary-700 text-white px-4 py-2 text-sm font-semibold transition-transform hover:-translate-y-0.5 shadow-md"
            >
              Start project
            </Link>

            <button
              onClick={toggleMenu}
              className="lg:hidden inline-flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-lg border border-slate-200 text-slate-900 hover:bg-slate-100"
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              type="button"
            >
              <span
                className={`block w-5 h-0.5 bg-current transition-all ${isMenuOpen ? 'rotate-45 translate-y-[6px]' : ''}`}
              />
              <span
                className={`block w-5 h-0.5 bg-current transition-all ${isMenuOpen ? 'opacity-0' : ''}`}
              />
              <span
                className={`block w-5 h-0.5 bg-current transition-all ${isMenuOpen ? '-rotate-45 -translate-y-[6px]' : ''}`}
              />
            </button>
          </div>
        </nav>

        {/* Always rendered so aria-controls always points at an existing element; hidden when closed */}
        <div
          id="mobile-navigation"
          hidden={!isMenuOpen}
          className="lg:hidden mt-2 rounded-2xl border border-slate-200 bg-white shadow-lg backdrop-blur-xl overflow-hidden"
        >
          <ul className="flex flex-col divide-y divide-slate-200">
            {navItems.map(({ link, path }) => {
              const isActive = pathname === path;
              return (
                <li key={path}>
                  <Link
                    href={path}
                    onClick={closeMenu}
                    className={`block px-4 py-3 text-sm font-semibold transition-colors ${isActive ? 'bg-primary-50 text-primary-700' : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                  >
                    {link}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="p-4 border-t border-slate-200">
            <Link
              href="/custom-order"
              onClick={closeMenu}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary-500 to-primary-700 text-white px-4 py-3 text-sm font-semibold shadow-md"
            >
              Start project
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
