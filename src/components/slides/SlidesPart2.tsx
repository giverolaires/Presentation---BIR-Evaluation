import React from 'react';
import {
  COHORT_SUMMARY,
  CONCLUSION_DETAILS,
  RECOMMENDATIONS,
  RESEARCH_META,
} from '../../data/researchData';
import { CohortRadarChart } from '../charts/InteractiveCharts';
import { PrototypeShowcase } from '../PrototypeShowcase';
import inclusiveBridgeImg from '../../assets/images/inclusive_citizens_bridge_1796036395535.jpg';

export function Slide09CohortGaps() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full items-center">
      <div className="lg:col-span-7 flex flex-col justify-center">
        <CohortRadarChart />
      </div>

      <div className="lg:col-span-5 lg:pl-8 lg:border-l border-[#E2E8F0] flex flex-col justify-center gap-5">
        <div>
          <div className="text-base font-semibold text-[#0F1E36] mb-2">
            Cohort Means Across 10 Heuristics
          </div>
          <div className="border border-[#E2E8F0] rounded-md overflow-hidden">
            <table className="w-full text-left border-collapse text-sm lg:text-base">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#0F1E36] font-semibold">
                  <th className="py-2.5 px-3.5">Cohort (n=10)</th>
                  <th className="py-2.5 px-3 text-right">Mean</th>
                  <th className="py-2.5 px-3.5 text-right">Level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {COHORT_SUMMARY.map((c) => (
                  <tr key={c.id}>
                    <td className="py-2.5 px-3.5 font-semibold text-[#0F1E36]">{c.name}</td>
                    <td
                      className="py-2.5 px-3 text-right font-mono tabular-nums font-bold"
                      style={{ color: c.color }}
                    >
                      {c.mean.toFixed(2)}
                    </td>
                    <td className="py-2.5 px-3.5 text-right text-[#334155]">{c.level}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-2.5 text-base text-[#334155] leading-snug">
          <p>
            <strong className="text-[#0F1E36]">Widest Gap (0.68 pts): </strong>
            On H2 Match System &amp; Real World, Professionals scored 3.24 while PWDs &amp; Seniors dropped to 2.56 due to tax jargon.
          </p>
          <p>
            <strong className="text-[#0F1E36]">Shared Failure: </strong>
            All three cohorts independently rated H7 (Efficiency), H8 (Minimalist UI), and H9 (Error Recovery) in the Disagree range.
          </p>
        </div>
      </div>
    </div>
  );
}

export function Slide10Recommendations({ onJump }: { onJump?: (slideIndex: number) => void }) {
  const leftColumn = RECOMMENDATIONS.slice(0, 4);
  const rightColumn = RECOMMENDATIONS.slice(4);

  return (
    <div className="flex flex-col justify-between min-h-full gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 flex-1 items-start">
        <ol className="divide-y divide-[#E2E8F0]">
          {leftColumn.map((rec) => (
            <li key={rec.num} className="py-4 first:pt-1 space-y-1">
              <h3 className="font-serif text-lg lg:text-xl font-semibold text-[#0F1E36]">
                <span className="font-mono text-base font-bold text-[#0F294A] mr-2">{rec.num}.</span>
                {rec.title}
              </h3>
              <p className="text-base text-[#334155] leading-snug pl-8">{rec.shortAction}</p>
            </li>
          ))}
        </ol>

        <div className="flex flex-col justify-between h-full gap-6">
          <ol className="divide-y divide-[#E2E8F0]">
            {rightColumn.map((rec) => (
              <li key={rec.num} className="py-4 first:pt-1 space-y-1">
                <h3 className="font-serif text-lg lg:text-xl font-semibold text-[#0F1E36]">
                  <span className="font-mono text-base font-bold text-[#0F294A] mr-2">{rec.num}.</span>
                  {rec.title}
                </h3>
                <p className="text-base text-[#334155] leading-snug pl-8">{rec.shortAction}</p>
              </li>
            ))}
          </ol>

          {onJump && (
            <div className="p-4 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] border-t-2 border-t-[#C59B27] flex items-center justify-between gap-4">
              <span className="text-sm lg:text-base text-[#334155]">
                Applied across 11 Before &amp; After UI prototypes.
              </span>
              <button
                type="button"
                onClick={() => onJump(10)}
                className="px-4 py-2 rounded bg-[#0F294A] text-white text-sm font-semibold hover:bg-[#0F1E36] transition-colors whitespace-nowrap shrink-0"
              >
                View Prototypes →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function Slide11Prototypes() {
  return <PrototypeShowcase />;
}

export function Slide12Conclusion() {
  return (
    <div className="flex flex-col justify-between min-h-full gap-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1 items-center">
        {/* Left: Core Conclusion Synthesis & Pillars */}
        <div className="lg:col-span-8 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <h3 className="font-serif text-2xl lg:text-[26px] font-semibold text-[#0F1E36] leading-snug text-balance">
              {CONCLUSION_DETAILS.headline}
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] border-t-2 border-t-[#0F294A]">
              <div>
                <div className="font-mono tabular-nums text-xl lg:text-2xl font-bold text-[#0F294A]">64.00%</div>
                <div className="text-xs lg:text-sm text-[#64748B]">Stage 1 Presence</div>
              </div>
              <div>
                <div className="font-mono tabular-nums text-xl lg:text-2xl font-bold text-[#B91C1C]">64.71%</div>
                <div className="text-xs lg:text-sm text-[#64748B]">Web Usability</div>
              </div>
              <div>
                <div className="font-mono tabular-nums text-xl lg:text-2xl font-bold text-[#B91C1C]">41.38%</div>
                <div className="text-xs lg:text-sm text-[#64748B]">WCAG 2.1</div>
              </div>
              <div>
                <div className="font-mono tabular-nums text-xl lg:text-2xl font-bold text-[#0F1E36]">2.73 / 5</div>
                <div className="text-xs lg:text-sm text-[#64748B]">Heuristic Mean</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:divide-x lg:divide-[#E2E8F0]">
            <div className="space-y-2.5">
              <div className="text-sm font-mono font-bold text-[#0F294A]">
                01 · Technical &amp; Automated Verdict
              </div>
              <ul className="space-y-2 text-sm lg:text-base text-[#334155] list-disc pl-5 leading-snug">
                {CONCLUSION_DETAILS.technicalBullets.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5 md:pl-6">
              <div className="text-sm font-mono font-bold text-[#0F766E]">
                02 · User Verdict &amp; Path Forward
              </div>
              <ul className="space-y-2 text-sm lg:text-base text-[#334155] list-disc pl-5 leading-snug">
                {CONCLUSION_DETAILS.userBullets.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right: Inclusive Digital Governance Illustration */}
        <div className="lg:col-span-4 lg:pl-6 lg:border-l border-[#E2E8F0] flex flex-col items-center justify-center gap-3">
          <img
            src={inclusiveBridgeImg}
            alt="Illustration of a public government building connected to accessible digital tax services for diverse citizens"
            referrerPolicy="no-referrer"
            className="w-full max-w-[310px] h-auto object-contain"
          />
          <p className="text-sm text-[#64748B] text-center leading-snug max-w-xs">
            Moving bir.gov.ph from Stage 1 publishing to inclusive citizen-centered digital service.
          </p>
        </div>
      </div>

      <div className="pt-3.5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4 text-sm lg:text-base">
        <strong className="text-[#0F1E36]">Thank you for listening.</strong>
        <span className="text-[#64748B]">
          {RESEARCH_META.authors.join(' · ')} · Adviser: {RESEARCH_META.adviser}
        </span>
      </div>
    </div>
  );
}
