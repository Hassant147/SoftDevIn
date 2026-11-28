'use client';

import React from "react";
import Link from "next/link";
import { FaArrowUp, FaLinkedin } from "react-icons/fa";
import BrandLogo from "./BrandLogo";

const linkTap = "inline-flex items-center min-h-[44px] md:min-h-[24px]";
const columnTitle = "font-heading text-sm font-semibold text-slate-900 uppercase tracking-[0.14em]";

const SERVICE_LINKS = [
  { label: "All services", href: "/services" },
  { label: "Custom software", href: "/services/custom-software-development" },
  { label: "AI development", href: "/services/ai-development" },
  { label: "Mobile apps", href: "/services/mobile-app-development" },
  { label: "Cloud & DevOps", href: "/services/cloud-devops" },
  { label: "Dedicated teams", href: "/services/dedicated-development-teams" },
  { label: "E-commerce", href: "/services/ecommerce-development" },
  { label: "App rescue", href: "/services/app-rescue-and-code-audit" },
  { label: "Spreadsheet replacement", href: "/services/spreadsheet-and-access-replacement" },
];

const REGION_LINKS = [
  { label: "USA", href: "/regions/usa" },
  { label: "UK & Europe", href: "/regions/uk-europe" },
  { label: "Australia", href: "/regions/australia" },
  { label: "Gulf", href: "/regions/gulf" },
];

const Footer = () => {
  return (
    <>
      <footer className="bg-white border-t border-slate-200 text-slate-700">
        {/* pb-24 on small screens keeps the last row clear of the floating scroll-to-top button */}
        <div className="content-container pt-12 pb-24 md:pb-12">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex items-center gap-3">
                <BrandLogo className="h-10 w-auto" />
              </div>
              <Link
                href="/custom-order"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary-500 to-primary-700 text-white px-5 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5 shadow-md"
              >
                Start a project
              </Link>
            </div>

            {/* Column titles are not headings, so the footer stays out of the page's heading outline */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-8 md:gap-x-8">
              <div className="col-span-2 md:col-span-3 lg:col-span-2 space-y-3">
                <div className="font-heading text-lg font-semibold text-slate-900">Clear scope, steady delivery</div>
                <p className="max-w-xl text-slate-600 leading-relaxed">
                  We design, build and ship software with an agreed scope, regular demos and secure defaults.
                </p>
              </div>

              <nav aria-label="Services" className="space-y-3">
                <div className={columnTitle}>Services</div>
                <div className="flex flex-col text-sm text-slate-600">
                  {SERVICE_LINKS.map(({ label, href }) => (
                    <Link key={href} href={href} className={`${linkTap} hover:text-primary-700`}>{label}</Link>
                  ))}
                </div>
              </nav>

              <nav aria-label="Company" className="space-y-3">
                <div className={columnTitle}>Company</div>
                <div className="flex flex-col text-sm text-slate-600">
                  <Link href="/blog" className={`${linkTap} hover:text-primary-700`}>Blog</Link>
                  <Link href="/about" className={`${linkTap} hover:text-primary-700`}>About</Link>
                  <Link href="/careers" className={`${linkTap} hover:text-primary-700`}>Careers</Link>
                  <Link href="/technologies" className={`${linkTap} hover:text-primary-700`}>Technologies</Link>
                  <Link href="/games" className={`${linkTap} hover:text-primary-700`}>Play a game</Link>
                  <Link href="/custom-order" className={`${linkTap} hover:text-primary-700`}>Get started</Link>
                </div>
              </nav>

              <div className="col-span-2 md:col-span-1 space-y-3">
                <div className={columnTitle}>Contact</div>
                <div className="flex flex-col text-sm text-slate-600">
                  <span className={linkTap}>Gulberg Greens, Islamabad</span>
                  <a href="tel:+923365690614" className={`${linkTap} hover:text-primary-700`}>+92 336 5690614</a>
                  <a href="mailto:support@softdevin.com" className={`${linkTap} hover:text-primary-700`}>support@softdevin.com</a>
                  <a
                    href="https://www.linkedin.com/company/softdevin-limited"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="SoftDevIn on LinkedIn (opens in a new tab)"
                    className={`${linkTap} gap-2 hover:text-primary-700`}
                  >
                    <FaLinkedin className="h-4 w-4 shrink-0" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <nav aria-label="Regions" className="border-t border-slate-200 pt-6 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-slate-600">
              <Link href="/regions" className={`${linkTap} font-semibold text-slate-900 hover:text-primary-700`}>Working with us from abroad</Link>
              {REGION_LINKS.map(({ label, href }) => (
                <Link key={href} href={href} className={`${linkTap} hover:text-primary-700`}>{label}</Link>
              ))}
            </nav>

            <div className="border-t border-slate-200 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-slate-500">
              <span>© {new Date().getFullYear()} SoftDevIn. All rights reserved.</span>
              <nav aria-label="Legal" className="flex items-center gap-1">
                <Link href="/privacy" className={`${linkTap} px-2 md:px-0 hover:text-primary-700`}>Privacy</Link>
                <span aria-hidden="true">·</span>
                <Link href="/terms" className={`${linkTap} px-2 md:px-0 hover:text-primary-700`}>Terms</Link>
              </nav>
            </div>
          </div>
        </div>
      </footer>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="scroll-top-button fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-[max(1.5rem,env(safe-area-inset-right))] z-40 inline-flex items-center justify-center h-11 w-11 rounded-full bg-white text-slate-900 border border-slate-200 shadow-lg hover:bg-slate-50 transition-transform hover:-translate-y-1"
        aria-label="Scroll to top"
        type="button"
      >
        <FaArrowUp className="w-4 h-4" />
      </button>
    </>
  );
};

export default Footer;
