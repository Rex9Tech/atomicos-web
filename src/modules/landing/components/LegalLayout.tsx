// src/modules/landing/components/LegalLayout.tsx

import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { brand, iconsLib } from "../../../assets";
import AppRoutes from "../../../AppRoutes";
import { Asset, TextLink } from "../../../design";
import { LANDING_DATA } from "../constants";
import { LandingFooter } from "./LandingFooter";
import { NeuralBackdrop } from "./NeuralBackdrop";
import "../styles/landing.css";

export interface ILegalTocItem {
  id: string;
  label: string;
}

export interface ILegalLayoutProps {
  title: string;
  subtitle: string;
  lastUpdated: string;
  tableOfContents: ILegalTocItem[];
  children: React.ReactNode;
}

function cleanTocLabel(label: string): string {
  return label.replace(/^\d+\.\s*/, "");
}

export const LegalLayout: React.FC<ILegalLayoutProps> = ({
  title,
  subtitle,
  lastUpdated,
  tableOfContents,
  children,
}) => {
  const location = useLocation();
  const [activeSection, setActiveSection] = useState<string>("");

  const isPrivacy =
    location.pathname === AppRoutes.client.public.PRIVACY_POLICY;
  const isTerms =
    location.pathname === AppRoutes.client.public.TERMS_AND_CONDITIONS;

  // Scope AtomicOS dark neumorphic theme to legal pages and restore on unmount.
  useEffect(() => {
    const root = document.documentElement;
    const prevTheme = root.getAttribute("data-theme");
    const prevPage = root.getAttribute("data-page");

    root.setAttribute("data-page", "legal");
    root.setAttribute("data-theme", "night");

    return () => {
      if (prevPage) {
        root.setAttribute("data-page", prevPage);
      } else {
        root.removeAttribute("data-page");
      }
      if (prevTheme) {
        root.setAttribute("data-theme", prevTheme);
      } else {
        root.removeAttribute("data-theme");
      }
    };
  }, []);

  // Track active section for table of contents.
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (let i = tableOfContents.length - 1; i >= 0; i--) {
        const item = tableOfContents[i];
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(item.id);
          return;
        }
      }
      if (tableOfContents.length > 0) {
        setActiveSection(tableOfContents[0].id);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [tableOfContents]);

  const handleTocClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const topOffset = 104;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSection(id);
    }
  };

  return (
    <div
      data-page="legal"
      className="al-root min-h-screen w-full font-primary text-base-content selection:bg-primary selection:text-primary-content"
    >
      <div className="al-bg" aria-hidden="true" />
      <NeuralBackdrop />

      <div className="al-content">
        {/* Sticky Navigation Header */}
        <header className="sticky top-0 z-50 w-full bg-glass-nav backdrop-blur-xl border-b border-glass-border transition-all duration-300">
          <div className="max-w-7xl mx-auto h-16 sm:h-18 px-4 sm:px-6 md:px-8 flex items-center justify-between gap-4">
            <TextLink
              to={AppRoutes.client.public.ROOT}
              className="flex items-center gap-3 no-underline hover:no-underline select-none group text-base-content!"
              aria-label={`Return to ${LANDING_DATA.appName} Home`}
            >
              <span className="al-neu-medallion-sm group-hover:scale-105 transition-transform duration-200">
                <Asset
                  asset={brand.appIcon}
                  showLoadingPlaceholder={false}
                  className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 select-none rounded-[10px]"
                />
              </span>
              <span className="font-primary text-xl sm:text-2xl font-bold tracking-tight">
                Atomic<span className="text-primary font-extrabold">OS</span>
              </span>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-primary/12 text-primary border border-primary/25">
                Legal
              </span>
            </TextLink>

            {/* Desktop Document Switcher Tabs */}
            <nav
              aria-label="Legal Documents"
              className="hidden sm:flex items-center gap-1 p-1 rounded-full al-neu-inset text-xs sm:text-sm font-semibold"
            >
              <TextLink
                to={AppRoutes.client.public.PRIVACY_POLICY}
                className={`px-4 py-1.5 rounded-full no-underline hover:no-underline cursor-pointer transition-all duration-200 ${
                  isPrivacy
                    ? "al-neu-btn-primary"
                    : "text-base-content! opacity-75 hover:opacity-100 hover:text-primary!"
                }`}
              >
                Privacy Policy
              </TextLink>
              <TextLink
                to={AppRoutes.client.public.TERMS_AND_CONDITIONS}
                className={`px-4 py-1.5 rounded-full no-underline hover:no-underline cursor-pointer transition-all duration-200 ${
                  isTerms
                    ? "al-neu-btn-primary"
                    : "text-base-content! opacity-75 hover:opacity-100 hover:text-primary!"
                }`}
              >
                Terms &amp; Conditions
              </TextLink>
            </nav>
          </div>

          {/* Mobile Sub-Navigation Tabs */}
          <div className="sm:hidden flex border-t border-base-content/10 px-4 py-2.5 justify-center">
            <div className="al-neu-inset p-1 rounded-full inline-flex items-center gap-1 text-xs font-semibold">
              <TextLink
                to={AppRoutes.client.public.PRIVACY_POLICY}
                className={`min-h-9 px-3.5 py-1.5 inline-flex items-center rounded-full no-underline hover:no-underline cursor-pointer transition-all duration-200 ${
                  isPrivacy
                    ? "al-neu-btn-primary"
                    : "text-base-content! opacity-75 hover:opacity-100 hover:text-primary!"
                }`}
              >
                Privacy Policy
              </TextLink>
              <TextLink
                to={AppRoutes.client.public.TERMS_AND_CONDITIONS}
                className={`min-h-9 px-3.5 py-1.5 inline-flex items-center rounded-full no-underline hover:no-underline cursor-pointer transition-all duration-200 ${
                  isTerms
                    ? "al-neu-btn-primary"
                    : "text-base-content! opacity-75 hover:opacity-100 hover:text-primary!"
                }`}
              >
                Terms &amp; Conditions
              </TextLink>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 md:px-8 pt-8 sm:pt-12 pb-0">
          {/* Document Header Hero */}
          <div className="mb-8 sm:mb-12 text-center max-w-3xl mx-auto space-y-4">
            <div className="al-chip max-w-full flex-wrap justify-center">
              <iconsLib.shieldCheck className="w-4 h-4 text-primary shrink-0" />
              <span className="text-primary font-bold whitespace-nowrap">
                {LANDING_DATA.appName} Legal
              </span>
              <span className="text-base-content/35">·</span>
              <span className="whitespace-nowrap">{lastUpdated}</span>
            </div>

            <h1 className="font-primary text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-base-content">
              {title}
            </h1>

            <p className="text-sm sm:text-base text-base-content/75 leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Mobile Horizontal Scrollable Table of Contents */}
          {tableOfContents.length > 0 && (
            <div className="lg:hidden mb-8">
              <div className="al-surface rounded-2xl p-3.5 space-y-2.5">
                <div className="text-[11px] uppercase tracking-wider text-base-content/60 font-bold px-1 flex items-center gap-1.5">
                  <iconsLib.document className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>Jump to Section</span>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
                  {tableOfContents.map((item, index) => {
                    const isActive = activeSection === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={(e) => handleTocClick(e, item.id)}
                        className={`min-h-9 px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 inline-flex items-center gap-1.5 no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 transition-all duration-200 ${
                          isActive
                            ? "al-neu-btn-primary"
                            : "al-neu-inset text-base-content/80 hover:text-primary"
                        }`}
                      >
                        <span className="font-mono text-[11px] tabular-nums opacity-80">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{cleanTocLabel(item.label)}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Two-Column Grid: TOC + Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Desktop Sticky Table of Contents */}
            {tableOfContents.length > 0 && (
              <aside className="hidden lg:block lg:col-span-4 sticky top-24 space-y-4">
                <div className="al-surface rounded-3xl p-6 space-y-4">
                  <div className="border-b border-base-content/10 pb-3.5 flex items-center justify-between">
                    <h2 className="font-primary text-xs font-bold tracking-wider uppercase text-base-content/70">
                      Table of Contents
                    </h2>
                    <span className="text-xs text-base-content/60 font-mono tabular-nums">
                      {tableOfContents.length} Sections
                    </span>
                  </div>

                  <nav aria-label="Table of contents" className="space-y-1.5">
                    {tableOfContents.map((item, index) => {
                      const isActive = activeSection === item.id;
                      return (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          onClick={(e) => handleTocClick(e, item.id)}
                          className={`group flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 transition-all duration-200 no-underline ${
                            isActive
                              ? "al-neu-inset text-primary font-bold"
                              : "text-base-content/75 hover:text-base-content hover:bg-white/4 font-medium"
                          }`}
                        >
                          <span
                            className={`font-mono text-xs w-5 text-right shrink-0 tabular-nums ${
                              isActive
                                ? "text-primary font-bold"
                                : "text-base-content/45 group-hover:text-base-content/75"
                            }`}
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="truncate min-w-0">
                            {cleanTocLabel(item.label)}
                          </span>
                        </a>
                      );
                    })}
                  </nav>

                  <div className="pt-3.5 border-t border-base-content/10 text-xs text-base-content/65 space-y-1.5">
                    <p>Questions or legal notices?</p>
                    <a
                      href={`mailto:${LANDING_DATA.supportEmail}`}
                      className="inline-flex items-center gap-1.5 text-primary hover:underline font-semibold"
                    >
                      <iconsLib.mail className="w-3.5 h-3.5 shrink-0" />
                      <span>{LANDING_DATA.supportEmail}</span>
                    </a>
                  </div>
                </div>
              </aside>
            )}

            {/* Legal Document Content Card */}
            <article
              className={`w-full min-w-0 ${
                tableOfContents.length > 0 ? "lg:col-span-8" : "lg:col-span-12"
              } al-surface rounded-3xl p-6 sm:p-10 space-y-8 sm:space-y-10 leading-relaxed text-base-content/90`}
            >
              {children}
            </article>
          </div>

          <LandingFooter
            activePage={isPrivacy ? "privacy" : isTerms ? "terms" : undefined}
          />
        </main>
      </div>
    </div>
  );
};

export default LegalLayout;
