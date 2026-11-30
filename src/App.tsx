import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  LayoutGrid,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import { SLIDES } from './data/researchData';
import {
  Slide01Title,
  Slide02Context,
  Slide03Objectives,
  Slide04Scope,
  Slide05Methodology,
  Slide06MaturityAudit,
  Slide07TechnicalScans,
  Slide08Heuristics,
} from './components/slides/SlidesPart1';
import {
  Slide09CohortGaps,
  Slide10Recommendations,
  Slide11Prototypes,
  Slide12Conclusion,
} from './components/slides/SlidesPart2';

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function App() {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [showOverview, setShowOverview] = useState<boolean>(false);
  const [showNotes, setShowNotes] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const totalSlides = SLIDES.length;
  const activeSlide = SLIDES[currentIdx];

  const goToSlide = useCallback(
    (nextIdx: number) => {
      if (nextIdx < 0 || nextIdx >= totalSlides || nextIdx === currentIdx) return;
      setDirection(nextIdx > currentIdx ? 1 : -1);
      setCurrentIdx(nextIdx);
      setShowOverview(false);
    },
    [currentIdx, totalSlides]
  );

  const goNext = useCallback(() => {
    if (currentIdx < totalSlides - 1) {
      setDirection(1);
      setCurrentIdx((i) => i + 1);
    }
  }, [currentIdx, totalSlides]);

  const goPrev = useCallback(() => {
    if (currentIdx > 0) {
      setDirection(-1);
      setCurrentIdx((i) => i - 1);
    }
  }, [currentIdx]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        if (!showOverview) {
          e.preventDefault();
          goNext();
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        if (!showOverview) {
          e.preventDefault();
          goPrev();
        }
      } else if (e.key.toLowerCase() === 'g') {
        e.preventDefault();
        setShowOverview((v) => !v);
      } else if (e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setShowNotes((v) => !v);
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'Escape') {
        setShowOverview(false);
        setShowNotes(false);
      } else if (e.key === 'Home') {
        goToSlide(0);
      } else if (e.key === 'End') {
        goToSlide(totalSlides - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, goToSlide, showOverview, toggleFullscreen, totalSlides]);

  const renderSlide = () => {
    switch (currentIdx) {
      case 0:
        return <Slide01Title onJump={goToSlide} />;
      case 1:
        return <Slide02Context />;
      case 2:
        return <Slide03Objectives />;
      case 3:
        return <Slide04Scope />;
      case 4:
        return <Slide05Methodology />;
      case 5:
        return <Slide06MaturityAudit />;
      case 6:
        return <Slide07TechnicalScans />;
      case 7:
        return <Slide08Heuristics />;
      case 8:
        return <Slide09CohortGaps />;
      case 9:
        return <Slide10Recommendations onJump={goToSlide} />;
      case 10:
        return <Slide11Prototypes />;
      case 11:
        return <Slide12Conclusion />;
      default:
        return <Slide01Title onJump={goToSlide} />;
    }
  };

  const progressPct = ((currentIdx + 1) / totalSlides) * 100;

  return (
    <div className="min-h-screen lg:h-screen flex flex-col bg-[#E9EEF4] text-[#0F1E36] overflow-x-hidden lg:overflow-hidden">
      {/* PowerPoint Slide Stage */}
      <div className="flex-1 flex min-h-0 p-3 sm:p-5 lg:p-6 gap-4 relative justify-center">
        <main className="flex-1 flex flex-col max-w-[1260px] w-full bg-[#FFFFFF] rounded-md border border-[#CBD5E1] shadow-xs overflow-hidden min-h-0">
          {/* Philippine Civic Navy + Gold Top Trim & Progress Rule */}
          <div className="shrink-0">
            <div className="h-[4px] w-full bg-[#0F294A]" />
            <div className="h-[2px] w-full bg-[#C59B27]/75" />
            <div className="h-[2px] w-full bg-[#F1F5F9]">
              <motion.div
                className="h-full bg-[#1D4ED8]"
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
              />
            </div>
          </div>

          <div className="flex-1 flex flex-col px-6 sm:px-10 lg:px-14 py-6 lg:py-8 min-h-0">
            {/* Clean PPT Slide Header (Omitted on Cover Slide) */}
            {currentIdx > 0 && (
              <header className="flex flex-wrap items-baseline justify-between gap-4 pb-3.5 mb-6 border-b border-[#E2E8F0] relative shrink-0">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-[3px] bg-[#C59B27] inline-block shrink-0" aria-hidden="true" />
                  <h2 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#0F1E36] tracking-tight">
                    {activeSlide.title}
                  </h2>
                </div>
                <span className="text-sm font-medium text-[#64748B]">
                  {activeSlide.chapter}
                </span>
              </header>
            )}

            {/* Slide Body */}
            <div className="flex-1 min-h-0 relative flex flex-col">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeSlide.id}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -14 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="flex-1 min-h-0 w-full overflow-y-auto flex flex-col"
                >
                  {renderSlide()}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </main>

        {/* Optional Speaker Notes Drawer */}
        <AnimatePresence>
          {showNotes && (
            <motion.aside
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="w-full sm:w-80 lg:w-96 bg-[#FFFFFF] border border-[#CBD5E1] rounded-md shadow-xs p-5 flex flex-col justify-between shrink-0 z-20 absolute right-3 top-3 bottom-3 lg:static"
            >
              <div className="space-y-4 overflow-y-auto">
                <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                  <div>
                    <div className="text-xs font-mono text-[#64748B]">Speaker Notes</div>
                    <div className="font-serif text-lg font-semibold text-[#0F1E36]">
                      {activeSlide.title}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowNotes(false)}
                    aria-label="Close speaker notes"
                    className="p-1.5 rounded text-[#64748B] hover:text-[#0F1E36] hover:bg-[#F1F5F9]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <ul className="space-y-3">
                  {activeSlide.speakerNotes.map((note, idx) => (
                    <li
                      key={idx}
                      className="text-sm lg:text-base text-[#334155] leading-relaxed pb-3 border-b border-[#F1F5F9] last:border-none"
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-[#E2E8F0] text-xs text-[#64748B]">
                Arrow keys: Next/Prev · G: Slide Grid · N: Notes · F: Fullscreen
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      {/* Minimal PowerPoint Presenter Bar */}
      <footer className="px-4 sm:px-8 py-2 bg-[#FFFFFF] border-t border-[#CBD5E1] flex items-center justify-between gap-4 shrink-0">
        <button
          type="button"
          onClick={() => goToSlide(0)}
          className="hidden sm:inline-flex items-center gap-2 text-sm text-[#64748B] hover:text-[#0F1E36] truncate max-w-sm transition-colors"
        >
          <span className="font-semibold text-[#0F1E36]">BIR Portal Evaluation</span>
        </button>

        {/* Center Slide Stepper */}
        <div className="flex items-center gap-2 mx-auto sm:mx-0">
          <button
            type="button"
            onClick={goPrev}
            disabled={currentIdx === 0}
            aria-label="Previous slide"
            className="px-3 py-1.5 rounded border border-[#E2E8F0] text-sm font-medium text-[#0F1E36] hover:bg-[#F1F5F9] disabled:opacity-35 disabled:pointer-events-none inline-flex items-center gap-1 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> Prev
          </button>

          <span className="font-mono tabular-nums text-sm font-semibold text-[#0F1E36] px-3">
            {currentIdx + 1} / {totalSlides}
          </span>

          <button
            type="button"
            onClick={goNext}
            disabled={currentIdx === totalSlides - 1}
            aria-label="Next slide"
            className="px-3 py-1.5 rounded bg-[#0F294A] text-white text-sm font-medium hover:bg-[#0F1E36] disabled:opacity-35 disabled:pointer-events-none inline-flex items-center gap-1 transition-colors"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right Presenter Tools */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowNotes((v) => !v)}
            className={`px-3 py-1.5 rounded border text-sm font-medium inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
              showNotes
                ? 'bg-[#0F294A] text-white border-[#0F294A]'
                : 'border-[#E2E8F0] text-[#0F1E36] hover:bg-[#F1F5F9]'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span className="hidden md:inline">Notes</span>
          </button>
          <button
            type="button"
            onClick={() => setShowOverview(true)}
            className="px-3 py-1.5 rounded border border-[#E2E8F0] text-sm font-medium text-[#0F1E36] hover:bg-[#F1F5F9] inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
          >
            <LayoutGrid className="w-4 h-4" />
            <span className="hidden md:inline">Slides</span>
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            className="p-1.5 rounded border border-[#E2E8F0] text-[#0F1E36] hover:bg-[#F1F5F9] transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </footer>

      {/* Slide Sorter Grid Modal */}
      <AnimatePresence>
        {showOverview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 bg-[#0F1E36]/60 flex items-center justify-center p-6"
            onClick={() => setShowOverview(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FFFFFF] border border-[#CBD5E1] rounded-lg max-w-5xl w-full max-h-[85vh] flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E8F0]">
                <h3 className="font-serif text-xl font-semibold text-[#0F1E36]">
                  All Slides ({totalSlides})
                </h3>
                <button
                  type="button"
                  onClick={() => setShowOverview(false)}
                  aria-label="Close slide overview"
                  className="p-2 rounded text-[#64748B] hover:text-[#0F1E36] hover:bg-[#F1F5F9]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 overflow-y-auto bg-[#F8FAFC]">
                {SLIDES.map((s, idx) => {
                  const isCurrent = idx === currentIdx;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      className={`p-4 rounded-md border text-left transition-colors flex flex-col justify-between gap-2 ${
                        isCurrent
                          ? 'bg-[#0F294A] text-white border-[#0F294A]'
                          : 'bg-[#FFFFFF] text-[#0F1E36] border-[#E2E8F0] hover:border-[#0F294A]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className={isCurrent ? 'text-white/75' : 'text-[#64748B]'}>{s.chapter}</span>
                        <span>{String(idx + 1).padStart(2, '0')}</span>
                      </div>
                      <div className="font-serif text-lg font-semibold leading-snug">{s.title}</div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
