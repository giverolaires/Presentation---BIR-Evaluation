export interface SlideMeta {
  id: number;
  chapter: string;
  title: string;
  subtitle: string;
  speakerNotes: string[];
}

export const RESEARCH_META = {
  title:
    'A Quantitative Evaluation of the Usability and Accessibility of the Bureau of Internal Revenue (BIR) Website Using WCAG 2.1 and Nielsen’s 10 Heuristics Principles',
  shortTitle: 'BIR Website Usability & Accessibility',
  institution: 'Davao del Norte State College',
  course: 'ITSPEC5 · Research Presentation',
  adviser: 'Khristine Brylle Mancao, PhD',
  date: 'November 2026',
  targetUrl: 'bir.gov.ph',
  authors: [
    'Aires Jhoy J. Giverola',
    'Kathy Claire S. Laureto',
    'Marvin Ken P. Tumando',
  ],
};

export const SLIDES: SlideMeta[] = [
  {
    id: 1,
    chapter: 'Cover · Presentation Outline',
    title: 'Evaluating the BIR National Tax Portal',
    subtitle: 'WCAG 2.1 & Nielsen’s 10 Heuristics Audit',
    speakerNotes: [
      'Good morning to our panel and adviser, Dr. Khristine Brylle Mancao. We present our quantitative usability and accessibility evaluation of bir.gov.ph.',
      'Our presentation follows seven sections: Background, Objectives, Scope & Methodology, Evaluation Results & Key Findings, Recommendations, Proposed Prototypes, and Conclusion.',
      'Key verdict: strong identity (88.89%), yet Stage 1 Web Presence (64.00%), Noncompliant Usability (64.71%), 41.38% WCAG 2.1 conformance, and Neutral heuristic mean (2.73 / 5.00).',
    ],
  },
  {
    id: 2,
    chapter: '01 · Background of the Study',
    title: 'Background of the Study',
    subtitle: 'RA 7277 Accessibility Mandate vs. National Agency Benchmark',
    speakerNotes: [
      'The BIR portal (bir.gov.ph) connects millions of Filipino taxpayers to ORUS, eFPS, eBIRForms, and ePay.',
      'Republic Act No. 7277 mandates accessible Philippine government websites, yet BIR was excluded from the 2024–2025 national audit of 27 agencies (Bokingkito et al., 2025).',
      'Compared to the 27-agency average, BIR leads in informational publishing (64.00% vs. 53.43%) but lags sharply in Web Usability (64.71% vs. 82.50%).',
    ],
  },
  {
    id: 3,
    chapter: '02 · Objectives of the Study',
    title: 'Objectives of the Study',
    subtitle: 'Five Specific Research Aims Across Audits, Users & Prototypes',
    speakerNotes: [
      'Our general objective is to evaluate the usability and accessibility of bir.gov.ph using WCAG-aligned e-Government checkpoints and Nielsen’s 10 heuristics, and propose evidence-based redesigns.',
      'Specifically, we audited 6 public pages, surveyed 30 respondents across 3 cohorts, compared 4 core usability metrics, linked the 3 lowest heuristics to audit failures, and built before-and-after UI prototypes.',
    ],
  },
  {
    id: 4,
    chapter: '03 · Scope & Methodology',
    title: 'Scope & Limitations',
    subtitle: 'Public-Facing BIR Pages, Privacy Boundaries & Sample Limits',
    speakerNotes: [
      'We evaluated public-facing BIR pages: Homepage, eServices directory (ORUS, eFPS, eBIRForms), BIR Forms, Advisories, Citizen’s Charter, Contact/Help, plus eFPS login, ORUS outage, and Error 503 screens.',
      'For RA 10173 privacy protection, no TINs, passwords, or financial transactions were accessed.',
      'Limitations include a purposive sample of 30 participants, no physical-disability subgroup, and a focused page audit rather than formal WCAG certification.',
    ],
  },
  {
    id: 5,
    chapter: '03 · Scope & Methodology',
    title: 'Methodology & Participant Cohorts',
    subtitle: 'Triangulating Technical Audits with 30 Human Evaluators',
    speakerNotes: [
      'We used an Input-Process-Output (IPO) design combining 24 WCAG 2.1 checkpoints, Philippine e-Gov checklists, and a 50-item Likert survey.',
      'Thirty participants (10 IT/UX Professionals, 10 PWDs & Seniors, 10 General Users) completed six public information-finding tasks independently.',
      'All 10 General Users accessed the site via smartphones; 9 of 10 in the PWD/Senior group were PWDs and 3 were seniors aged 60+.',
    ],
  },
  {
    id: 6,
    chapter: '04 · Evaluation Results & Key Findings',
    title: 'Web Presence & Web Usability Audits',
    subtitle: 'Strong Stage 1 Publishing vs. Noncompliant Usability (64.71%)',
    speakerNotes: [
      'Web Presence passed Stage 1 (96.15%) but failed Stage 2 (76.47%, short of 80%), capping overall maturity at Stage 1 (64.00%).',
      'Transactional (50.00%) and Connected (20.00%) stages dropped sharply due to fragmented external systems and missing citizen engagement tools.',
      'Web Usability scored 64.71% (Noncompliant): Identity passed at 88.89%, while Navigation (64.29%), Accessibility (58.82%), and Content (47.37%) failed.',
    ],
  },
  {
    id: 7,
    chapter: '04 · Evaluation Results & Key Findings',
    title: 'WCAG 2.1 & Automated Scan Results',
    subtitle: '41.38% WCAG Compliance & 139 WAVE Errors Across 7 Pages',
    speakerNotes: [
      'Across 29 mapped WCAG 2.1 items, overall compliance was 41.38%: Operable (66.67%), Understandable (50.00%), Perceivable (27.27%), and Robust (0.00%).',
      'Contact Us logged 79 WAVE errors (76 empty buttons + 2 unlabeled linked images, AIM 2.8).',
      'Homepage logged 26 errors, 272 alerts, and a Lighthouse Performance score of 59 due to an 18.5-second Largest Contentful Paint.',
    ],
  },
  {
    id: 8,
    chapter: '04 · Evaluation Results & Key Findings',
    title: 'Nielsen’s 10 Heuristics (N = 30)',
    subtitle: 'Overall Mean: 2.73 / 5.00 (Neutral) — Three Heuristics Failed',
    speakerNotes: [
      'Visibility of System Status (H1) scored highest at 3.49 (Agree), with 83.3% rating loading and location indicators 4 or 5.',
      'Flexibility & Efficiency (H7: 2.31), Aesthetic & Minimalist Design (H8: 2.36), and Error Recovery (H9: 2.49) all fell into the Disagree (Low) bracket.',
      'At the item level, Q34, Q36, Q39, and Q43 tied lowest at 2.20.',
    ],
  },
  {
    id: 9,
    chapter: '04 · Evaluation Results & Key Findings',
    title: 'Cohort Comparison Across User Groups',
    subtitle: 'PWDs & Seniors Rated the Portal Lowest (M = 2.54)',
    speakerNotes: [
      'Professionals scored highest (2.95), General Users middle (2.70), and PWDs & Seniors lowest (2.54, Disagree).',
      'The widest disparity was in Match Between System and Real World (H2: 0.68-point gap) due to statutory tax jargon and acronyms.',
      'All three groups rated H7, H8, and H9 in the Disagree range.',
    ],
  },
  {
    id: 10,
    chapter: '05 · Recommendations',
    title: 'Seven Core Recommendations',
    subtitle: 'Prioritized Actions for WCAG 2.1 AA & Citizen Usability',
    speakerNotes: [
      'Immediate priorities: simplify navigation with hero CTAs, declutter the 15-zone homepage, fix WCAG code defects (76 empty buttons & alt text), and humanize error screens.',
      'Ongoing priorities: structure tax advisories/eServices, guide form inputs, and run iterative testing with PWDs, seniors, and mobile taxpayers.',
    ],
  },
  {
    id: 11,
    chapter: '06 · Proposed Prototype',
    title: 'Proposed UI Prototypes (Before & After)',
    subtitle: '11 Evidence-Based Screen Redesigns (Figures 5–26)',
    speakerNotes: [
      'Based on our recommendations, we built 11 before-and-after UI prototypes targeting our lowest-rated heuristics (H7, H8, H9, H2).',
      'Each redesign preserves official BIR branding while adding clear action buttons, GMT+8 time, filterable tables, labeled inputs, and plain-English error recovery.',
    ],
  },
  {
    id: 12,
    chapter: '07 · Conclusion',
    title: 'Conclusion',
    subtitle: 'Moving From Stage 1 Publishing to Inclusive Citizen Access',
    speakerNotes: [
      'BIR establishes strong identity (88.89%) and Stage 1 publishing (96.15%), but fails usability (64.71%) and WCAG compliance (41.38%).',
      'Implementing our recommendations and UI prototypes bridges the gap for PWDs, seniors, and everyday Filipino taxpayers. Thank you.',
    ],
  },
];

