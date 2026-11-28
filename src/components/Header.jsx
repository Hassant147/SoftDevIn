'use client';

// src/components/Header.jsx
import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import BrandLogo, { LOGO_SATELLITE, LOGO_VIEWBOX } from './BrandLogo';
import styles from './Header.module.css';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Examples', path: '/work' },
  { label: 'Blog', path: '/blog' },
  { label: 'About', path: '/about' },
  { label: 'Careers', path: '/careers' },
  { label: 'Technologies', path: '/technologies' },
  { label: 'Play', path: '/games' },
];

const CTA_PATH = '/custom-order';

// A section stays marked on its child pages (e.g. /blog/some-post marks Blog).
const isCurrent = (pathname, path) =>
  path === '/' ? pathname === '/' : pathname === path || pathname.startsWith(`${path}/`);

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const subscribeToScroll = (onChange) => {
  window.addEventListener('scroll', onChange, { passive: true });
  return () => window.removeEventListener('scroll', onChange);
};
const getScrolled = () => window.scrollY > 24;
const getServerScrolled = () => false;

const StartProject = ({ block = false, current, onClick }) => (
  <Link
    href={CTA_PATH}
    onClick={onClick}
    aria-current={current ? 'page' : undefined}
    className={block ? `${styles.cta} ${styles.ctaBlock}` : styles.cta}
  >
    <span className={styles.ctaFill} />
    Start project
    <span className={styles.ctaOrb}>
      <FiArrowRight className={styles.ctaArrow} />
      <FiArrowRight className={`${styles.ctaArrow} ${styles.ctaArrowNext}`} />
    </span>
  </Link>
);

