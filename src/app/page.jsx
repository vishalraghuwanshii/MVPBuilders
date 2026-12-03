'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  Check,
  CheckCircle2,
} from 'lucide-react';
import Header from '../components/Header.jsx';
import EstimateModal from '../components/EstimateModal.jsx';
import ProposedPageModal from '../components/ProposedPageModal.jsx';
import {
  MVP_COMPANY,
  TRUST_ITEMS,
  PRIORITY_SERVICES,
  SECONDARY_SERVICES,
  PORTFOLIO_PROJECTS,
  PROCESS_STEPS,
  VERIFIED_TESTIMONIALS,
  HEADER_DROPDOWNS,
  FAQ_ITEMS,
} from '../data/mvpData.js';

export default function HomePage() {
  const [estimateModal, setEstimateModal] = useState({ open: false, scope: '' });
  const [proposedPage, setProposedPage] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  // Consultation inline form state
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: 'Roofing Services',
    zip: '',
    scopeNotes: '',
  });
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formResult, setFormResult] = useState(null);
  const [formError, setFormError] = useState('');

  const openEstimate = (scope = 'Roofing Services') => {
    setEstimateModal({ open: true, scope });
  };

  const handleInlineSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setFormSubmitting(true);
    try {
      const res = await fetch('/api/estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });
      if (!res.ok) {
        if (res.status === 404 || res.status === 405 || res.status === 501) {
          setFormResult({
            ok: true,
            reference: `MVP-${Date.now().toString().slice(-6)}`,
            received: formState,
            message: 'Request received. An MVP Builders project specialist will reach out shortly.',
          });
          return;
        }
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Could not submit inquiry.');
      }
      const data = await res.json();
      setFormResult(data);
    } catch (err) {
      setFormError(err.message || 'Unable to submit right now. Please call (844) 687-8400.');
    } finally {
      setFormSubmitting(false);
    }
  };

  const featuredProject = PORTFOLIO_PROJECTS[0];
  const supportingProjects = PORTFOLIO_PROJECTS.slice(1);

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#202923] flex flex-col">
      <Header
        onOpenEstimate={openEstimate}
        onOpenProposedPage={(page) => setProposedPage(page)}
      />

      <main className="flex-1">
        {/* ================================================================= */}
        {/* 1. ARCHITECTURAL HERO (NO CONTACT FORM)                           */}
        {/* ================================================================= */}
        <section className="relative bg-[#063B2F] text-[#FAFAF7] overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/images/roofing-twilight.jpg"
              alt="Residential architectural roof and exterior craftsmanship by MVP Builders"
              className="w-full h-full object-cover object-center"
            />
            {/* Multi-stop architectural scrim: readable left & mobile bottom, clear home visibility on right */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#042920]/90 via-[#063B2F]/68 to-[#042920]/90 lg:bg-gradient-to-r lg:from-[#042920]/92 lg:via-[#063B2F]/70 lg:to-[#042920]/35" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 pt-12 pb-14 sm:py-20 lg:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
              {/* Left Editorial Copy & Actions */}
              <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#B9D9C8]">
                  <span>Woodland Hills &amp; Greater Los Angeles</span>
                  <span className="hidden sm:inline" aria-hidden="true">·</span>
                  <span>{MVP_COMPANY.licenseNumber}</span>
                </div>

                <h1 className="font-editorial text-[34px] sm:text-5xl lg:text-[58px] font-semibold leading-[1.08] tracking-tight text-[#FAFAF7]">
                  Better homes start with better building.
                </h1>

                <p className="text-sm sm:text-lg text-[#FAFAF7]/90 max-w-xl leading-relaxed font-normal">
                  Focused roofing and residential electrical work alongside complete design-build
                  remodeling, kitchens, bathrooms, ADUs, and home additions.
                </p>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openEstimate('Roofing Services')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#137451] hover:bg-[#07583F] text-[#FAFAF7] text-sm font-semibold transition-colors cursor-pointer shadow-sm"
                  >
                    <span>Request an Estimate</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#portfolio"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-md border border-[#FAFAF7]/45 bg-[#063B2F]/40 hover:bg-[#FAFAF7]/10 text-[#FAFAF7] text-sm font-semibold transition-colors"
                  >
                    View Past Projects
                  </a>
                </div>
              </div>

              {/* Right Architectural Credential & Division Summary (No Form) */}
              <div className="lg:col-span-5 lg:justify-self-end w-full">
                <div className="rounded-xl bg-[#063B2F]/80 backdrop-blur-md border border-white/15 p-5 sm:p-6 space-y-5">
                  <div className="grid grid-cols-3 gap-3 sm:gap-5 border-b border-white/15 pb-4">
                    <div>
                      <div className="text-xl sm:text-2xl font-semibold text-[#FAFAF7]">18+</div>
                      <div className="text-[11px] text-[#B9D9C8] mt-0.5">Years Exp.</div>
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl font-semibold text-[#FAFAF7]">3,000+</div>
                      <div className="text-[11px] text-[#B9D9C8] mt-0.5">Projects</div>
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl font-semibold text-[#FAFAF7]">5.0 / 5</div>
                      <div className="text-[11px] text-[#B9D9C8] mt-0.5">Houzz Rating</div>
                    </div>
                  </div>

                  <div className="space-y-2.5 text-xs sm:text-sm">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-semibold text-[#FAFAF7]">01 · Roofing</span>
                      <span className="text-[#B9D9C8] text-xs">Repairs &amp; Full Replacements</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-semibold text-[#FAFAF7]">02 · Electrical</span>
                      <span className="text-[#B9D9C8] text-xs">Residential Wiring &amp; Install</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-semibold text-[#FAFAF7]">03 · Design-Build</span>
                      <span className="text-[#B9D9C8] text-xs">Remodels, ADUs &amp; Additions</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/15">
                    <a
                      href={MVP_COMPANY.links.inc}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-[#FAFAF7]/85 hover:text-[#B9D9C8] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>{MVP_COMPANY.incBadge}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 2. TRUST STRIP                                                    */}
        {/* ================================================================= */}
        <section className="border-b border-[#202923]/10 bg-[#FAFAF7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {TRUST_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                className="group block"
              >
                <div className="text-sm font-semibold text-[#07583F] group-hover:text-[#137451] transition-colors">
                  {item.label}
                </div>
                <div className="text-xs text-[#68736D] mt-0.5">{item.detail}</div>
              </a>
            ))}
          </div>
        </section>

        {/* ================================================================= */}
        {/* 3. PRIORITY SERVICES: ROOFING & ELECTRICAL                        */}
        {/* ================================================================= */}
        <section id="services" className="py-16 sm:py-24 bg-[#FAFAF7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#137451]">
                Core Trade Focus
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#202923] mt-2 leading-tight">
                Roofing &amp; Electrical Work, Backed by Full Design-Build Capability.
              </h2>
              <p className="text-sm sm:text-base text-[#68736D] mt-3 leading-relaxed">
                Homeowners come to MVP Builders when they want essential structural trades—roofing
                and electrical—handled with the same discipline as a full custom remodel.
              </p>
            </div>

            {/* Asymmetric Featured Pair: Roofing & Electrical */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {PRIORITY_SERVICES.map((srv) => (
                <article
                  key={srv.id}
                  className="bg-white border border-[#202923]/10 rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden bg-[#F2F3EF]">
                      <img
                        src={srv.image}
                        alt={srv.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6 sm:p-8 space-y-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-[#137451]">
                          {srv.subtitle}
                        </p>
                        <h3 className="font-editorial text-2xl font-semibold text-[#202923] mt-1">
                          {srv.title}
                        </h3>
                      </div>
                      <p className="text-sm text-[#68736D] leading-relaxed">{srv.description}</p>
                      <ul className="space-y-2 pt-1">
                        {srv.bullets.map((b) => (
                          <li key={b} className="flex items-center gap-2.5 text-sm text-[#202923]">
                            <Check className="w-4 h-4 text-[#137451] shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2 flex items-center justify-between border-t border-[#202923]/8">
                    <button
                      type="button"
                      onClick={() =>
                        setProposedPage({
                          label: srv.title,
                          slug: srv.slug,
                          summary: srv.description,
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#07583F] hover:text-[#137451] cursor-pointer"
                    >
                      <span>Explore {srv.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openEstimate(srv.title)}
                      className="text-xs font-semibold text-[#68736D] hover:text-[#202923] cursor-pointer"
                    >
                      Request Quote
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Full Residential Remodeling & Design-Build Capabilities */}
            <div className="pt-4 border-t border-[#202923]/10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#202923]">
                    Complete Residential Design-Build Services
                  </h3>
                  <p className="text-sm text-[#68736D] mt-1">
                    One licensed California contractor for interior renovations, ADUs, additions,
                    and exterior improvements.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {SECONDARY_SERVICES.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() =>
                      setProposedPage({
                        label: item.title,
                        slug: item.slug,
                        summary: item.description,
                      })
                    }
                    className="group text-left bg-[#F2F3EF] hover:bg-white border border-[#202923]/10 rounded-lg overflow-hidden transition-colors cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[4/3] overflow-hidden bg-[#202923]/5">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      </div>
                      <div className="p-5">
                        <h4 className="text-base font-semibold text-[#202923] group-hover:text-[#07583F]">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#68736D] mt-1.5 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-4 text-xs font-semibold text-[#07583F] inline-flex items-center gap-1">
                      <span>View Service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 4. PROJECT PORTFOLIO (Asymmetric Featured + Supporting Tiles)     */}
        {/* ================================================================= */}
        <section id="portfolio" className="py-16 sm:py-24 bg-[#F2F3EF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#137451]">
                  Portfolio
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#202923] mt-1.5">
                  Recent Residential Work Across Southern California
                </h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  setProposedPage({
                    label: 'All Projects',
                    slug: '/projects',
                    summary: 'Full project gallery organized by roofing, kitchens, bathrooms, ADUs, and additions.',
                  })
                }
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#07583F] hover:text-[#137451] cursor-pointer self-start sm:self-auto"
              >
                <span>Explore All Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Large Featured Project */}
              <article className="lg:col-span-7 bg-[#FAFAF7] border border-[#202923]/10 rounded-xl overflow-hidden flex flex-col justify-between">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={featuredProject.image}
                    alt={featuredProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1.5 max-w-lg">
                    <div className="text-xs font-semibold text-[#137451]">
                      {featuredProject.category} · {featuredProject.location}
                    </div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#202923]">
                      {featuredProject.title}
                    </h3>
                    <p className="text-sm text-[#68736D] leading-relaxed">
                      {featuredProject.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setProposedPage({
                        label: featuredProject.title,
                        slug: featuredProject.slug,
                        summary: featuredProject.summary,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#07583F] hover:underline shrink-0 cursor-pointer"
                  >
                    <span>View project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>

              {/* 3 Supporting Project Rows */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                {supportingProjects.map((proj) => (
                  <article
                    key={proj.title}
                    className="bg-[#FAFAF7] border border-[#202923]/10 rounded-xl p-4 flex gap-4 items-center flex-1"
                  >
                    <div className="w-28 sm:w-32 aspect-square rounded-lg overflow-hidden shrink-0 bg-[#F2F3EF]">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <div className="text-[11px] font-semibold text-[#137451]">
                        {proj.category} · {proj.location}
                      </div>
                      <h3 className="text-sm sm:text-base font-semibold text-[#202923] leading-snug">
                        {proj.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          setProposedPage({
                            label: proj.title,
                            slug: proj.slug,
                            summary: proj.summary,
                          })
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#07583F] hover:underline pt-1 cursor-pointer"
                      >
                        <span>View project</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 5. WHY CHOOSE MVP BUILDERS                                        */}
        {/* ================================================================= */}
        <section id="why-mvp" className="py-16 sm:py-24 bg-[#063B2F] text-[#FAFAF7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B9D9C8]">
                  Why Homeowners Choose MVP Builders
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight">
                  Built on Realistic Budgets, Clear Schedules, and Direct Accountability.
                </h2>
                <blockquote className="pt-4 border-t border-white/15 space-y-2">
                  <p className="font-quote-serif italic text-2xl sm:text-3xl text-[#FAFAF7]/95 leading-snug">
                    {MVP_COMPANY.quote.text}
                  </p>
                  <footer className="text-xs text-[#B9D9C8]">{MVP_COMPANY.quote.attribution}</footer>
                </blockquote>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  {
                    title: 'Over 18 Years & 3,000+ Projects',
                    desc: 'Decades of residential remodeling, roofing, electrical, and structural construction across Southern California.',
                  },
                  {
                    title: 'On-Budget & On-Schedule Discipline',
                    desc: 'Detailed written estimates before construction starts, reducing surprises once work is underway.',
                  },
                  {
                    title: 'Cloud Project Management Portal',
                    desc: 'Clients can follow project milestones, inspection status, and team updates online throughout the build.',
                  },
                  {
                    title: 'Licensed & Nationally Recognized',
                    desc: 'California CSLB #1009142, 5.0 Houzz rating, and 2024 Inc. 5000 recognition (#371 overall).',
                  },
                ].map((point) => (
                  <div key={point.title} className="border-t border-white/20 pt-4 space-y-1.5">
                    <h3 className="text-base font-semibold text-[#FAFAF7]">{point.title}</h3>
                    <p className="text-xs sm:text-sm text-[#FAFAF7]/80 leading-relaxed">
                      {point.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 6. OUR 5-STEP PROCESS                                             */}
        {/* ================================================================= */}
        <section id="process" className="py-16 sm:py-24 bg-[#FAFAF7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#137451]">
                Our Process
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#202923] mt-1.5">
                Five Clear Steps From Consultation to Completion
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 border-t border-[#202923]/12 pt-8">
              {PROCESS_STEPS.map((item) => (
                <div key={item.step} className="space-y-2">
                  <div className="text-xs font-bold tracking-widest text-[#137451]">
                    STEP {item.step}
                  </div>
                  <h3 className="text-base font-semibold text-[#202923]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#68736D] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 7. VERIFIED CLIENT TESTIMONIALS                                   */}
        {/* ================================================================= */}
        <section id="testimonials" className="py-16 sm:py-24 bg-[#F2F3EF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#137451]">
                  Client Reviews
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#202923] mt-1.5">
                  What Homeowners Say About Working With MVP Builders
                </h2>
              </div>
              <a
                href={MVP_COMPANY.links.houzz}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#07583F] hover:underline"
              >
                <span>Read Verified Reviews on Houzz</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {VERIFIED_TESTIMONIALS.map((t) => (
                <blockquote
                  key={t.author}
                  className="bg-[#FAFAF7] border border-[#202923]/10 rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-5"
                >
                  <p className="text-sm text-[#202923] leading-relaxed">“{t.quote}”</p>
                  <footer className="pt-4 border-t border-[#202923]/10">
                    <div className="text-sm font-semibold text-[#202923]">{t.author}</div>
                    <div className="text-xs text-[#68736D] mt-0.5">
                      {t.project} · {t.source}
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 8. SERVICE AREAS + FAQ                                            */}
        {/* ================================================================= */}
        <section id="service-areas" className="py-16 sm:py-24 bg-[#FAFAF7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Confirmed Regional Coverage */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#137451]">
                  Service Areas
                </p>
                <h2 className="font-editorial text-3xl font-semibold text-[#202923] mt-1.5">
                  Serving Southern California Homeowners
                </h2>
                <p className="text-sm text-[#68736D] mt-2 leading-relaxed">
                  Based in Woodland Hills, our crews serve residential remodeling, roofing, and
                  electrical clients across eight surrounding regions.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {HEADER_DROPDOWNS.serviceAreas.map((region) => (
                  <button
                    key={region.slug}
                    type="button"
                    onClick={() => setProposedPage(region)}
                    className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#F2F3EF] hover:bg-[#B9D9C8]/45 border border-[#202923]/10 text-left text-xs font-semibold text-[#202923] transition-colors cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#07583F] shrink-0" />
                    <span>{region.label}</span>
                  </button>
                ))}
              </div>

              <div className="pt-3 text-xs text-[#68736D]">
                <strong className="text-[#202923]">Woodland Hills Office:</strong>{' '}
                {MVP_COMPANY.office.street}, {MVP_COMPANY.office.cityStateZip}
              </div>
            </div>

            {/* FAQ Accordion */}
            <div id="faq" className="lg:col-span-7 space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#137451]">
                  Frequently Asked Questions
                </p>
                <h2 className="font-editorial text-3xl font-semibold text-[#202923] mt-1.5">
                  Permits, Schedules &amp; Working With Our Team
                </h2>
              </div>

              <div className="divide-y divide-[#202923]/12 border-t border-b border-[#202923]/12">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q} className="py-4">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="text-sm sm:text-base font-semibold text-[#202923]">
                          {item.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#07583F] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2.5 text-sm text-[#68736D] leading-relaxed">{item.a}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 9. FINAL CONSULTATION CTA                                         */}
        {/* ================================================================= */}
        <section id="contact" className="py-16 sm:py-24 bg-[#F2F3EF] border-t border-[#202923]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#137451]">
                Start Your Project
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#202923] leading-tight">
                Let’s talk about your next project.
              </h2>
              <p className="text-sm sm:text-base text-[#68736D] leading-relaxed">
                Share a few details about your roofing, electrical, or remodeling scope. Our team
                will follow up to schedule an on-site evaluation and prepare a clear written
                estimate.
              </p>

              <div className="pt-3 space-y-2.5 text-sm text-[#202923]">
                <a
                  href={MVP_COMPANY.phoneHref}
                  className="flex items-center gap-2.5 font-semibold text-[#07583F] hover:underline"
                >
                  <Phone className="w-4 h-4" />
                  <span>{MVP_COMPANY.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${MVP_COMPANY.email}`}
                  className="flex items-center gap-2.5 text-[#68736D] hover:text-[#202923]"
                >
                  <Mail className="w-4 h-4" />
                  <span>{MVP_COMPANY.email}</span>
                </a>
                <div className="flex items-center gap-2.5 text-[#68736D]">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>
                    {MVP_COMPANY.office.street}, {MVP_COMPANY.office.cityStateZip}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#FAFAF7] border border-[#202923]/10 rounded-xl p-6 sm:p-8 shadow-sm">
              {formResult ? (
                <div className="py-8 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#07583F] mx-auto" />
                  <h3 className="text-xl font-semibold text-[#202923]">
                    Thank you — inquiry received
                  </h3>
                  <p className="text-sm text-[#68736D]">
                    Reference{' '}
                    <span className="font-semibold text-[#07583F]">{formResult.reference}</span> —{' '}
                    {formResult.message}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormResult(null);
                      setFormState({
                        name: '',
                        email: '',
                        phone: '',
                        serviceType: 'Roofing Services',
                        zip: '',
                        scopeNotes: '',
                      });
                    }}
                    className="mt-2 px-5 py-2 rounded-md border border-[#202923]/15 text-xs font-semibold text-[#202923] hover:bg-[#F2F3EF] cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInlineSubmit} className="space-y-4">
                  {formError && (
                    <div className="p-3 rounded-md bg-red-50 border border-red-200 text-xs text-red-700">
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#202923] mb-1">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your full name"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full rounded-md border border-[#202923]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#07583F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#202923] mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        placeholder="you@example.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full rounded-md border border-[#202923]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#07583F] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#202923] mb-1">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="(818) 555-0192"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className="w-full rounded-md border border-[#202923]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#07583F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#202923] mb-1">
                        Service Required
                      </label>
                      <select
                        value={formState.serviceType}
                        onChange={(e) =>
                          setFormState({ ...formState, serviceType: e.target.value })
                        }
                        className="w-full rounded-md border border-[#202923]/15 bg-white px-3 py-2.5 text-sm focus:border-[#07583F] focus:outline-none"
                      >
                        <option>Roofing Services</option>
                        <option>Electrical Services</option>
                        <option>Roofing + Electrical Project</option>
                        <option>Kitchen Remodeling</option>
                        <option>Bathroom Remodeling</option>
                        <option>Whole-Home Remodeling</option>
                        <option>ADU / Garage Conversion</option>
                        <option>Room Addition / Rebuild</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#202923] mb-1">
                        Location / ZIP
                      </label>
                      <input
                        type="text"
                        placeholder="91367"
                        value={formState.zip}
                        onChange={(e) => setFormState({ ...formState, zip: e.target.value })}
                        className="w-full rounded-md border border-[#202923]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#07583F] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#202923] mb-1">
                      Brief Project Description
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Describe what you are planning, your property city, and preferred timing..."
                      value={formState.scopeNotes}
                      onChange={(e) => setFormState({ ...formState, scopeNotes: e.target.value })}
                      className="w-full rounded-md border border-[#202923]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#07583F] focus:outline-none resize-none"
                    />
                  </div>

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="text-xs text-[#68736D]">
                      Licensed California Contractor · {MVP_COMPANY.licenseNumber}
                    </span>
                    <button
                      type="submit"
                      disabled={formSubmitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#07583F] hover:bg-[#063B2F] text-[#FAFAF7] text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
                    >
                      <span>{formSubmitting ? 'Sending...' : 'Request Consultation'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* =================================================================== */}
      {/* 10. 5-COLUMN FOOTER (Structured 2-Col Mobile Grid + Transparent Logo) */}
      {/* =================================================================== */}
      <footer className="bg-[#063B2F] text-[#FAFAF7] pt-12 sm:pt-14 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-8 pb-10 border-b border-white/15">
            {/* Column 1: Company Info (Full Width on Mobile, 4 Cols on Desktop) */}
            <div className="col-span-2 lg:col-span-4 space-y-4 pb-6 lg:pb-0 border-b border-white/10 lg:border-b-0">
              <img
                src="/images/mvp-logo-light.png"
                alt="MVP Builders"
                className="h-11 sm:h-12 w-auto object-contain"
              />
              <p className="text-xs text-[#FAFAF7]/80 leading-relaxed max-w-xs">
                California design-build, roofing, electrical, and residential remodeling firm with
                18+ years of experience and over 3,000 completed projects.
              </p>
              <div className="space-y-1 text-xs text-[#FAFAF7]/90">
                <a href={MVP_COMPANY.phoneHref} className="font-semibold hover:text-[#B9D9C8] block">
                  {MVP_COMPANY.phoneDisplay}
                </a>
                <div>{MVP_COMPANY.email}</div>
                <div>
                  {MVP_COMPANY.office.street}, {MVP_COMPANY.office.cityStateZip}
                </div>
                <div className="text-[#B9D9C8] font-medium pt-0.5">{MVP_COMPANY.licenseFull}</div>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                <a
                  href={MVP_COMPANY.links.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded border border-white/20 text-[#FAFAF7] hover:bg-white/10 transition-colors"
                >
                  Facebook
                </a>
                <a
                  href={MVP_COMPANY.links.houzz}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded border border-white/20 text-[#FAFAF7] hover:bg-white/10 transition-colors"
                >
                  Houzz
                </a>
                <a
                  href={MVP_COMPANY.links.inc}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded border border-white/20 text-[#FAFAF7] hover:bg-white/10 transition-colors"
                >
                  Inc. 5000
                </a>
              </div>
            </div>

            {/* Column 2: Services */}
            <div className="col-span-1 lg:col-span-2 space-y-2.5">
              <h4 className="text-[11px] font-semibold uppercase tracking-widest text-[#B9D9C8]">
                Services
              </h4>
              <ul className="space-y-2 text-xs text-[#FAFAF7]/85">
                {[
                  { label: 'Roofing Services', slug: '/services/roofing' },
                  { label: 'Roof Repair & Replacement', slug: '/services/roof-replacement' },
                  { label: 'Electrical Services', slug: '/services/electrical' },
                  { label: 'Kitchen Remodeling', slug: '/services/kitchen-remodeling' },
                  { label: 'Bathroom Remodeling', slug: '/services/bathroom-remodeling' },
                  { label: 'ADUs & Conversions', slug: '/services/adu-construction' },
                  { label: 'Flooring, HVAC & Solar', slug: '/services/home-improvements' },
                ].map((item) => (
                  <li key={item.slug}>
                    <button
                      type="button"
                      onClick={() => setProposedPage(item)}
                      className="hover:text-white text-left cursor-pointer leading-snug"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Service Areas */}
            <div className="col-span-1 lg:col-span-2 space-y-2.5">
              <h4 className="text-[11px] font-semibold uppercase tracking-widest text-[#B9D9C8]">
                Service Areas
              </h4>
              <ul className="space-y-2 text-xs text-[#FAFAF7]/85">
                {HEADER_DROPDOWNS.serviceAreas.map((area) => (
                  <li key={area.slug}>
                    <button
                      type="button"
                      onClick={() => setProposedPage(area)}
                      className="hover:text-white text-left cursor-pointer leading-snug"
                    >
                      {area.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Company */}
            <div className="col-span-1 lg:col-span-2 space-y-2.5">
              <h4 className="text-[11px] font-semibold uppercase tracking-widest text-[#B9D9C8]">
                Company
              </h4>
              <ul className="space-y-2 text-xs text-[#FAFAF7]/85">
                {HEADER_DROPDOWNS.about.map((item) => (
                  <li key={item.slug}>
                    <button
                      type="button"
                      onClick={() => setProposedPage(item)}
                      className="hover:text-white text-left cursor-pointer leading-snug"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 5: Resources */}
            <div className="col-span-1 lg:col-span-2 space-y-2.5">
              <h4 className="text-[11px] font-semibold uppercase tracking-widest text-[#B9D9C8]">
                Resources
              </h4>
              <ul className="space-y-2 text-xs text-[#FAFAF7]/85">
                {HEADER_DROPDOWNS.resources.map((item) => (
                  <li key={item.slug}>
                    <button
                      type="button"
                      onClick={() => setProposedPage(item)}
                      className="hover:text-white text-left cursor-pointer leading-snug"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#FAFAF7]/70 text-center sm:text-left">
            <div>
              © {new Date().getFullYear()} MVP Builders. All rights reserved. {MVP_COMPANY.tagline}
            </div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setProposedPage({
                    label: 'Privacy Policy',
                    slug: '/privacy-policy',
                    summary: 'Homeowner inquiry privacy and data handling policy for MVP Builders.',
                  })
                }
                className="hover:text-white cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() =>
                  setProposedPage({
                    label: 'Terms of Service',
                    slug: '/terms-of-service',
                    summary: 'Website terms of use and contractor licensing disclosures.',
                  })
                }
                className="hover:text-white cursor-pointer"
              >
                Terms of Service
              </button>
              <span>{MVP_COMPANY.licenseNumber}</span>
            </div>
          </div>
        </div>
      </footer>

      <EstimateModal
        isOpen={estimateModal.open}
        initialScope={estimateModal.scope}
        onClose={() => setEstimateModal({ open: false, scope: '' })}
      />

      <ProposedPageModal
        page={proposedPage}
        onClose={() => setProposedPage(null)}
        onRequestEstimate={(scope) => openEstimate(scope)}
      />
    </div>
  );
}