export const PRESENTATION_AGENDA = [
  { num: '01', label: 'Background of the Study', slideIdx: 1 },
  { num: '02', label: 'Objectives of the Study', slideIdx: 2 },
  { num: '03', label: 'Scope & Methodology', slideIdx: 3 },
  { num: '04', label: 'Evaluation Results & Key Findings', slideIdx: 5 },
  { num: '05', label: 'Recommendations', slideIdx: 9 },
  { num: '06', label: 'Proposed UI Prototypes', slideIdx: 10 },
  { num: '07', label: 'Conclusion', slideIdx: 11 },
];

export const STUDY_OBJECTIVES = {
  general:
    'The general objective is to evaluate the usability and accessibility of the BIR website using WCAG-aligned e-Government accessibility checkpoints and Nielsen’s ten heuristics, and to propose evidence-based interface improvements.',
  specific: [
    {
      num: '01',
      text: 'Audit the homepage, eServices directory, BIR Forms section, announcements, Citizen’s Charter and contact pages against the Web Presence and Web Usability checkpoints, and report a percentage score for each stage and dimension.',
    },
    {
      num: '02',
      text: 'Collect 5-point Likert ratings from 30 purposively sampled respondents (10 professionals, 10 PWDs/seniors, 10 general users) on a 50-item questionnaire, and compute the mean per heuristic and per cohort.',
    },
    {
      num: '03',
      text: 'Compute learnability, efficiency, effectiveness and satisfaction scores from the same data and compare them across the three cohorts.',
    },
    {
      num: '04',
      text: 'Identify the three lowest-rated heuristics and link each to the audit checkpoints the site failed.',
    },
    {
      num: '05',
      text: 'Produce before-and-after prototype screens that address the highest-priority issues, completed before the November 2026 submission.',
    },
  ],
};

