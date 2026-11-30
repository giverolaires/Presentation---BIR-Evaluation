import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  BACKGROUND_STORY,
  COHORT_SUMMARY,
  PRESENTATION_AGENDA,
  RESEARCH_META,
  SCOPE_LIMITATIONS,
  STUDY_OBJECTIVES,
} from '../../data/researchData';
import {
  AuditScoreboardChart,
  BenchmarkComparisonChart,
  HeuristicBarChart,
  WaveLighthouseChart,
  WcagPrincipleChart,
} from '../charts/InteractiveCharts';
import civicCoverImg from '../../assets/images/civic_portal_cover_1796036395011.jpg';
import wcagAuditImg from '../../assets/images/wcag_audit_illustration_1796036395986.jpg';

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Slide01Title({ onJump }: { onJump: (slideIndex: number) => void }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 min-h-full items-center py-1">
      {/* Left: Classic Institutional PowerPoint Cover Slide */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE_OUT }}
        className="lg:col-span-7 flex flex-col justify-between gap-5"
      >
        <div className="space-y-4">
          <div>
            <div className="text-sm lg:text-base font-semibold text-[#0F294A]">
              {RESEARCH_META.institution}
            </div>
            <div className="text-xs lg:text-sm text-[#64748B]">
              {RESEARCH_META.course} · {RESEARCH_META.date} · Philippine Public Portal Audit
            </div>
          </div>

          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-1 w-14 bg-[#0F294A]" />
            <span className="h-1 w-6 bg-[#C59B27]" />
            <span className="h-1 w-4 bg-[#B91C1C]" />
          </div>

          <h1 className="font-serif text-2xl sm:text-3xl lg:text-[35px] font-semibold text-[#0F1E36] leading-[1.18] tracking-tight text-balance">
            {RESEARCH_META.title}
          </h1>

          <p className="text-base lg:text-lg text-[#334155] leading-relaxed max-w-2xl">
            Evaluating <span className="font-mono font-semibold text-[#0F294A]">bir.gov.ph</span> using WCAG 2.1,
            WAVE &amp; Lighthouse, and Nielsen’s 10 Usability Heuristics (N = 30).
          </p>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm lg:text-base">
            <div>
              <div className="text-xs font-mono text-[#64748B] mb-1">Researchers</div>
              <div className="font-medium text-[#0F1E36] leading-snug">
                {RESEARCH_META.authors.join(' · ')}
              </div>
            </div>
            <div>
              <div className="text-xs font-mono text-[#64748B] mb-1">Research Adviser</div>
              <div className="font-medium text-[#0F1E36]">{RESEARCH_META.adviser}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-1">
            <button
              type="button"
              onClick={() => onJump(1)}
              className="px-5 py-2.5 rounded bg-[#0F294A] text-white text-base font-semibold inline-flex items-center gap-2 hover:bg-[#0F1E36] transition-colors whitespace-nowrap"
            >
              Start Presentation <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onJump(10)}
              className="text-base font-medium text-[#0F294A] hover:underline underline-offset-4 whitespace-nowrap"
            >
              View UI Prototypes →
            </button>
          </div>
        </div>
      </motion.div>

      {/* Right: Civic Portal Illustration + 7-Section Presentation Outline */}
      <motion.aside
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.06, ease: EASE_OUT }}
        className="lg:col-span-5 flex flex-col gap-4"
      >
        <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-md p-3 flex items-center justify-center">
          <img
            src={civicCoverImg}
            alt="Illustration of diverse Filipino citizens using a modern accessible government tax portal across desktop and smartphone"
            referrerPolicy="no-referrer"
            className="w-full max-h-[175px] object-contain"
          />
        </div>

        <div className="bg-[#F8FAFC] border border-[#E2E8F0] border-t-2 border-t-[#0F294A] rounded-md p-5">
          <div className="flex items-baseline justify-between pb-2.5 mb-1.5 border-b border-[#E2E8F0]">
            <span className="font-serif text-lg font-semibold text-[#0F1E36]">Presentation Outline</span>
            <span className="text-xs font-mono text-[#B45309] font-semibold">7 Sections</span>
          </div>

          <ol className="divide-y divide-[#E2E8F0]">
            {PRESENTATION_AGENDA.map((item) => (
              <li key={item.num}>
                <button
                  type="button"
                  onClick={() => onJump(item.slideIdx)}
                  className="w-full py-1.5 px-2 rounded hover:bg-[#FFFFFF] transition-colors flex items-center justify-between text-left group"
                >
                  <span className="flex items-center gap-2.5 text-sm lg:text-base font-medium text-[#0F1E36] group-hover:text-[#0F294A]">
                    <span className="font-mono text-xs font-semibold text-[#64748B]">{item.num}.</span>
                    <span>{item.label}</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#0F294A] shrink-0" />
                </button>
              </li>
            ))}
          </ol>
        </div>
      </motion.aside>
    </div>
  );
}

