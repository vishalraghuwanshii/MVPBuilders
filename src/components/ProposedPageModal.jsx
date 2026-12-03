'use client';

import React, { useEffect } from 'react';
import { X, ArrowRight, FolderKanban, Phone } from 'lucide-react';
import { MVP_COMPANY } from '../data/mvpData.js';

export default function ProposedPageModal({ page, onClose, onRequestEstimate }) {
  useEffect(() => {
    if (!page) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [page, onClose]);

  if (!page) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="proposed-page-title"
    >
      <div
        className="w-full max-w-lg rounded-xl bg-[#FAFAF7] text-[#202923] shadow-2xl border border-[#07583F]/15 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#063B2F] px-6 py-4 text-[#FAFAF7] flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-medium text-[#B9D9C8]">
            <FolderKanban className="w-4 h-4" />
            <span>Proposed Full-Site Page Preview</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close page preview"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <div className="text-xs font-mono text-[#137451] bg-[#EDF5F2] inline-block px-2.5 py-1 rounded border border-[#B9D9C8]">
              mvp-builders.com{page.slug}
            </div>
            <h3 id="proposed-page-title" className="text-xl font-semibold text-[#202923] mt-3">
              {page.label}
            </h3>
            {page.summary && (
              <p className="text-sm text-[#68736D] mt-2 leading-relaxed">{page.summary}</p>
            )}
          </div>

          <div className="rounded-lg bg-[#F2F3EF] border border-[#202923]/10 p-4 text-xs text-[#202923] space-y-1.5">
            <div className="font-semibold text-[#07583F]">Planned Full-Build Contents</div>
            <p className="text-[#68736D] leading-relaxed">
              In the complete site build, this dedicated page will feature detailed scope
              specifications, local California permitting notes, completed project photos, and a
              direct consultation form tailored to {page.label}.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <a
              href={MVP_COMPANY.phoneHref}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#07583F] hover:underline"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{MVP_COMPANY.phoneDisplay}</span>
            </a>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-[#202923]/15 text-xs font-semibold text-[#202923] hover:bg-[#F2F3EF] cursor-pointer"
              >
                Back to Homepage
              </button>
              <button
                type="button"
                onClick={() => {
                  const label = page.label;
                  onClose();
                  onRequestEstimate(label);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#07583F] hover:bg-[#063B2F] text-[#FAFAF7] text-xs font-semibold cursor-pointer transition-colors"
              >
                <span>Request Estimate</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