export const BACKGROUND_STORY = {
  lead: 'Publishing tax files on bir.gov.ph does not mean ordinary citizens can find or understand them.',
  steps: [
    {
      num: '01',
      title: 'The National Tax Portal',
      text: 'Provides forms, tax deadlines, Citizen’s Charter, and links to ORUS, eFPS, and eBIRForms for all taxpayers—including seniors and PWDs.',
    },
    {
      num: '02',
      title: 'Barriers Blocking Users',
      text: 'Legal jargon, deep menus, missing image alt text, and unlabeled inputs block everyday citizens and assistive-technology users.',
    },
    {
      num: '03',
      title: 'The Legal & Audit Gap',
      text: 'RA 7277 requires accessible government sites, yet BIR was excluded from the 2024–2025 audit of 27 Philippine agencies.',
    },
  ],
};

export const SCOPE_LIMITATIONS = {
  scope: [
    {
      label: 'Pages Audited',
      detail: 'Homepage, eServices (ORUS, eFPS, eBIRForms), BIR Forms, advisories, Citizen’s Charter, and contact pages.',
    },
    {
      label: 'Redesign Screens',
      detail: 'eFPS login, eBIRForms, ORUS maintenance, and 503 error screens reviewed for UI prototyping.',
    },
    {
      label: 'Tasks & Survey',
      detail: 'Public information-finding tasks rated via a 50-item, 5-point Likert questionnaire (Nielsen’s 10 heuristics).',
    },
    {
      label: 'Participants (N = 30)',
      detail: '10 IT/UX professionals, 10 general users, and 10 PWDs/seniors (9 PWDs, 3 seniors; 2 dual), plus WCAG 2.1 audit.',
    },
  ],
  limitations: [
    {
      label: 'No Personal or Live Data',
      detail: 'No TINs, logins, return filings, or financial data accessed; transactional eServices excluded.',
    },
    {
      label: 'Small Purposive Sample',
      detail: '10 per group is indicative, not generalizable; no physical-disability respondent in the PWD/senior cohort.',
    },
    {
      label: 'User & Device Context',
      detail: 'Ratings reflect participant perception across their own devices, internet speeds, and prior BIR experience.',
    },
    {
      label: 'Focused Audit Snapshot',
      detail: 'Covers selected pages at one timeframe (not formal WCAG 2.1 certification); redesigns are prototypes.',
    },
  ],
};

