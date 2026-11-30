import React from 'react';
import { motion } from 'motion/react';
import {
  BENCHMARK_COMPARISON,
  COHORT_SUMMARY,
  HEURISTIC_DATA,
  WAVE_LIGHTHOUSE_PAGES,
  WCAG_PRINCIPLES,
  WEB_PRESENCE_STAGES,
  WEB_USABILITY_CATEGORIES,
} from '../../data/researchData';

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function BenchmarkComparisonChart() {
  return (
    <div className="flex flex-col h-full justify-between gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
        <h3 className="font-serif text-xl font-semibold text-[#0F1E36]">
          BIR vs. 27 Philippine Agencies
        </h3>
        <div className="flex items-center gap-4 text-sm shrink-0">
          <span className="flex items-center gap-1.5 text-[#0F1E36] font-semibold">
            <span className="w-3 h-3 bg-[#0F294A] inline-block" /> BIR (2026)
          </span>
          <span className="flex items-center gap-1.5 text-[#64748B]">
            <span className="w-3 h-3 bg-[#94A3B8] inline-block" /> Nat. Avg (2025)
          </span>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-4">
        {BENCHMARK_COMPARISON.map((row, idx) => {
          const isLow = row.metric === 'Overall Web Usability';
          return (
            <div key={row.metric} className="space-y-1.5">
              <div className="flex items-baseline justify-between text-base gap-2">
                <span className="font-semibold text-[#0F1E36]">{row.metric}</span>
                <span className="font-mono tabular-nums text-sm font-semibold text-[#334155] shrink-0">
                  <strong className={isLow ? 'text-[#B91C1C]' : 'text-[#0F1E36]'}>
                    {row.bir.toFixed(1)}%
                  </strong>{' '}
                  vs {row.national.toFixed(1)}%
                </span>
              </div>
              <div className="space-y-1">
                <div className="h-3.5 w-full bg-[#F1F5F9] overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_OUT }}
                    style={{ width: `${row.bir}%`, originX: 0 }}
                    className={`h-full ${isLow ? 'bg-[#B91C1C]' : 'bg-[#0F294A]'}`}
                  />
                </div>
                <div className="h-2.5 w-full bg-[#F1F5F9] overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.5, delay: idx * 0.06 + 0.04, ease: EASE_OUT }}
                    style={{ width: `${row.national}%`, originX: 0 }}
                    className="h-full bg-[#94A3B8]"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-sm lg:text-base text-[#334155] pt-3 border-t border-[#E2E8F0] leading-snug">
        <strong className="text-[#0F1E36]">Takeaway: </strong>
        BIR leads in publishing tax content (64.0% vs. 53.4%), but falls 17.8 points behind in Web Usability (64.7% vs. 82.5%).
      </p>
    </div>
  );
}

export function AuditScoreboardChart({ mode }: { mode: 'presence' | 'usability' }) {
  if (mode === 'presence') {
    return (
      <div className="flex flex-col h-full justify-between gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
          <h3 className="font-serif text-xl font-semibold text-[#0F1E36]">Web Presence (75 Items)</h3>
          <span className="font-mono tabular-nums text-base font-bold text-[#0F294A]">
            64.00% · Stage 1
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-center">
          <div className="grid grid-cols-4 gap-4 items-end h-52 pt-6 pb-1 relative border-b border-[#CBD5E1]">
            <div
              className="absolute left-0 right-0 border-t-2 border-dashed border-[#0F766E] pointer-events-none z-10 flex justify-end"
              style={{ bottom: '80%' }}
            >
              <span className="text-xs font-mono tabular-nums bg-[#FFFFFF] text-[#0F766E] px-1.5 -mt-3 font-semibold">
                80% Pass
              </span>
            </div>

            {WEB_PRESENCE_STAGES.map((item, idx) => {
              const passed = item.remark === 'Passed';
              return (
                <div key={item.stage} className="flex flex-col items-center h-full justify-end">
                  <span className="font-mono tabular-nums text-sm lg:text-base font-bold text-[#0F1E36] mb-1.5">
                    {item.pct.toFixed(1)}%
                  </span>
                  <div className="w-full max-w-[72px] h-full flex items-end bg-[#F1F5F9]">
                    <motion.div
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_OUT }}
                      style={{ height: `${item.pct}%`, originY: 1 }}
                      className={`w-full ${passed ? 'bg-[#0F766E]' : 'bg-[#B91C1C]'}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-4 gap-4 pt-3 text-center text-sm">
            {WEB_PRESENCE_STAGES.map((item) => (
              <div key={item.stage}>
                <div className="font-semibold text-[#0F1E36]">{item.short}</div>
                <div
                  className={`font-mono text-xs font-semibold ${
                    item.remark === 'Passed' ? 'text-[#0F766E]' : 'text-[#B91C1C]'
                  }`}
                >
                  {item.passed}/{item.total} · {item.remark}
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-sm lg:text-base text-[#334155] pt-3 border-t border-[#E2E8F0] leading-snug">
          <strong className="text-[#0F1E36]">Explanation: </strong>
          Passed Stage 1 (96.2%), but missed Stage 2 (76.5% vs. 80% required), capping maturity at Emerging.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full justify-between gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
        <h3 className="font-serif text-xl font-semibold text-[#0F1E36]">Web Usability (68 Items)</h3>
        <span className="font-mono tabular-nums text-base font-bold text-[#B91C1C]">
          64.71% · Noncompliant
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-4 gap-4 items-end h-52 pt-6 pb-1 relative border-b border-[#CBD5E1]">
          <div
            className="absolute left-0 right-0 border-t-2 border-dashed border-[#0F766E] pointer-events-none z-10 flex justify-end"
            style={{ bottom: '85%' }}
          >
            <span className="text-xs font-mono tabular-nums bg-[#FFFFFF] text-[#0F766E] px-1.5 -mt-3 font-semibold">
              85% Min
            </span>
          </div>

          {WEB_USABILITY_CATEGORIES.map((item, idx) => {
            const ok = item.pct >= 85;
            return (
              <div key={item.category} className="flex flex-col items-center h-full justify-end">
                <span className="font-mono tabular-nums text-sm lg:text-base font-bold text-[#0F1E36] mb-1.5">
                  {item.pct.toFixed(1)}%
                </span>
                <div className="w-full max-w-[72px] h-full flex items-end bg-[#F1F5F9]">
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_OUT }}
                    style={{ height: `${item.pct}%`, originY: 1 }}
                    className={`w-full ${ok ? 'bg-[#0F294A]' : 'bg-[#B91C1C]'}`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-4 gap-4 pt-3 text-center text-sm">
          {WEB_USABILITY_CATEGORIES.map((item) => (
            <div key={item.category}>
              <div className="font-semibold text-[#0F1E36] truncate">{item.category}</div>
              <div className="font-mono text-xs text-[#64748B]">
                {item.passed}/{item.total} · {item.remark}
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-sm lg:text-base text-[#334155] pt-3 border-t border-[#E2E8F0] leading-snug">
        <strong className="text-[#0F1E36]">Explanation: </strong>
        Identity passed (88.9%), while Navigation (64.3%), Accessibility (58.8%), and Content (47.4%) all failed.
      </p>
    </div>
  );
}

export function WcagPrincipleChart() {
  return (
    <div className="flex flex-col h-full justify-between gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
        <h3 className="font-serif text-xl font-semibold text-[#0F1E36]">WCAG 2.1 Compliance</h3>
        <span className="font-mono tabular-nums text-base font-bold text-[#B91C1C]">
          12 / 29 (41.38%)
        </span>
      </div>

      <div className="space-y-4 my-auto">
        {WCAG_PRINCIPLES.map((item, idx) => (
          <div key={item.principle} className="space-y-1.5">
            <div className="flex items-baseline justify-between text-base">
              <span className="font-semibold text-[#0F1E36]">{item.principle}</span>
              <span className="font-mono tabular-nums text-sm font-bold text-[#0F1E36]">
                {item.passed}/{item.total} ·{' '}
                <span className={item.pct === 0 ? 'text-[#B91C1C]' : 'text-[#0F1E36]'}>
                  {item.pct.toFixed(1)}%
                </span>
              </span>
            </div>
            <div className="h-3.5 w-full bg-[#F1F5F9] overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_OUT }}
                style={{ width: `${Math.max(item.pct, 2)}%`, originX: 0 }}
                className={`h-full ${
                  item.pct >= 60
                    ? 'bg-[#0F766E]'
                    : item.pct > 0
                      ? 'bg-[#B45309]'
                      : 'bg-[#B91C1C]'
                }`}
              />
            </div>
            <div className="text-sm text-[#64748B] leading-snug">{item.barrier}</div>
          </div>
        ))}
      </div>

      <p className="text-sm text-[#334155] pt-3 border-t border-[#E2E8F0] leading-snug">
        <strong className="text-[#0F1E36]">Explanation: </strong>
        0% Robust means screen readers fail on empty buttons and untitled iframes.
      </p>
    </div>
  );
}

export function WaveLighthouseChart() {
  return (
    <div className="flex flex-col h-full justify-between gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
        <h3 className="font-serif text-xl font-semibold text-[#0F1E36]">
          WAVE &amp; Lighthouse Scans (7 Pages)
        </h3>
        <span className="text-sm font-mono text-[#64748B]">Nov 26, 2026</span>
      </div>

      <div className="flex-1 overflow-auto border border-[#E2E8F0] rounded-md">
        <table className="w-full text-left border-collapse text-sm lg:text-base">
          <thead>
            <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#0F1E36] font-semibold">
              <th className="py-2.5 px-3">Page</th>
              <th className="py-2.5 px-2 text-right">Errors</th>
              <th className="py-2.5 px-2 text-right">Contrast</th>
              <th className="py-2.5 px-2 text-right">Alerts</th>
              <th className="py-2.5 px-2 text-right">AIM</th>
              <th className="py-2.5 px-2 text-right">LH Acc.</th>
              <th className="py-2.5 px-3 text-right">LH Perf.</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {WAVE_LIGHTHOUSE_PAGES.map((row) => (
              <tr key={row.page}>
                <td className="py-2.5 px-3 font-medium text-[#0F1E36]">{row.page}</td>
                <td
                  className={`py-2.5 px-2 text-right font-mono tabular-nums font-bold ${
                    row.waveErrors >= 20 ? 'text-[#B91C1C]' : 'text-[#0F1E36]'
                  }`}
                >
                  {row.waveErrors}
                </td>
                <td
                  className={`py-2.5 px-2 text-right font-mono tabular-nums font-semibold ${
                    row.contrastErrors > 0 ? 'text-[#B91C1C]' : 'text-[#64748B]'
                  }`}
                >
                  {row.contrastErrors}
                </td>
                <td
                  className={`py-2.5 px-2 text-right font-mono tabular-nums font-semibold ${
                    row.waveAlerts >= 100 ? 'text-[#B45309]' : 'text-[#334155]'
                  }`}
                >
                  {row.waveAlerts}
                </td>
                <td
                  className={`py-2.5 px-2 text-right font-mono tabular-nums font-bold ${
                    row.aimScore < 6 ? 'text-[#B91C1C]' : 'text-[#0F766E]'
                  }`}
                >
                  {row.aimScore.toFixed(1)}
                </td>
                <td className="py-2.5 px-2 text-right font-mono tabular-nums text-[#0F1E36]">
                  {row.lhAccess}
                </td>
                <td
                  className={`py-2.5 px-3 text-right font-mono tabular-nums font-bold ${
                    row.lhPerf < 65 ? 'text-[#B91C1C]' : 'text-[#0F766E]'
                  }`}
                >
                  {row.lhPerf}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-sm lg:text-base text-[#334155] pt-3 border-t border-[#E2E8F0] leading-snug">
        <strong className="text-[#0F1E36]">Explanation: </strong>
        139 errors and 318 alerts total. Contact Us logged 79 errors (76 empty buttons), while Homepage had 272 alerts and an 18.5s LCP (Perf 59).
      </p>
    </div>
  );
}

export function HeuristicBarChart() {
  const meanLinePct = (2.73 / 5) * 100;

  return (
    <div className="flex flex-col h-full justify-between gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
        <h3 className="font-serif text-xl font-semibold text-[#0F1E36]">
          Mean Ratings by Heuristic (1–5 Scale)
        </h3>
        <div className="flex items-center gap-4 text-sm font-medium">
          <span className="flex items-center gap-1.5 text-[#0F766E]">
            <span className="w-3 h-3 bg-[#0F766E] inline-block" /> Agree (≥3.4)
          </span>
          <span className="flex items-center gap-1.5 text-[#0F294A]">
            <span className="w-3 h-3 bg-[#0F294A] inline-block" /> Neutral
          </span>
          <span className="flex items-center gap-1.5 text-[#B91C1C]">
            <span className="w-3 h-3 bg-[#B91C1C] inline-block" /> Disagree (&lt;2.6)
          </span>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-10 gap-2.5 items-end h-60 pt-6 pb-1 relative border-b border-[#CBD5E1]">
          <div
            className="absolute left-0 right-0 border-t-2 border-dashed border-[#0F1E36]/60 pointer-events-none z-10 flex justify-end"
            style={{ bottom: `${meanLinePct}%` }}
          >
            <span className="text-xs font-mono tabular-nums bg-[#FFFFFF] text-[#0F1E36] px-1.5 -mt-3 font-semibold">
              Mean = 2.73
            </span>
          </div>

          {HEURISTIC_DATA.map((h, idx) => {
            const pct = (h.overall / 5) * 100;
            const barColor =
              h.interpretation === 'Agree (High)'
                ? 'bg-[#0F766E]'
                : h.interpretation === 'Disagree (Low)'
                  ? 'bg-[#B91C1C]'
                  : 'bg-[#0F294A]';

            return (
              <div key={h.code} className="flex flex-col items-center h-full justify-end">
                <span className="font-mono tabular-nums text-xs lg:text-sm font-bold text-[#0F1E36] mb-1">
                  {h.overall.toFixed(2)}
                </span>
                <div className="w-full h-full flex items-end bg-[#F1F5F9]">
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.5, delay: idx * 0.03, ease: EASE_OUT }}
                    style={{ height: `${pct}%`, originY: 1 }}
                    className={`w-full ${barColor}`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-10 gap-2.5 pt-2.5 text-center">
          {HEURISTIC_DATA.map((h) => (
            <div key={h.code} className="font-mono tabular-nums text-sm font-semibold text-[#334155]">
              {h.code}
            </div>
          ))}
        </div>
      </div>

      <p className="text-sm lg:text-base text-[#334155] pt-3 border-t border-[#E2E8F0] leading-snug">
        <strong className="text-[#0F1E36]">Explanation: </strong>
        Only H1 System Status (3.49) passed in Agree. H7 Efficiency (2.31), H8 Minimalist UI (2.36), and H9 Error Recovery (2.49) all failed in Disagree.
      </p>
    </div>
  );
}

export function CohortRadarChart() {
  const size = 360;
  const center = size / 2;
  const maxRadius = 132;
  const levels = [1, 2, 3, 4, 5];

  const getPoint = (axisIdx: number, value: number) => {
    const angle = (Math.PI * 2 * axisIdx) / 10 - Math.PI / 2;
    const r = (value / 5) * maxRadius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const buildPolygonPoints = (key: 'prof' | 'general' | 'pwd') =>
    HEURISTIC_DATA.map((h, i) => {
      const pt = getPoint(i, h[key]);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    }).join(' ');

  return (
    <div className="flex flex-col items-center justify-center h-full gap-3">
      <div className="flex flex-wrap items-center justify-center gap-5 text-sm lg:text-base">
        {COHORT_SUMMARY.map((c) => (
          <span key={c.id} className="flex items-center gap-2 font-semibold text-[#0F1E36]">
            <span className="w-3.5 h-3.5 inline-block" style={{ backgroundColor: c.color }} />
            {c.name} ({c.mean.toFixed(2)})
          </span>
        ))}
      </div>

      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full max-w-[330px] h-auto overflow-visible"
        role="img"
        aria-label="Radar chart comparing Professionals, General Users, and PWDs/Seniors across Nielsen's 10 Heuristics"
      >
        {levels.map((lvl) => {
          const r = (lvl / 5) * maxRadius;
          const pts = Array.from({ length: 10 }, (_, i) => {
            const p = getPoint(i, lvl);
            return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          }).join(' ');
          return (
            <g key={lvl}>
              <polygon
                points={pts}
                fill="none"
                stroke={lvl === 3 ? '#94A3B8' : '#E2E8F0'}
                strokeDasharray={lvl === 3 ? '4 3' : undefined}
                strokeWidth={1.2}
              />
              <text
                x={center + 5}
                y={center - r + 4}
                className="fill-[#64748B] text-[12px] font-mono font-semibold tabular-nums"
              >
                {lvl}
              </text>
            </g>
          );
        })}

        {HEURISTIC_DATA.map((h, i) => {
          const outer = getPoint(i, 5);
          const labelPos = getPoint(i, 5.75);
          return (
            <g key={h.code}>
              <line x1={center} y1={center} x2={outer.x} y2={outer.y} stroke="#E2E8F0" strokeWidth={1} />
              <text
                x={labelPos.x}
                y={labelPos.y + 4}
                textAnchor="middle"
                className="text-[14px] font-mono font-semibold tabular-nums fill-[#334155]"
              >
                {h.code}
              </text>
            </g>
          );
        })}

        <motion.polygon
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          style={{ transformOrigin: `${center}px ${center}px` }}
          points={buildPolygonPoints('prof')}
          fill="#0F294A"
          fillOpacity={0.08}
          stroke="#0F294A"
          strokeWidth={2.5}
        />
        <motion.polygon
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.05, ease: EASE_OUT }}
          style={{ transformOrigin: `${center}px ${center}px` }}
          points={buildPolygonPoints('general')}
          fill="#0F766E"
          fillOpacity={0.06}
          stroke="#0F766E"
          strokeWidth={2.5}
          strokeDasharray="5 3"
        />
        <motion.polygon
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT }}
          style={{ transformOrigin: `${center}px ${center}px` }}
          points={buildPolygonPoints('pwd')}
          fill="#B91C1C"
          fillOpacity={0.12}
          stroke="#B91C1C"
          strokeWidth={2.5}
        />
      </svg>
    </div>
  );
}
