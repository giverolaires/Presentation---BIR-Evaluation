import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

interface PrototypePair {
  id: string;
  num: string;
  label: string;
  figureRef: string;
  heuristicsFixed: string;
  beforeImg: string;
  afterImg: string;
  beforeAlt: string;
  afterAlt: string;
  beforeSummary: string;
  afterSummary: string;
}

const PROTOTYPE_PAIRS: PrototypePair[] = [
  {
    id: 'hero',
    num: '01',
    label: 'Landing Hero',
    figureRef: 'Figs. 5–6',
    heuristicsFixed: 'H7 Efficiency · H8 Minimalism',
    beforeImg: '/assets/prototypes/hero_before.png',
    afterImg: '/assets/prototypes/hero_after.png',
    beforeAlt: 'Before: BIR Landing Page Hero Section without direct action buttons',
    afterAlt: 'After: Revised BIR Hero Section with direct service action buttons',
    beforeSummary: 'No direct service buttons above the fold.',
    afterSummary: 'Adds direct eServices, Deadlines & RDO buttons.',
  },
  {
    id: 'reminder',
    num: '02',
    label: 'Tax Reminder',
    figureRef: 'Figs. 7–8',
    heuristicsFixed: 'H1 Visibility · PST Clock · H9',
    beforeImg: '/assets/prototypes/reminder_before.png',
    afterImg: '/assets/prototypes/reminder_after.png',
    beforeAlt: 'Before: Truncated deadline text and image-based maintenance notice',
    afterAlt: 'After: Structured Tax Reminder, GMT+8 clock, and maintenance banner',
    beforeSummary: 'Truncated text & static outage banner.',
    afterSummary: 'Adds GMT+8 clock, full deadline & hotline CTA.',
  },
  {
    id: 'quicklinks',
    num: '03',
    label: 'Quick Links',
    figureRef: 'Figs. 9–10',
    heuristicsFixed: 'H4 Consistency · H8 Minimalism',
    beforeImg: '/assets/prototypes/quicklinks_before.png',
    afterImg: '/assets/prototypes/quicklinks_after.png',
    beforeAlt: 'Before: Unstructured Quick Links and crowded Republic Act banners',
    afterAlt: 'After: Uniform Quick Links grid and structured Republic Acts cards',
    beforeSummary: 'Plain list & crowded Republic Act banners.',
    afterSummary: 'Uniform icon cards & structured statutory cards.',
  },
  {
    id: 'whatsnew',
    num: '04',
    label: 'Legal Issuances',
    figureRef: 'Figs. 11–12',
    heuristicsFixed: 'H6 Recognition · H7 Efficiency',
    beforeImg: '/assets/prototypes/whatsnew_before.png',
    afterImg: '/assets/prototypes/whatsnew_after.png',
    beforeAlt: 'Before: Dense wall of What is New advisory links',
    afterAlt: 'After: Filterable Legal Issuances table with PDF downloads',
    beforeSummary: '18+ plain lines with vague "more" links.',
    afterSummary: 'Filterable table with Ref No., Date & PDF buttons.',
  },
  {
    id: 'eservices',
    num: '05',
    label: 'eServices',
    figureRef: 'Figs. 13–14',
    heuristicsFixed: 'H2 Real-World Match · H5',
    beforeImg: '/assets/prototypes/eservices_before.png',
    afterImg: '/assets/prototypes/eservices_after.png',
    beforeAlt: 'Before: Generic eServices cards with heavy banners',
    afterAlt: 'After: Categorized eServices cards with audience guides',
    beforeSummary: 'Vague "More" links & 4 contrast errors.',
    afterSummary: 'Category tabs, user guides & direct portal links.',
  },
  {
    id: 'efps',
    num: '06',
    label: 'eFPS Login',
    figureRef: 'Figs. 15–16',
    heuristicsFixed: 'H5 Prevention · Input Labels',
    beforeImg: '/assets/prototypes/efps_before.png',
    afterImg: '/assets/prototypes/efps_after.png',
    beforeAlt: 'Before: Legacy table-based eFPS login',
    afterAlt: 'After: Modern two-column accessible eFPS login',
    beforeSummary: 'Cramped legacy table & IE11 notice.',
    afterSummary: 'Clean 2-column layout with labeled TIN fields.',
  },
  {
    id: 'ebirforms',
    num: '07',
    label: 'eBIRForms',
    figureRef: 'Figs. 17–18',
    heuristicsFixed: 'H7 Efficiency · H10 Help',
    beforeImg: '/assets/prototypes/ebir_before.png',
    afterImg: '/assets/prototypes/ebir_after.png',
    beforeAlt: 'Before: Long unsearchable 51-row HTML table',
    afterAlt: 'After: Dual Offline/Online cards and searchable form table',
    beforeSummary: 'Unsearchable 51-row static HTML form list.',
    afterSummary: 'Offline/Online split cards, search & pagination.',
  },
  {
    id: 'orus',
    num: '08',
    label: 'ORUS Outage',
    figureRef: 'Figs. 19–20',
    heuristicsFixed: 'H9 Recovery · Perceivable',
    beforeImg: '/assets/prototypes/orus_before.png',
    afterImg: '/assets/prototypes/orus_after.png',
    beforeAlt: 'Before: Overlapping white text over BIR seal',
    afterAlt: 'After: Clean centered ORUS maintenance card with recovery buttons',
    beforeSummary: 'Overlapping text over seal; no exit links.',
    afterSummary: 'Centered status card with Refresh & Portal buttons.',
  },
  {
    id: 'error503',
    num: '09',
    label: 'Error 503',
    figureRef: 'Figs. 21–22',
    heuristicsFixed: 'H9 Recovery · Q43 (2.20)',
    beforeImg: '/assets/prototypes/error503_before.png',
    afterImg: '/assets/prototypes/error503_after.png',
    beforeAlt: 'Before: Raw Error 503 F5 server text dump',
    afterAlt: 'After: Plain-language outage screen with Try Again and Go Back',
    beforeSummary: 'Raw F5 firewall dump ("support ID...").',
    afterSummary: 'Plain-English message, Retry & Go Back buttons.',
  },
  {
    id: 'transparency',
    num: '10',
    label: 'Transparency Seal',
    figureRef: 'Figs. 23–24',
    heuristicsFixed: 'H8 Minimalism · Content',
    beforeImg: '/assets/prototypes/transparency_before.png',
    afterImg: '/assets/prototypes/transparency_after.png',
    beforeAlt: 'Before: Long plain list of Transparency Seal links',
    afterAlt: 'After: Structured card disclosures with direct PDF buttons',
    beforeSummary: 'Long plain list with tiny generic "More" links.',
    afterSummary: 'Scannable disclosure cards with direct PDF links.',
  },
  {
    id: 'careers',
    num: '11',
    label: 'BIR Careers',
    figureRef: 'Figs. 25–26',
    heuristicsFixed: 'WCAG Perceivable · H7',
    beforeImg: '/assets/prototypes/careers_before.png',
    afterImg: '/assets/prototypes/careers_after.png',
    beforeAlt: 'Before: Static image banners for vacant positions',
    afterAlt: 'After: Searchable job board with filters and CS Form 212',
    beforeSummary: 'Static image banners unreadable by screen readers.',
    afterSummary: 'Searchable job board with PDF notices & Apply CTA.',
  },
];

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function PrototypeShowcase() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [zoomedImg, setZoomedImg] = useState<{ src: string; title: string; alt: string } | null>(null);

  const active = PROTOTYPE_PAIRS[activeIdx] ?? PROTOTYPE_PAIRS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full min-h-0">
      {/* Left: Simple Screen List */}
      <aside className="lg:col-span-3 flex flex-col justify-between min-h-0 lg:pr-4 lg:border-r border-[#E2E8F0]">
        <div className="flex items-baseline justify-between pb-2.5 mb-2 border-b border-[#E2E8F0]">
          <span className="text-sm font-semibold text-[#0F1E36]">Prototype Screens</span>
          <span className="font-mono tabular-nums text-xs text-[#64748B]">{active.num} / 11</span>
        </div>

        <div className="flex-1 overflow-y-auto space-y-0.5 pr-1">
          {PROTOTYPE_PAIRS.map((pair, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={pair.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`w-full px-3 py-2 rounded text-left text-sm transition-colors flex items-center gap-2.5 ${
                  isSelected
                    ? 'bg-[#0F294A] text-white font-semibold'
                    : 'text-[#334155] font-medium hover:bg-[#F1F5F9] hover:text-[#0F1E36]'
                }`}
              >
                <span className={`font-mono text-xs ${isSelected ? 'text-white/75' : 'text-[#64748B]'}`}>
                  {pair.num}
                </span>
                <span className="truncate">{pair.label}</span>
              </button>
            );
          })}
        </div>

        <div className="pt-3 mt-2 border-t border-[#E2E8F0] flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
            disabled={activeIdx === 0}
            className="flex-1 py-1.5 rounded border border-[#E2E8F0] text-sm font-medium text-[#0F1E36] hover:bg-[#F1F5F9] disabled:opacity-35 disabled:pointer-events-none inline-flex items-center justify-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" /> Prev
          </button>
          <button
            type="button"
            onClick={() => setActiveIdx((i) => Math.min(PROTOTYPE_PAIRS.length - 1, i + 1))}
            disabled={activeIdx === PROTOTYPE_PAIRS.length - 1}
            className="flex-1 py-1.5 rounded border border-[#E2E8F0] text-sm font-medium text-[#0F1E36] hover:bg-[#F1F5F9] disabled:opacity-35 disabled:pointer-events-none inline-flex items-center justify-center gap-1"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Right: Clean Before & After Comparison */}
      <div className="lg:col-span-9 flex flex-col gap-4 min-h-0">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] shrink-0">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <h3 className="font-serif text-xl font-semibold text-[#0F1E36]">
              {active.num}. {active.label}
            </h3>
            <span className="font-mono text-sm text-[#64748B]">{active.figureRef}</span>
          </div>
          <span className="text-sm font-medium text-[#0F766E]">{active.heuristicsFixed}</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5 flex-1 min-h-0 items-stretch"
          >
            {/* Before */}
            <div className="border border-[#E2E8F0] rounded-md bg-[#FFFFFF] flex flex-col min-h-0">
              <div className="px-4 py-2 border-b border-[#E2E8F0] flex items-center justify-between bg-[#F8FAFC] shrink-0">
                <span className="text-sm font-semibold text-[#B91C1C]">Before · Current Portal</span>
                <button
                  type="button"
                  onClick={() =>
                    setZoomedImg({
                      src: active.beforeImg,
                      title: `${active.num}. ${active.label} — Before (${active.figureRef})`,
                      alt: active.beforeAlt,
                    })
                  }
                  className="text-xs font-medium text-[#64748B] hover:text-[#0F1E36] inline-flex items-center gap-1"
                >
                  <Maximize2 className="w-3.5 h-3.5" /> Full Size
                </button>
              </div>
              <div className="relative flex-1 min-h-[260px] bg-[#F8FAFC]">
                <img
                  src={active.beforeImg}
                  alt={active.beforeAlt}
                  referrerPolicy="no-referrer"
                  onClick={() =>
                    setZoomedImg({
                      src: active.beforeImg,
                      title: `${active.num}. ${active.label} — Before (${active.figureRef})`,
                      alt: active.beforeAlt,
                    })
                  }
                  className="absolute inset-2.5 w-[calc(100%-1.25rem)] h-[calc(100%-1.25rem)] object-contain cursor-zoom-in"
                />
              </div>
              <div className="px-4 py-2.5 bg-[#FFFFFF] border-t border-[#E2E8F0] text-sm lg:text-base text-[#334155] shrink-0">
                <strong className="text-[#B91C1C]">Issue: </strong>
                {active.beforeSummary}
              </div>
            </div>

            {/* After */}
            <div className="border border-[#E2E8F0] rounded-md bg-[#FFFFFF] flex flex-col min-h-0">
              <div className="px-4 py-2 border-b border-[#E2E8F0] flex items-center justify-between bg-[#F8FAFC] shrink-0">
                <span className="text-sm font-semibold text-[#0F766E]">After · Proposed Prototype</span>
                <button
                  type="button"
                  onClick={() =>
                    setZoomedImg({
                      src: active.afterImg,
                      title: `${active.num}. ${active.label} — After (${active.figureRef})`,
                      alt: active.afterAlt,
                    })
                  }
                  className="text-xs font-medium text-[#64748B] hover:text-[#0F1E36] inline-flex items-center gap-1"
                >
                  <Maximize2 className="w-3.5 h-3.5" /> Full Size
                </button>
              </div>
              <div className="relative flex-1 min-h-[260px] bg-[#F8FAFC]">
                <img
                  src={active.afterImg}
                  alt={active.afterAlt}
                  referrerPolicy="no-referrer"
                  onClick={() =>
                    setZoomedImg({
                      src: active.afterImg,
                      title: `${active.num}. ${active.label} — After (${active.figureRef})`,
                      alt: active.afterAlt,
                    })
                  }
                  className="absolute inset-2.5 w-[calc(100%-1.25rem)] h-[calc(100%-1.25rem)] object-contain cursor-zoom-in"
                />
              </div>
              <div className="px-4 py-2.5 bg-[#FFFFFF] border-t border-[#E2E8F0] text-sm lg:text-base text-[#334155] shrink-0">
                <strong className="text-[#0F766E]">Fix: </strong>
                {active.afterSummary}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Fullscreen Zoom Modal */}
      <AnimatePresence>
        {zoomedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setZoomedImg(null)}
            className="fixed inset-0 z-50 bg-[#0F1E36]/80 flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FFFFFF] rounded-lg max-w-5xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-[#CBD5E1]"
            >
              <div className="px-6 py-3.5 border-b border-[#E2E8F0] flex items-center justify-between shrink-0">
                <span className="font-serif text-lg font-semibold text-[#0F1E36]">
                  {zoomedImg.title}
                </span>
                <button
                  type="button"
                  onClick={() => setZoomedImg(null)}
                  aria-label="Close zoomed prototype image"
                  className="p-1.5 rounded text-[#64748B] hover:text-[#0F1E36] hover:bg-[#F1F5F9]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5 bg-[#F8FAFC] overflow-y-auto flex justify-center items-start">
                <img
                  src={zoomedImg.src}
                  alt={zoomedImg.alt}
                  referrerPolicy="no-referrer"
                  className="max-w-full h-auto border border-[#E2E8F0]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