export const CONCLUSION_DETAILS = {
  headline:
    'Strong institutional identity and rich tax publishing, yet noncompliant in usability, accessibility, and transactional integration.',
  technicalBullets: [
    'Web Presence capped at Stage 1 (64.00%): passed Stage 1 (96.15%), but failed Stage 2 (76.47%), Stage 3 (50.00%), and Stage 4 (20.00%).',
    'Web Usability Noncompliant (64.71%): Identity passed (88.89%), while Navigation (64.29%), Accessibility (58.82%), and Content (47.37%) failed.',
    'WCAG 2.1 at 41.38%: driven by 0% Robust compliance, 76 empty buttons on Contact Us, missing alt text, and an 18.5s Homepage LCP.',
  ],
  userBullets: [
    '30 evaluators confirmed the gaps with a Neutral overall mean of 2.73 / 5.00; only Visibility of System Status passed (3.49).',
    'PWDs & Seniors rated the site lowest (2.54, Disagree) vs. General Users (2.70) and Professionals (2.95) due to jargon and visual crowding.',
    'Bridging this gap requires direct navigation shortcuts, decluttered layouts, WCAG 2.1 AA fixes, plain-English errors, and iterative testing.',
  ],
};

export const EXECUTIVE_KPIS = [
  {
    label: 'Web Presence',
    value: '64.00%',
    detail: 'Stage 1 Emerging (48/75)',
    status: 'warning' as const,
  },
  {
    label: 'Web Usability',
    value: '64.71%',
    detail: 'Noncompliant (<85%)',
    status: 'danger' as const,
  },
  {
    label: 'WCAG 2.1 Audit',
    value: '41.38%',
    detail: '0% Robust Compliance',
    status: 'danger' as const,
  },
  {
    label: 'Heuristic Mean',
    value: '2.73 / 5',
    detail: 'PWDs Lowest: 2.54',
    status: 'warning' as const,
  },
];

export const BENCHMARK_COMPARISON = [
  { metric: 'Overall Web Presence', bir: 64.0, national: 53.43 },
  { metric: 'Stage 1 · Emerging', bir: 96.15, national: 79.34 },
  { metric: 'Stage 3 · Transactional', bir: 50.0, national: 40.74 },
  { metric: 'Stage 4 · Connected', bir: 20.0, national: 18.52 },
  { metric: 'Overall Web Usability', bir: 64.71, national: 82.5 },
];

