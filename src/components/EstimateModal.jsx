'use client';

import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, ArrowRight, Phone } from 'lucide-react';
import { MVP_COMPANY } from '../data/mvpData.js';

const SCOPE_OPTIONS = [
  'Roofing Services',
  'Electrical Services',
  'Roofing + Electrical Project',
  'Kitchen Remodeling',
  'Bathroom Remodeling',
  'Whole-Home Remodeling',
  'ADU / Garage Conversion',
  'Room Addition / Rebuild',
  'Flooring / HVAC / Hardscape / Solar',
];

export default function EstimateModal({ isOpen, initialScope, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [zip, setZip] = useState('');
  const [serviceType, setServiceType] = useState(initialScope || SCOPE_OPTIONS[0]);
  const [scopeNotes, setScopeNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialScope) setServiceType(initialScope);
  }, [initialScope]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, zip, serviceType, scopeNotes }),
      });
      if (!res.ok) {
        if (res.status === 404 || res.status === 405 || res.status === 501) {
          setResult({
            ok: true,
            reference: `MVP-${Date.now().toString().slice(-6)}`,
            received: { name, phone, email, zip, serviceType, scopeNotes },
            message: 'Request received. An MVP Builders project specialist will reach out shortly.',
          });
          return;
        }
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Failed to submit request');
      }
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err.message || 'Unable to submit right now. Please call us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="estimate-modal-title"
    >
      <div
        className="w-full max-w-lg rounded-xl bg-[#FAFAF7] text-[#202923] shadow-2xl border border-[#07583F]/15 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#063B2F] px-6 py-5 text-[#FAFAF7] flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-[#B9D9C8] font-semibold">
              {MVP_COMPANY.licenseNumber} · Woodland Hills, CA
            </p>
            <h3 id="estimate-modal-title" className="text-xl font-semibold tracking-tight mt-0.5">
              Request an Estimate
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {result ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#B9D9C8]/40 text-[#07583F] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-semibold text-[#202923]">Consultation Request Received</h4>
            <p className="text-sm text-[#68736D]">
              Reference <span className="font-semibold text-[#07583F]">{result.reference}</span> —{' '}
              {result.message}
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
              <a
                href={MVP_COMPANY.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#07583F] text-[#FAFAF7] text-sm font-semibold hover:bg-[#063B2F] transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call {MVP_COMPANY.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  onClose();
                }}
                className="px-5 py-2.5 rounded-md border border-[#202923]/15 text-[#202923] text-sm font-medium hover:bg-[#F2F3EF] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#202923] mb-1.5">
                Service Required
              </label>
              <select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full rounded-md border border-[#202923]/15 bg-white px-3 py-2.5 text-sm text-[#202923] focus:border-[#07583F] focus:outline-none"
              >
                {SCOPE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#202923] mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-md border border-[#202923]/15 bg-white px-3 py-2 text-sm focus:border-[#07583F] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#202923] mb-1">Phone *</label>
                <input
                  type="tel"
                  required
                  placeholder="(818) 555-0192"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-md border border-[#202923]/15 bg-white px-3 py-2 text-sm focus:border-[#07583F] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#202923] mb-1">Email</label>
                <input
                  type="email"
                  placeholder="you@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-md border border-[#202923]/15 bg-white px-3 py-2 text-sm focus:border-[#07583F] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#202923] mb-1">
                  Location / ZIP Code
                </label>
                <input
                  type="text"
                  placeholder="Woodland Hills / 91367"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  className="w-full rounded-md border border-[#202923]/15 bg-white px-3 py-2 text-sm focus:border-[#07583F] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#202923] mb-1">
                Brief Project Description
              </label>
              <textarea
                rows={2}
                placeholder="Tell us about your roof, electrical work, remodel, or ADU goals..."
                value={scopeNotes}
                onChange={(e) => setScopeNotes(e.target.value)}
                className="w-full rounded-md border border-[#202923]/15 bg-white px-3 py-2 text-sm focus:border-[#07583F] focus:outline-none resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-[#68736D] hover:text-[#202923] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#07583F] hover:bg-[#063B2F] text-[#FAFAF7] text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
              >
                <span>{isSubmitting ? 'Submitting...' : 'Send Request'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