const Header = () => {
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(subscribeToScroll, getScrolled, getServerScrolled);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [boxes, setBoxes] = useState(null);
  const [pill, setPill] = useState({ path: null, visible: false, glide: false });

  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const sheetRef = useRef(null);
  const trackRef = useRef(null);
  const linkRefs = useRef(new Map());
  const logoRef = useRef(null);
  const orbitRef = useRef(null);
  const satelliteRef = useRef(null);
  const leadRef = useRef(null);
  const trailRef = useRef(null);
  const hasLaunched = useRef(false);

  const activePath = NAV_ITEMS.find(({ path }) => isCurrent(pathname, path))?.path;
  const activeBox = boxes?.[activePath];
  const markerX = activeBox?.width ? activeBox.left + activeBox.width / 2 : null;
  const pillBox = boxes?.[pill.path];

  const closeMenu = () => setIsMenuOpen(false);

  const toggleMenu = () => {
    // The menu grows from wherever the toggle currently is.
    const rect = toggleRef.current.getBoundingClientRect();
    sheetRef.current.style.setProperty('--reveal-x', `${rect.left + rect.width / 2}px`);
    sheetRef.current.style.setProperty('--reveal-y', `${rect.top + rect.height / 2}px`);
    setIsMenuOpen((open) => !open);
  };

  // Close the mobile menu when the route changes (adjust state during render, no effect needed)
  const [menuPathname, setMenuPathname] = useState(pathname);
  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    setIsMenuOpen(false);
  }

  // While the mobile menu is open: lock scroll, keep focus in the header, close on Escape or desktop width
  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const header = headerRef.current;
    const outside = Array.from(header.parentElement.children).filter((el) => el !== header && !el.inert);
    outside.forEach((el) => {
      el.inert = true;
    });

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    const desktop = window.matchMedia('(min-width: 1024px)');
    const handleDesktop = (event) => {
      if (event.matches) setIsMenuOpen(false);
    };
    desktop.addEventListener('change', handleDesktop);

    return () => {
      document.body.style.overflow = previousOverflow;
      outside.forEach((el) => {
        el.inert = false;
      });
      document.removeEventListener('keydown', handleKeyDown);
      desktop.removeEventListener('change', handleDesktop);
    };
  }, [isMenuOpen]);

  // Measure the desktop links so the hover tint and the marker can travel between them.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const links = linkRefs.current;
    const observer = new ResizeObserver(() => {
      const next = {};
      links.forEach((link, path) => {
        next[path] = { left: link.offsetLeft, width: link.offsetWidth };
      });
      setBoxes(next);
    });
    observer.observe(track);
    links.forEach((link) => observer.observe(link));
    return () => observer.disconnect();
  }, []);

  // Once per page load, the marker leaves the logo and lands under the current page.
  useEffect(() => {
    if (!boxes || hasLaunched.current) return;
    hasLaunched.current = true;
    if (markerX === null || prefersReducedMotion()) return;

    const logo = logoRef.current.getBoundingClientRect();
    const track = trackRef.current.getBoundingClientRect();
    const fromX = logo.left + (LOGO_SATELLITE.x / LOGO_VIEWBOX.width) * logo.width - track.left;
    const fromY = logo.top + (LOGO_SATELLITE.y / LOGO_VIEWBOX.height) * logo.height - (track.bottom - 4);

    [leadRef.current, trailRef.current].forEach((marker, index) => {
      const timing = { duration: 800, delay: 650 + index * 45, fill: 'backwards' };
      // No end keyframe: the marker lands wherever the link is by then (fonts can still be loading).
      marker.animate([{ transform: `translateX(${fromX}px)`, offset: 0 }], {
        ...timing,
        easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
      });
      marker.firstChild.animate(
        [
          { transform: `translateY(${fromY}px) scale(2)`, opacity: 0 },
          { opacity: 1, offset: 0.15 },
          { transform: 'translateY(0) scale(1)', opacity: 1 },
        ],
        { ...timing, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      );
    });
  }, [boxes, markerX]);

  // Hovering the logo sends its small circle once around the big one.
  const swirlLogo = () => {
    const orbit = orbitRef.current;
    if (!orbit || prefersReducedMotion() || orbit.getAnimations().length) return;

    const timing = { duration: 900, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' };
    orbit.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], timing);
    satelliteRef.current.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(0.58)', offset: 0.5 }, { transform: 'scale(1)' }],
      timing,
    );
  };

  const showPill = (path) => setPill((current) => ({ path, visible: true, glide: current.visible }));
  const hidePill = () => setPill((current) => ({ ...current, visible: false }));

  return (
    <header ref={headerRef} className={styles.header} data-scrolled={scrolled} data-open={isMenuOpen}>
      <div className={styles.bar}>
        <Link
          href="/"
          onClick={closeMenu}
          onPointerEnter={swirlLogo}
          onFocus={swirlLogo}
          className={styles.logo}
        >
          <BrandLogo
            svgRef={logoRef}
            className={styles.logoSvg}
            orbitRef={orbitRef}
            orbitClassName={styles.orbit}
            satelliteRef={satelliteRef}
            satelliteClassName={styles.satellite}
          />
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          <div
            ref={trackRef}
            className={styles.track}
            onPointerLeave={hidePill}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) hidePill();
            }}
          >
            <ul className={styles.list}>
              {NAV_ITEMS.map(({ label, path }) => (
                <li key={path}>
                  <Link
                    ref={(node) => {
                      if (node) linkRefs.current.set(path, node);
                      else linkRefs.current.delete(path);
                    }}
                    href={path}
                    aria-current={activePath === path ? 'page' : undefined}
                    onPointerEnter={() => showPill(path)}
                    onFocus={() => showPill(path)}
                    className={styles.link}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            {pillBox && (
              <span
                className={styles.pill}
                data-visible={pill.visible}
                data-glide={pill.glide}
                style={{ width: pillBox.width, transform: `translateX(${pillBox.left}px)` }}
              />
            )}

            {markerX !== null && (
              <>
                <span ref={leadRef} className={styles.marker} style={{ transform: `translateX(${markerX}px)` }}>
                  <span className={styles.markerDrop}>
                    <span className={styles.planet} />
                  </span>
                </span>
                <span
                  ref={trailRef}
                  className={`${styles.marker} ${styles.markerTrail}`}
                  style={{ transform: `translateX(${markerX}px)` }}
                >
                  <span className={styles.markerDrop}>
                    <span className={styles.moon} />
                  </span>
                </span>
              </>
            )}
          </div>
        </nav>

        <div className={styles.actions}>
          <StartProject current={pathname === CTA_PATH} />

          <button
            ref={toggleRef}
            onClick={toggleMenu}
            className={styles.toggle}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            type="button"
          >
            <span className={styles.toggleLine} />
            <span className={styles.toggleLine} />
          </button>
        </div>
      </div>

      {/* Always rendered so aria-controls always points at an existing element; invisible when closed */}
      <div ref={sheetRef} id="mobile-navigation" className={styles.sheet}>
        <nav aria-label="Mobile">
          <ul className={styles.sheetList}>
            {NAV_ITEMS.map(({ label, path }, index) => (
              <li key={path} className={styles.sheetItem} style={{ '--i': index }}>
                <Link
                  href={path}
                  onClick={closeMenu}
                  aria-current={activePath === path ? 'page' : undefined}
                  className={styles.sheetLink}
                >
                  {label}
                  {activePath === path ? (
                    <span className={styles.sheetMark}>
                      <span className={styles.planet} />
                      <span className={styles.moon} />
                    </span>
                  ) : (
                    <FiArrowUpRight />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.sheetFoot} style={{ '--i': NAV_ITEMS.length }}>
          <StartProject block current={pathname === CTA_PATH} onClick={closeMenu} />
        </div>

        <div className={styles.sheetArt}>
          <span />
          <span />
        </div>
      </div>
    </header>
  );
};

export default Header;