export const WEB_PRESENCE_STAGES = [
  {
    stage: 'Stage 1 · Emerging',
    short: 'Stage 1',
    passed: 25,
    total: 26,
    pct: 96.15,
    remark: 'Passed',
    note: 'Passed (≥80%). Only missed PST clock widget.',
  },
  {
    stage: 'Stage 2 · Enhanced',
    short: 'Stage 2',
    passed: 13,
    total: 17,
    pct: 76.47,
    remark: 'Failed',
    note: 'Failed (3.53 pts below 80%). Missing sitemap & language toggle.',
  },
  {
    stage: 'Stage 3 · Transactional',
    short: 'Stage 3',
    passed: 6,
    total: 12,
    pct: 50.0,
    remark: 'Failed',
    note: 'Failed. Fragmented external portals; no unified SSO.',
  },
  {
    stage: 'Stage 4 · Connected',
    short: 'Stage 4',
    passed: 4,
    total: 20,
    pct: 20.0,
    remark: 'Failed',
    note: 'Failed. No public polls, forums, or live support.',
  },
];

export const WEB_USABILITY_CATEGORIES = [
  {
    category: 'Identity',
    passed: 16,
    total: 18,
    pct: 88.89,
    remark: 'Partial',
    note: 'Strong branding, Transparency Seal & official contacts.',
  },
  {
    category: 'Navigation',
    passed: 9,
    total: 14,
    pct: 64.29,
    remark: 'Failed',
    note: 'No sitemap, vague "more" links & 15 stacked zones.',
  },
  {
    category: 'Accessibility',
    passed: 10,
    total: 17,
    pct: 58.82,
    remark: 'Failed',
    note: '18.5s LCP, missing alt text & 76 empty buttons.',
  },
  {
    category: 'Content',
    passed: 9,
    total: 19,
    pct: 47.37,
    remark: 'Failed',
    note: 'No meta descriptions, skipped headings & tax jargon.',
  },
];

export const WCAG_PRINCIPLES = [
  {
    principle: 'Perceivable',
    passed: 3,
    total: 11,
    pct: 27.27,
    barrier: 'Missing alt text on banners & scanned advisories.',
  },
  {
    principle: 'Operable',
    passed: 6,
    total: 9,
    pct: 66.67,
    barrier: 'Vague links ("I-CLICK DITO") & heavy mobile scroll.',
  },
  {
    principle: 'Understandable',
    passed: 3,
    total: 6,
    pct: 50.0,
    barrier: 'Complex tax acronyms, unlabeled inputs & raw 503 errors.',
  },
  {
    principle: 'Robust',
    passed: 0,
    total: 3,
    pct: 0.0,
    barrier: '76 empty buttons & untitled iframes break screen readers.',
  },
];