export function Slide02Context() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-full items-stretch">
      {/* Left: Simple 3-Point Narrative */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-4">
        <p className="text-lg font-serif font-semibold text-[#0F294A] leading-snug pb-3 border-b border-[#E2E8F0]">
          {BACKGROUND_STORY.lead}
        </p>

        <ol className="divide-y divide-[#E2E8F0] flex-1 flex flex-col justify-evenly">
          {BACKGROUND_STORY.steps.map((step) => (
            <li key={step.num} className="py-3.5 first:pt-1 last:pb-0 space-y-1">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-sm font-bold text-[#0F294A]">{step.num}.</span>
                <h3 className="font-serif text-lg lg:text-xl font-semibold text-[#0F1E36]">{step.title}</h3>
              </div>
              <p className="text-base text-[#334155] leading-snug pl-6">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Right: Benchmark Chart */}
      <div className="lg:col-span-7 lg:pl-8 lg:border-l border-[#E2E8F0]">
        <BenchmarkComparisonChart />
      </div>
    </div>
  );
}

export function Slide03Objectives() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-full items-center">
      {/* Left: Verbatim General & Specific Objectives */}
      <div className="lg:col-span-8 flex flex-col justify-between gap-4">
        <div className="p-4 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] border-t-2 border-t-[#C59B27] space-y-1">
          <div className="text-xs font-mono font-semibold text-[#0F294A]">General Objective</div>
          <p className="font-serif text-base lg:text-lg font-semibold text-[#0F1E36] leading-snug text-balance">
            {STUDY_OBJECTIVES.general}
          </p>
        </div>

        <div>
          <div className="text-xs font-mono font-semibold text-[#64748B] mb-1.5">Specific Objectives</div>
          <ol className="divide-y divide-[#E2E8F0]">
            {STUDY_OBJECTIVES.specific.map((obj) => (
              <li key={obj.num} className="py-2.5 flex items-baseline gap-3.5">
                <span className="font-mono tabular-nums text-base font-bold text-[#0F294A] shrink-0">
                  {obj.num}.
                </span>
                <p className="text-sm lg:text-base text-[#0F1E36] leading-snug">{obj.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Right: Related WCAG & Heuristic Evaluation Illustration */}
      <div className="lg:col-span-4 lg:pl-6 lg:border-l border-[#E2E8F0] flex flex-col items-center justify-center gap-3">
        <img
          src={wcagAuditImg}
          alt="Illustration of government website usability inspection using WCAG checklists and keyboard navigation"
          referrerPolicy="no-referrer"
          className="w-full max-w-[300px] h-auto object-contain"
        />
        <p className="text-sm text-[#64748B] text-center leading-snug max-w-xs">
          Combining e-Government checkpoints, WCAG 2.1 standards, and user heuristic ratings into actionable UI redesigns.
        </p>
      </div>
    </div>
  );
}

export function Slide04Scope() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 lg:divide-x lg:divide-[#E2E8F0] min-h-full items-stretch">
      <div className="flex flex-col">
        <div className="pb-3 border-b border-[#E2E8F0]">
          <h3 className="font-serif text-2xl font-semibold text-[#0F1E36]">Scope</h3>
        </div>

        <div className="divide-y divide-[#E2E8F0] flex-1 flex flex-col justify-evenly">
          {SCOPE_LIMITATIONS.scope.map((item) => (
            <div key={item.label} className="py-3.5 first:pt-4 last:pb-0 space-y-1">
              <div className="text-sm font-semibold text-[#0F294A]">{item.label}</div>
              <p className="text-base lg:text-lg text-[#334155] leading-snug">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col lg:pl-10">
        <div className="pb-3 border-b border-[#E2E8F0]">
          <h3 className="font-serif text-2xl font-semibold text-[#0F1E36]">Limitations</h3>
        </div>

        <div className="divide-y divide-[#E2E8F0] flex-1 flex flex-col justify-evenly">
          {SCOPE_LIMITATIONS.limitations.map((item) => (
            <div key={item.label} className="py-3.5 first:pt-4 last:pb-0 space-y-1">
              <div className="text-sm font-semibold text-[#B45309]">{item.label}</div>
              <p className="text-base lg:text-lg text-[#334155] leading-snug">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Slide05Methodology() {
  const ipoStages = [
    {
      num: '01',
      title: 'Input · Standards',
      text: '24 WCAG 2.1 checkpoints, 75 Web Presence & 68 Usability items, and a 50-item Likert survey.',
    },
    {
      num: '02',
      title: 'Process · Evaluation',
      text: 'WAVE & Lighthouse scans on 7 pages plus 6 public tasks rated independently by 30 users (RA 10173).',
    },
    {
      num: '03',
      title: 'Output · Deliverables',
      text: 'Maturity & WCAG scores, cohort heuristic means, and 11 before-and-after UI prototypes.',
    },
  ];

  return (
    <div className="flex flex-col justify-between min-h-full gap-6">
      <div>
        <div className="text-sm font-semibold text-[#64748B] mb-2.5">
          Figure 1 · Operational Input–Process–Output (IPO) Framework
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ipoStages.map((stage, idx) => (
            <div
              key={stage.num}
              className="p-4 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] border-t-2 border-t-[#0F294A] space-y-1.5 relative"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-lg font-semibold text-[#0F1E36]">{stage.title}</span>
                <span className="font-mono text-xs font-bold text-[#B45309]">{stage.num}</span>
              </div>
              <p className="text-sm lg:text-base text-[#334155] leading-snug">{stage.text}</p>
              {idx < 2 && (
                <ArrowRight
                  aria-hidden="true"
                  className="hidden md:block w-4 h-4 text-[#64748B] absolute -right-3 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1 items-start">
        <div className="lg:col-span-7 space-y-2">
          <div className="text-base font-semibold text-[#0F1E36]">
            Table 1 · Participant Cohorts (N = 30)
          </div>
          <div className="border border-[#E2E8F0] rounded-md overflow-hidden">
            <table className="w-full text-left border-collapse text-sm lg:text-base">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#0F1E36] font-semibold">
                  <th className="py-2.5 px-3.5">Cohort</th>
                  <th className="py-2.5 px-3">n</th>
                  <th className="py-2.5 px-3">Profile</th>
                  <th className="py-2.5 px-3.5 text-right">Mean</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {COHORT_SUMMARY.map((c) => (
                  <tr key={c.id}>
                    <td className="py-2.5 px-3.5 font-semibold text-[#0F1E36]">{c.name}</td>
                    <td className="py-2.5 px-3 font-mono tabular-nums text-[#334155]">{c.n}</td>
                    <td className="py-2.5 px-3 text-[#334155]">{c.profile}</td>
                    <td
                      className="py-2.5 px-3.5 text-right font-mono tabular-nums font-bold"
                      style={{ color: c.color }}
                    >
                      {c.mean.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#64748B]">
            <strong>Explanation:</strong> Purposive sampling balanced expert, mobile taxpayer, and accessibility perspectives.
          </p>
        </div>

        <div className="lg:col-span-5 space-y-2">
          <div className="text-base font-semibold text-[#0F1E36]">
            Table 2 · Mean Interpretation Scale
          </div>
          <div className="border border-[#E2E8F0] rounded-md overflow-hidden">
            <table className="w-full text-left border-collapse text-sm lg:text-base">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#0F1E36] font-semibold">
                  <th className="py-2 px-3.5">Range</th>
                  <th className="py-2 px-3.5 text-right">Interpretation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {[
                  { range: '4.21 – 5.00', label: 'Very High', tone: 'text-[#0F766E]' },
                  { range: '3.41 – 4.20', label: 'High (Agree)', tone: 'text-[#0F766E]' },
                  { range: '2.61 – 3.40', label: 'Average (Neutral)', tone: 'text-[#0F294A]' },
                  { range: '1.81 – 2.60', label: 'Low (Disagree)', tone: 'text-[#B91C1C]' },
                  { range: '1.00 – 1.80', label: 'Very Low', tone: 'text-[#B91C1C]' },
                ].map((row) => (
                  <tr key={row.range}>
                    <td className="py-1.5 px-3.5 font-mono tabular-nums text-[#334155]">{row.range}</td>
                    <td className={`py-1.5 px-3.5 text-right font-semibold ${row.tone}`}>{row.label}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#64748B]">
            <strong>Explanation:</strong> Overall mean (2.73) is Neutral; PWDs &amp; Seniors (2.54) fall into Low.
          </p>
        </div>
      </div>
    </div>
  );
}

export function Slide06MaturityAudit() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:divide-x lg:divide-[#E2E8F0] h-full items-stretch">
      <div className="flex flex-col">
        <AuditScoreboardChart mode="presence" />
      </div>
      <div className="flex flex-col lg:pl-8">
        <AuditScoreboardChart mode="usability" />
      </div>
    </div>
  );
}

export function Slide07TechnicalScans() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:divide-x lg:divide-[#E2E8F0] h-full items-stretch">
      <div className="lg:col-span-5 flex flex-col">
        <WcagPrincipleChart />
      </div>
      <div className="lg:col-span-7 lg:pl-8 flex flex-col">
        <WaveLighthouseChart />
      </div>
    </div>
  );
}

export function Slide08Heuristics() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full items-stretch">
      <div className="lg:col-span-8 flex flex-col">
        <HeuristicBarChart />
      </div>

      {/* Key Takeaways + Failed Audit Checkpoints Link */}
      <div className="lg:col-span-4 lg:pl-8 lg:border-l border-[#E2E8F0] flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div className="pb-3 border-b border-[#E2E8F0]">
            <div className="text-sm text-[#64748B]">Overall Portal Score</div>
            <div className="font-mono tabular-nums text-4xl font-bold text-[#0F1E36] mt-1">
              2.73 <span className="text-lg font-normal text-[#64748B]">/ 5.00 (Neutral)</span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-sm font-semibold text-[#0F766E]">Passed (Agree)</div>
            <p className="text-base text-[#0F1E36]">
              <strong>H1 System Status — 3.49</strong> (83.3% rated loading and location cues high).
            </p>
          </div>

          <div className="space-y-2 pt-3 border-t border-[#E2E8F0]">
            <div className="text-sm font-semibold text-[#B91C1C]">Lowest 3 &amp; Linked Audit Failures</div>
            <ul className="space-y-2 text-sm lg:text-base text-[#334155]">
              <li>
                <strong className="text-[#0F1E36]">H7 Efficiency (2.31):</strong> Linked to Navigation (64.29%) &amp; Stage 3 (50%).
              </li>
              <li>
                <strong className="text-[#0F1E36]">H8 Minimalist UI (2.36):</strong> Linked to Content (47.37%) &amp; 15 stacked zones.
              </li>
              <li>
                <strong className="text-[#0F1E36]">H9 Error Recovery (2.49):</strong> Linked to Robust (0%) &amp; raw 503 dead ends.
              </li>
            </ul>
          </div>
        </div>

        <div className="p-3.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] space-y-1 text-sm">
          <div className="font-semibold text-[#0F1E36]">50-Item Survey Extremes</div>
          <div className="flex justify-between text-[#0F766E]">
            <span>Highest (Q04, Q01, Q02)</span>
            <span className="font-mono tabular-nums font-bold">3.77 · 3.73</span>
          </div>
          <div className="flex justify-between text-[#B91C1C]">
            <span>Lowest (Q34, Q36, Q39, Q43)</span>
            <span className="font-mono tabular-nums font-bold">2.20</span>
          </div>
        </div>
      </div>
    </div>
  );
}
