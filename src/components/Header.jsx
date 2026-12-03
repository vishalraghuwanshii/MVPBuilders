'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Phone,
  Menu,
  X,
  ArrowRight,
  MapPin,
  Award,
  BookOpen,
  Compass,
} from 'lucide-react';
import {
  MVP_COMPANY,
  MEGA_MENU_CATEGORIES,
  HEADER_DROPDOWNS,
  PORTFOLIO_PROJECTS,
} from '../data/mvpData.js';

const NAV_ITEMS = [
  { key: 'services', label: 'Services' },
  { key: 'projects', label: 'Projects' },
  { key: 'serviceAreas', label: 'Service Areas' },
  { key: 'about', label: 'About' },
  { key: 'resources', label: 'Resources' },
];

export default function Header({ onOpenEstimate, onOpenProposedPage }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [activeMegaCatId, setActiveMegaCatId] = useState('roofing');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState('services');
  const [isScrolled, setIsScrolled] = useState(false);

  const headerRef = useRef(null);
  const closeTimerRef = useRef(null);
  const hoverOpenedAtRef = useRef({ key: null, time: 0 });

  const activeCategory =
    MEGA_MENU_CATEGORIES.find((c) => c.id === activeMegaCatId) || MEGA_MENU_CATEGORIES[0];

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleMenuEnter = (menuKey) => {
    clearCloseTimer();
    if (openMenu !== menuKey) {
      hoverOpenedAtRef.current = { key: menuKey, time: Date.now() };
    }
    setOpenMenu(menuKey);
  };

  const handleMenuLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  };

  const handleMenuClick = (menuKey) => {
    clearCloseTimer();
    const justOpenedByHover =
      hoverOpenedAtRef.current.key === menuKey && Date.now() - hoverOpenedAtRef.current.time < 400;
    if (justOpenedByHover && openMenu === menuKey) {
      return;
    }
    setOpenMenu((prev) => (prev === menuKey ? null : menuKey));
  };

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKeyDown);
      clearCloseTimer();
    };
  }, []);

  const handleLinkSelect = (item) => {
    setOpenMenu(null);
    setMobileOpen(false);
    onOpenProposedPage(item);
  };

  return (
    <header
      ref={headerRef}
      onMouseLeave={handleMenuLeave}
      className={`sticky top-0 z-40 w-full text-[#FAFAF7] border-b transition-all duration-200 ${
        isScrolled
          ? 'bg-[#042920]/90 backdrop-blur-xl supports-[backdrop-filter]:bg-[#042920]/85 border-white/15 shadow-lg'
          : 'bg-[#042920] border-white/10 shadow-none'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 lg:h-18 flex items-center justify-between gap-3">
        {/* Transparent Logo Directly on Deep Forest Glass Header */}
        <a
          href="#"
          className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9D9C8] rounded"
          aria-label="MVP Builders Home"
        >
          <img
            src="/images/mvp-logo-header.png"
            alt="MVP Builders"
            className="h-10 sm:h-11 lg:h-12 w-auto object-contain select-none"
          />
        </a>

        {/* Desktop Center Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV_ITEMS.map((nav) => {
            const isOpen = openMenu === nav.key;
            return (
              <button
                key={nav.key}
                type="button"
                onMouseEnter={() => handleMenuEnter(nav.key)}
                onClick={() => handleMenuClick(nav.key)}
                aria-expanded={isOpen}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                  isOpen
                    ? 'bg-white/12 text-white'
                    : 'text-[#FAFAF7]/90 hover:text-white hover:bg-white/8'
                }`}
              >
                <span>{nav.label}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 opacity-80 transition-transform duration-150 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Desktop & Mobile Right Controls */}
        <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
          <a
            href={MVP_COMPANY.phoneHref}
            className="hidden md:inline-flex items-center gap-1.5 text-sm font-semibold text-[#FAFAF7] hover:text-[#B9D9C8] transition-colors whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#B9D9C8]" />
            <span>{MVP_COMPANY.phoneDisplay}</span>
          </a>

          {/* Mobile Quick Call Icon */}
          <a
            href={MVP_COMPANY.phoneHref}
            aria-label={`Call ${MVP_COMPANY.phoneDisplay}`}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-md bg-white/10 text-[#FAFAF7] hover:bg-white/15 transition-colors"
          >
            <Phone className="w-4 h-4 text-[#B9D9C8]" />
          </a>

          <button
            type="button"
            onClick={() => onOpenEstimate('Roofing Services')}
            className="inline-flex items-center justify-center px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-md bg-[#FAFAF7] hover:bg-[#B9D9C8] text-[#063B2F] text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="sm:hidden">Estimate</span>
            <span className="hidden sm:inline">Request an Estimate</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md bg-white/10 text-[#FAFAF7] hover:bg-white/15 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* =================================================================== */}
      {/* FULL-WIDTH DESKTOP MEGA MENUS (Services, Projects, Areas, About, Resources) */}
      {/* =================================================================== */}
      {openMenu && (
        <div
          onMouseEnter={clearCloseTimer}
          className="hidden lg:block absolute left-0 right-0 top-full bg-[#FAFAF7] text-[#202923] border-b border-[#07583F]/15 shadow-2xl z-50"
        >
          {/* 1. SERVICES MEGA MENU */}
          {openMenu === 'services' && (
            <div className="max-w-7xl mx-auto px-8 py-7 grid grid-cols-12 gap-8">
              <div className="col-span-4 border-r border-[#202923]/10 pr-6 space-y-1">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-[#68736D] px-3 pb-2">
                  Service Divisions
                </div>
                {MEGA_MENU_CATEGORIES.map((cat) => {
                  const isActive = cat.id === activeCategory.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onMouseEnter={() => setActiveMegaCatId(cat.id)}
                      onFocus={() => setActiveMegaCatId(cat.id)}
                      onClick={() => setActiveMegaCatId(cat.id)}
                      className={`w-full flex items-center justify-between px-3.5 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer text-left ${
                        isActive
                          ? 'bg-[#07583F] text-[#FAFAF7]'
                          : 'text-[#202923] hover:bg-[#F2F3EF]'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <ChevronRight
                        className={`w-4 h-4 ${isActive ? 'text-[#B9D9C8]' : 'text-[#68736D]'}`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="col-span-8 grid grid-cols-12 gap-6 items-start">
                <div className="col-span-7 space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-[#202923]">
                      {activeCategory.heading}
                    </h3>
                    <p className="text-sm text-[#68736D] mt-1 leading-relaxed">
                      {activeCategory.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-1 pt-1">
                    {activeCategory.links.map((link) => (
                      <button
                        key={link.slug}
                        type="button"
                        onClick={() => handleLinkSelect(link)}
                        className="group flex items-center justify-between px-3 py-2 rounded-lg hover:bg-[#F2F3EF] text-left transition-colors cursor-pointer"
                      >
                        <span className="text-sm font-medium text-[#202923] group-hover:text-[#07583F]">
                          {link.label}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#68736D] group-hover:text-[#07583F] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleLinkSelect({
                          label: activeCategory.exploreLabel,
                          slug: activeCategory.exploreHref,
                          summary: activeCategory.description,
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#07583F] hover:text-[#137451] cursor-pointer"
                    >
                      <span>{activeCategory.exploreLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="col-span-5">
                  <div className="rounded-lg overflow-hidden border border-[#202923]/10 bg-[#F2F3EF] aspect-[4/3]">
                    <img
                      src={activeCategory.image}
                      alt={activeCategory.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-[11px] text-[#68736D] mt-2 leading-snug">
                    Licensed Class B Design-Build · {MVP_COMPANY.licenseNumber}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 2. PROJECTS MEGA MENU */}
          {openMenu === 'projects' && (
            <div className="max-w-7xl mx-auto px-8 py-7 grid grid-cols-12 gap-8 items-start">
              <div className="col-span-4 border-r border-[#202923]/10 pr-6 space-y-3">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-[#68736D]">
                  Featured Work
                </div>
                <div className="rounded-lg overflow-hidden border border-[#202923]/10 aspect-[16/10] bg-[#F2F3EF]">
                  <img
                    src={PORTFOLIO_PROJECTS[0].image}
                    alt={PORTFOLIO_PROJECTS[0].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#202923]">
                    {PORTFOLIO_PROJECTS[0].title}
                  </div>
                  <p className="text-xs text-[#68736D] mt-1 leading-relaxed">
                    Over 3,000 residential projects completed across Woodland Hills and Greater Los
                    Angeles.
                  </p>
                </div>
              </div>

              <div className="col-span-8 space-y-4">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-[#68736D]">
                  Browse Portfolio by Category
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {HEADER_DROPDOWNS.projects.map((item) => (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() => handleLinkSelect(item)}
                      className="group p-3.5 rounded-lg bg-white hover:bg-[#F2F3EF] border border-[#202923]/10 text-left transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-[#07583F]">{item.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#68736D] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <p className="text-xs text-[#68736D] mt-1 leading-snug">{item.summary}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 3. SERVICE AREAS MEGA MENU */}
          {openMenu === 'serviceAreas' && (
            <div className="max-w-7xl mx-auto px-8 py-7 grid grid-cols-12 gap-8 items-start">
              <div className="col-span-4 border-r border-[#202923]/10 pr-6 space-y-3">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#137451]">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Southern California Coverage</span>
                </div>
                <h3 className="text-xl font-semibold text-[#202923]">
                  Woodland Hills Headquarters &amp; Regional Teams
                </h3>
                <p className="text-xs text-[#68736D] leading-relaxed">
                  {MVP_COMPANY.office.street}, {MVP_COMPANY.office.cityStateZip}. Full permitting
                  and job-site supervision across eight Southern California regions.
                </p>
                <a
                  href="#service-areas"
                  onClick={() => setOpenMenu(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#07583F] hover:underline pt-1"
                >
                  <span>Jump to Service Area Directory</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="col-span-8 grid grid-cols-2 gap-3">
                {HEADER_DROPDOWNS.serviceAreas.map((area) => (
                  <button
                    key={area.slug}
                    type="button"
                    onClick={() => handleLinkSelect(area)}
                    className="group p-3 rounded-lg bg-white hover:bg-[#F2F3EF] border border-[#202923]/10 text-left transition-colors cursor-pointer flex items-start gap-2.5"
                  >
                    <MapPin className="w-4 h-4 text-[#07583F] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-[#202923] group-hover:text-[#07583F]">
                        {area.label}
                      </div>
                      <p className="text-xs text-[#68736D] mt-0.5 leading-snug">{area.summary}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 4. ABOUT MEGA MENU */}
          {openMenu === 'about' && (
            <div className="max-w-7xl mx-auto px-8 py-7 grid grid-cols-12 gap-8 items-start">
              <div className="col-span-4 border-r border-[#202923]/10 pr-6 space-y-3">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#137451]">
                  <Award className="w-3.5 h-3.5" />
                  <span>18+ Years · 3,000+ Projects</span>
                </div>
                <h3 className="text-xl font-semibold text-[#202923]">
                  Led by Mike Vatury &amp; Built on Accountability
                </h3>
                <p className="text-xs text-[#68736D] leading-relaxed">
                  2024 Inc. 5000 Honoree (#371 Overall, #21 in Construction). California CSLB
                  #1009142 Class B General Building Contractor.
                </p>
              </div>

              <div className="col-span-8 grid grid-cols-2 gap-3">
                {HEADER_DROPDOWNS.about.map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => handleLinkSelect(item)}
                    className="group p-3 rounded-lg bg-white hover:bg-[#F2F3EF] border border-[#202923]/10 text-left transition-colors cursor-pointer"
                  >
                    <div className="text-sm font-semibold text-[#07583F]">{item.label}</div>
                    <p className="text-xs text-[#68736D] mt-0.5 leading-snug">{item.summary}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 5. RESOURCES MEGA MENU */}
          {openMenu === 'resources' && (
            <div className="max-w-7xl mx-auto px-8 py-7 grid grid-cols-12 gap-8 items-start">
              <div className="col-span-4 border-r border-[#202923]/10 pr-6 space-y-3">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#137451]">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Homeowner Planning Library</span>
                </div>
                <h3 className="text-xl font-semibold text-[#202923]">
                  Practical Guides on Permits, Budgets &amp; Timelines
                </h3>
                <p className="text-xs text-[#68736D] leading-relaxed">
                  Clear answers to help Southern California homeowners prepare for roofing,
                  electrical, ADU, and remodeling projects.
                </p>
              </div>

              <div className="col-span-8 grid grid-cols-2 gap-3">
                {HEADER_DROPDOWNS.resources.map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => handleLinkSelect(item)}
                    className="group p-3 rounded-lg bg-white hover:bg-[#F2F3EF] border border-[#202923]/10 text-left transition-colors cursor-pointer"
                  >
                    <div className="text-sm font-semibold text-[#07583F]">{item.label}</div>
                    <p className="text-xs text-[#68736D] mt-0.5 leading-snug">{item.summary}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* REFINED MOBILE NAVIGATION DRAWER                                    */}
      {/* =================================================================== */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAFAF7] text-[#202923] border-b border-[#202923]/15 max-h-[82vh] overflow-y-auto px-4 py-4 space-y-3 shadow-2xl">
          {/* Primary Services Accordion */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold uppercase tracking-widest text-[#68736D] px-1">
              Services
            </div>
            {MEGA_MENU_CATEGORIES.map((cat) => {
              const expanded = mobileSection === cat.id;
              return (
                <div
                  key={cat.id}
                  className="border border-[#202923]/12 rounded-lg bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setMobileSection(expanded ? null : cat.id)}
                    className="w-full flex items-center justify-between px-3.5 py-3 text-sm font-semibold text-[#202923] cursor-pointer"
                  >
                    <span>{cat.name}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#07583F] transition-transform ${
                        expanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {expanded && (
                    <div className="px-3.5 pb-3 pt-1.5 space-y-1 border-t border-[#202923]/10 bg-[#F2F3EF]/60">
                      {cat.links.map((link) => (
                        <button
                          key={link.slug}
                          type="button"
                          onClick={() => handleLinkSelect(link)}
                          className="block w-full text-left py-2 text-xs font-medium text-[#202923] hover:text-[#07583F] cursor-pointer"
                        >
                          {link.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* 2-Column Compact Secondary Navigation */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#202923]/10">
            <a
              href="#portfolio"
              onClick={() => setMobileOpen(false)}
              className="px-3.5 py-2.5 rounded-lg bg-[#F2F3EF] text-xs font-semibold text-[#202923] flex items-center justify-between"
            >
              <span>Projects</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#07583F]" />
            </a>
            <a
              href="#service-areas"
              onClick={() => setMobileOpen(false)}
              className="px-3.5 py-2.5 rounded-lg bg-[#F2F3EF] text-xs font-semibold text-[#202923] flex items-center justify-between"
            >
              <span>Service Areas</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#07583F]" />
            </a>
            <a
              href="#why-mvp"
              onClick={() => setMobileOpen(false)}
              className="px-3.5 py-2.5 rounded-lg bg-[#F2F3EF] text-xs font-semibold text-[#202923] flex items-center justify-between"
            >
              <span>About MVP</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#07583F]" />
            </a>
            <a
              href="#faq"
              onClick={() => setMobileOpen(false)}
              className="px-3.5 py-2.5 rounded-lg bg-[#F2F3EF] text-xs font-semibold text-[#202923] flex items-center justify-between"
            >
              <span>Resources</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#07583F]" />
            </a>
          </div>

          <div className="pt-1 flex gap-2">
            <a
              href={MVP_COMPANY.phoneHref}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-[#07583F] text-xs font-semibold text-[#07583F]"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{MVP_COMPANY.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEstimate('Roofing Services');
              }}
              className="flex-1 py-2.5 rounded-lg bg-[#07583F] text-[#FAFAF7] text-xs font-semibold cursor-pointer"
            >
              Request Estimate
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