export const WAVE_LIGHTHOUSE_PAGES = [
  {
    page: 'Homepage',
    path: '/home',
    waveErrors: 26,
    contrastErrors: 0,
    waveAlerts: 272,
    aimScore: 5.2,
    lhAccess: 86,
    lhPerf: 59,
    highlight: '272 alerts · 18.5s Largest Contentful Paint (LCP).',
  },
  {
    page: 'Transparency Seal',
    path: '/transparency-seal',
    waveErrors: 5,
    contrastErrors: 0,
    waveAlerts: 15,
    aimScore: 8.5,
    lhAccess: 86,
    lhPerf: 67,
    highlight: '15 alerts across long ungrouped disclosure list.',
  },
  {
    page: 'Annual Report',
    path: '/bir-annual-report',
    waveErrors: 4,
    contrastErrors: 0,
    waveAlerts: 5,
    aimScore: 8.7,
    lhAccess: 85,
    lhPerf: 90,
    highlight: 'Best AIM Score (8.7) & Performance (90).',
  },
  {
    page: 'Collection Stats',
    path: '/collection-statistics',
    waveErrors: 6,
    contrastErrors: 0,
    waveAlerts: 6,
    aimScore: 7.8,
    lhAccess: 85,
    lhPerf: 79,
    highlight: '6 WAVE errors on tax collection tables.',
  },
  {
    page: 'BIR History',
    path: '/history',
    waveErrors: 15,
    contrastErrors: 0,
    waveAlerts: 2,
    aimScore: 6.4,
    lhAccess: 85,
    lhPerf: 80,
    highlight: '15 WAVE errors from skipped headings & missing alt text.',
  },
  {
    page: 'eServices',
    path: '/eServices',
    waveErrors: 4,
    contrastErrors: 4,
    waveAlerts: 16,
    aimScore: 7.6,
    lhAccess: 81,
    lhPerf: 63,
    highlight: 'Only page with Contrast Errors (4) & lowest LH Access (81).',
  },
  {
    page: 'Contact Us',
    path: '/contactus',
    waveErrors: 79,
    contrastErrors: 0,
    waveAlerts: 2,
    aimScore: 2.8,
    lhAccess: 85,
    lhPerf: 76,
    highlight: '79 errors: 76 empty buttons + 2 unlabeled linked images.',
  },
];

export interface HeuristicRow {
  code: string;
  name: string;
  shortName: string;
  prof: number;
  pwd: number;
  general: number;
  overall: number;
  sd: number;
  interpretation: 'Agree (High)' | 'Neutral (Average)' | 'Disagree (Low)';
  finding: string;
}

export const HEURISTIC_DATA: HeuristicRow[] = [
  {
    code: 'H1',
    name: 'Visibility of System Status',
    shortName: 'System Status',
    prof: 3.82,
    pwd: 3.18,
    general: 3.48,
    overall: 3.49,
    sd: 0.56,
    interpretation: 'Agree (High)',
    finding: 'Highest score (3.49). 83.3% rated loading & location cues 4–5.',
  },
  {
    code: 'H2',
    name: 'Match System & Real World',
    shortName: 'Real-World Match',
    prof: 3.24,
    pwd: 2.56,
    general: 2.8,
    overall: 2.87,
    sd: 0.47,
    interpretation: 'Neutral (Average)',
    finding: 'Widest cohort gap (0.68 pts): tax jargon blocked PWDs & seniors.',
  },
  {
    code: 'H3',
    name: 'User Control and Freedom',
    shortName: 'User Control',
    prof: 3.02,
    pwd: 2.64,
    general: 2.78,
    overall: 2.81,
    sd: 0.41,
    interpretation: 'Neutral (Average)',
    finding: 'External portals lack clear return pathways to main site.',
  },
  {
    code: 'H4',
    name: 'Consistency and Standards',
    shortName: 'Consistency',
    prof: 3.16,
    pwd: 2.64,
    general: 2.8,
    overall: 2.87,
    sd: 0.48,
    interpretation: 'Neutral (Average)',
    finding: 'Legacy eServices (eFPS, eBIRForms) break main portal UI patterns.',
  },
  {
    code: 'H5',
    name: 'Error Prevention',
    shortName: 'Error Prevention',
    prof: 2.92,
    pwd: 2.42,
    general: 2.72,
    overall: 2.69,
    sd: 0.41,
    interpretation: 'Neutral (Average)',
    finding: 'No pre-click guidance before entering external filing portals.',
  },
  {
    code: 'H6',
    name: 'Recognition vs. Recall',
    shortName: 'Recognition',
    prof: 2.86,
    pwd: 2.52,
    general: 2.68,
    overall: 2.69,
    sd: 0.41,
    interpretation: 'Neutral (Average)',
    finding: 'Forces taxpayers to memorize BIR form numbers & acronyms.',
  },
  {
    code: 'H7',
    name: 'Flexibility & Efficiency',
    shortName: 'Efficiency',
    prof: 2.52,
    pwd: 2.16,
    general: 2.24,
    overall: 2.31,
    sd: 0.5,
    interpretation: 'Disagree (Low)',
    finding: 'Lowest across ALL 3 cohorts. 80% rated repeated searching 1–2.',
  },
  {
    code: 'H8',
    name: 'Aesthetic & Minimalist Design',
    shortName: 'Minimalist UI',
    prof: 2.46,
    pwd: 2.32,
    general: 2.3,
    overall: 2.36,
    sd: 0.45,
    interpretation: 'Disagree (Low)',
    finding: '15 stacked homepage zones cause crowding & poor readability (2.20).',
  },
  {
    code: 'H9',
    name: 'Error Recovery',
    shortName: 'Error Recovery',
    prof: 2.6,
    pwd: 2.42,
    general: 2.44,
    overall: 2.49,
    sd: 0.51,
    interpretation: 'Disagree (Low)',
    finding: '83.3% rated recovery paths 1–2 due to raw HTTP 503 dead ends.',
  },
  {
    code: 'H10',
    name: 'Help & Documentation',
    shortName: 'Help & Docs',
    prof: 2.86,
    pwd: 2.58,
    general: 2.76,
    overall: 2.73,
    sd: 0.5,
    interpretation: 'Neutral (Average)',
    finding: 'Contacts visible, but Chatbot Revie offline & FAQs lack step guides.',
  },
];

export const COHORT_SUMMARY = [
  {
    id: 'prof',
    name: 'Professionals',
    code: 'P1–P10',
    n: 10,
    mean: 2.95,
    level: 'Neutral',
    profile: 'IT practitioners, web devs & UI/UX experts.',
    color: '#0F294A',
  },
  {
    id: 'general',
    name: 'General Users',
    code: 'GU1–GU10',
    n: 10,
    mean: 2.7,
    level: 'Neutral',
    profile: 'Everyday taxpayers (10/10 on smartphone).',
    color: '#0F766E',
  },
  {
    id: 'pwd',
    name: 'PWDs & Seniors',
    code: 'PWD1–PWD10',
    n: 10,
    mean: 2.54,
    level: 'Disagree (Low)',
    profile: '9 PWDs & 3 seniors aged 60+ (2 dual).',
    color: '#B91C1C',
  },
];

export const PERSONAS = [
  {
    cohort: 'General User',
    name: 'Angela Mae Santos, 23',
    role: 'First-Time Taxpayer · Mobile',
    barrier: 'Confusing tax acronyms & too many menu choices.',
  },
  {
    cohort: 'Professional',
    name: 'Kevin James Mendoza, 29',
    role: 'Web Developer · Desktop',
    barrier: '76 empty buttons, inconsistent portals & raw 503 dumps.',
  },
  {
    cohort: 'PWD & Senior',
    name: 'Daniel Cruz, 32 & Lourdes Garcia, 66',
    role: 'Low-Vision Magnifier & Senior Citizen',
    barrier: 'Zoom clipping, scanned image advisories & small text.',
  },
];

export const BARRIER_LINKAGES = [
  {
    heuristic: 'H7 · Efficiency (M = 2.31)',
    failedCheckpoints: 'Navigation (64.29%) · Stage 3 (50.00%)',
    evidence: '80% rated repeated searching 1–2; unguided external portal handoffs.',
    fix: 'Hero quick-action CTAs & searchable forms/issuances tables.',
  },
  {
    heuristic: 'H8 · Minimalist UI (M = 2.36)',
    failedCheckpoints: 'Content (47.37%) · Perceivable (27.27%)',
    evidence: '0 WAVE contrast errors yet 2.20 readability from 15 stacked zones.',
    fix: 'Decluttered visual hierarchy & optimized hero media (vs. 18.5s LCP).',
  },
  {
    heuristic: 'H9 · Error Recovery (M = 2.49)',
    failedCheckpoints: 'WCAG Robust (0.00%) · Contact Us (79 Errors)',
    evidence: '83.3% failed recovery paths; raw HTTP 503 F5 code dumps.',
    fix: 'Plain-language outage cards with Retry, Go Back & Hotline buttons.',
  },
  {
    heuristic: 'H2 · Real-World Match (0.68 Gap)',
    failedCheckpoints: 'Understandable (50.00%) · Missing Alt Text',
    evidence: '0.68-pt gap (Prof 3.24 vs. PWD 2.56) from jargon & "more" links.',
    fix: 'Plain-language labels, target user badges & descriptive links.',
  },
];

export const RECOMMENDATIONS = [
  {
    num: '01',
    title: 'Simplify website navigation',
    shortAction: 'Direct hero CTAs, structured menus & faster search.',
    target: 'H7 (2.31) · Navigation (64.29%)',
    prototypeRef: 'Figs. 5–6 · Landing Hero',
    action:
      'Provide direct access to frequently used tax services, forms, and deadlines; structure menus and improve search so users reach goals in fewer steps.',
    priority: 'Immediate',
  },
  {
    num: '02',
    title: 'Improve layout and readability',
    shortAction: 'Cut visual clutter, standardize spacing & headings.',
    target: 'H8 (2.36) · 18.5s Homepage LCP',
    prototypeRef: 'Figs. 7–10 · Tax Reminder & Quick Links',
    action:
      'Reduce visual clutter, keep spacing consistent, and use distinct headings to make information easier to read while retaining BIR’s official look and feel.',
    priority: 'Immediate',
  },
  {
    num: '03',
    title: 'Organize tax information and online services',
    shortAction: 'Categorized advisories, descriptions & action buttons.',
    target: 'H2 (2.87) · Content (47.37%)',
    prototypeRef: 'Figs. 11–14 · Issuances & eServices',
    action:
      'Structure announcements, statutory publications, and e-services with clear descriptions and action buttons to guide taxpayers to the right resource.',
    priority: 'Structural',
  },
  {
    num: '04',
    title: 'Strengthen web accessibility',
    shortAction: 'WCAG 2.1 AA contrast, alt text & keyboard support.',
    target: 'WCAG Robust (0%) · 79 Contact Us Errors',
    prototypeRef: 'Figs. 23–26 · Transparency & Careers',
    action:
      'Adhere to WCAG 2.1 Level AA standards by enhancing color contrast, adding proper alt text, and ensuring keyboard and assistive technology support.',
    priority: 'Critical',
  },
  {
    num: '05',
    title: 'Improve forms and input guidance',
    shortAction: 'Clear field labels, consistent inputs & brief hints.',
    target: 'H5 (2.69) · H6 (2.69)',
    prototypeRef: 'Figs. 15–18 · eFPS & eBIRForms',
    action:
      'Provide clear labeling, consistent inputs, and concise instructions to prevent confusion and user errors.',
    priority: 'Workflow',
  },
  {
    num: '06',
    title: 'Provide helpful error and maintenance messages',
    shortAction: 'Plain-English outages with Retry & Home buttons.',
    target: 'H9 (2.49) · Q43 (2.20)',
    prototypeRef: 'Figs. 19–22 · ORUS & Error 503',
    action:
      'Explain service outages in plain English and offer recovery options such as retrying, returning to the homepage, or contacting technical support.',
    priority: 'Quick Win',
  },
  {
    num: '07',
    title: 'Conduct regular usability and accessibility testing',
    shortAction: 'Test updates with PWDs, seniors & everyday users.',
    target: 'RA 7277 · PWD Mean (2.54)',
    prototypeRef: 'N = 30 Validation Loop',
    action:
      'Assess proposed improvements with general users, professionals, persons with disabilities, and senior citizens prior to implementation.',
    priority: 'Ongoing',
  },
];
