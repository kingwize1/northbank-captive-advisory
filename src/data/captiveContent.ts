export interface OfferPhase {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  headline: string;
  summary: string;
  deliverables: string[];
  duration: string;
  fee: string;
  depositRule: string;
  cpaRole: string;
  providerRole: string;
  curvePoints: string;
}

export interface IndustryProfile {
  id: string;
  name: string;
  risks: string;
  premiumRange: string;
  fit: string;
  iconType:
    | 'construction'
    | 'healthcare'
    | 'realestate'
    | 'manufacturing'
    | 'logistics'
    | 'staffing'
    | 'saas'
    | 'familyoffice';
}

export interface BenchRole {
  initials: string;
  role: string;
  credential: string;
  fee: string;
  responsibility: string;
  arcOffset: number;
}

export interface DomicileRow {
  domicile: string;
  minCapital: string;
  premiumTax: string;
  licenseFees: string;
  speed: string;
  bestFor: string;
}

export const KEY_BENCHMARKS_TICKER = [
  { label: 'IRC §831(B) 2026 CAP', value: '$2.9M', tag: 'REV. PROC. 2025-32' },
  { label: 'IRC §831(B) 2027 CAP', value: '$3.0M', tag: 'REV. PROC. 2026-35' },
  { label: 'U.S. PURE CAPTIVE CAPITAL', value: '$250K MIN', tag: 'VT · UT · TN · DE' },
  { label: 'READINESS SPRINT FEE', value: '$5K–$15K', tag: 'FLAT · 1–2 WKS' },
  { label: 'FEASIBILITY & DESIGN', value: '$20K–$50K', tag: 'FLAT · 4–8 WKS' },
  { label: 'IMPLEMENTATION PARTNERSHIP', value: '$50K–$150K', tag: '3–6 MOS' },
  { label: 'ANNUAL CAPTIVE COUNSEL', value: '$25K–$75K/YR', tag: '12 MOS' },
  { label: 'TYPICAL SETUP COST', value: '$50K–$150K', tag: 'EXCL. CAPITAL' },
  { label: 'TYPICAL ANNUAL RUN COST', value: '$25K–$75K/YR', tag: 'ONGOING OPS' },
  { label: 'ALL-IN YEAR-1 COMMITMENT', value: '$100K–$250K', tag: '+ $250K+ CAPITAL' },
  { label: 'SCORECARD THRESHOLD', value: '80+ STRONG', tag: '60–79 CONDITIONAL' },
  { label: 'T.D. 10029 LOSS RATIOS', value: '30% / 60%', tag: 'FORM 8886 RULES' },
  { label: 'RISK DISTRIBUTION SAFE HARBOR', value: '12+ INSUREDS', tag: 'REV. RUL. 2002-89/90' },
];

export const OFFER_LADDER: OfferPhase[] = [
  {
    id: 'readiness',
    number: '01',
    title: 'Captive Readiness Sprint',
    shortTitle: 'Readiness Sprint',
    headline: 'Decide if a captive fits before spending $50,000+.',
    summary:
      'A disciplined, fixed-fee diagnostic engineered to verify risk substance, screen out IRS red flags, align your current CPA early, and produce an objective Go / No-Go recommendation.',
    deliverables: [
      'Completed 100-point Captive Qualification Scorecard & 15-point red-flag audit',
      'Mandatory Joint Assessment Meeting with your current CPA & tax counsel',
      'Preliminary risk-retention feasibility memo, all-in Year-1 budget & 3–9 month timeline',
      'Written Go / Conditional / No-Go recommendation (including non-captive alternatives)',
    ],
    duration: '1–2 weeks',
    fee: '$5,000–$15,000',
    depositRule: '50% deposit at engagement · 50% at delivery',
    cpaRole: 'Joint CPA Assessment Meeting during Week 1–2',
    providerRole: 'Loss-run & current commercial policy baseline collection',
    curvePoints: 'M 10 92 Q 90 88, 170 74 T 330 48 T 490 22',
  },
  {
    id: 'feasibility',
    number: '02',
    title: 'Feasibility & Design',
    shortTitle: 'Feasibility & Design',
    headline: 'Actuarial precision, entity architecture, and domicile rigor.',
    summary:
      'We quarterback your independent credentialed actuary, captive attorney, and CPA to build a 30–50 page institutional feasibility study that satisfies state regulators and common-law insurance standards.',
    deliverables: [
      'Comprehensive risk assessment & line-by-line commercial vs. captive coverage matrix',
      'Coordinated independent actuarial premium study, loss reserves & 1-in-100-year stress test',
      '5-year financial pro forma, capital adequacy modeling & Section 831(b) diversification check',
      'Entity structure design, domicile comparison (VT, UT, TN, DE), exit plan & Form 8886 review',
    ],
    duration: '4–8 weeks',
    fee: '$20,000–$50,000',
    depositRule: 'Flat fee · 50% deposit · Zero success fees',
    cpaRole: 'CPA leads tax analysis, §831(b)/§953(d) & Form 8886 assessment',
    providerRole: 'Licensed commercial broker benchmarks commercial market gaps',
    curvePoints: 'M 10 95 Q 110 80, 210 62 T 370 36 T 490 16',
  },
  {
    id: 'implementation',
    number: '03',
    title: 'Implementation Partnership',
    shortTitle: 'Implementation',
    headline: 'Quarterbacked execution through Certificate of Authority.',
    summary:
      'We manage every workstream, milestone, and specialist handoff — coordinating formation counsel, approved captive manager, actuary, banking, and licensed commercial insurance placement — without ever selling insurance.',
    deliverables: [
      'End-to-end vendor coordination across captive attorney, CPA, actuary & approved manager',
      'Regulatory pre-application package, business plan assembly & domicile liaison support',
      'Capitalization ($250K–$1M+), segregated captive banking & investment policy governance',
      'Commercial layer / fronting handoff to a licensed commercial insurance producer & launch support',
    ],
    duration: '3–6 months',
    fee: '$50,000–$150,000',
    depositRule: '50% deposit · 3 milestone billings · Zero commissions',
    cpaRole: 'CPA prepares Form 1120-PC, Schedule I Q14 election & Form 8886',
    providerRole: 'Licensed commercial carrier/producer binds commercial & fronting layers',
    curvePoints: 'M 10 96 C 120 90, 220 55, 340 34 S 440 20, 490 12',
  },
  {
    id: 'counsel',
    number: '04',
    title: 'Annual Captive Counsel',
    shortTitle: 'Annual Counsel',
    headline: 'Contemporaneous governance that endures scrutiny.',
    summary:
      'A captive that stops behaving like an insurer loses its tax treatment. We coordinate your annual compliance calendar, quarterly board governance, loss-ratio tracking, and CPA/audit readiness.',
    deliverables: [
      'Quarterly board meeting packages, independent-director governance & contemporaneous minutes',
      '12-month compliance calendar (Form 1120-PC, Form 8886, state premium tax & annual report)',
      'Mid-year loss-ratio monitoring (T.D. 10029 30%/60% benchmarks) & annual actuarial coordination',
      'Audit-defense file maintenance (10-year retention) & CPA/counsel coordination',
    ],
    duration: '12 months',
    fee: '$25,000–$75,000',
    depositRule: 'Annual retainer · Quarterly milestones',
    cpaRole: 'Annual Form 1120-PC, §831(b) renewal & Form 8886 review',
    providerRole: 'Annual commercial renewal coordination with licensed producer',
    curvePoints: 'M 10 85 Q 130 70, 250 52 T 490 24',
  },
  {
    id: 'exit',
    number: '05',
    title: 'Exit & Legacy Planning',
    shortTitle: 'Exit & Legacy',
    headline: 'A clear path out — modeled before you ever get in.',
    summary:
      'Whether selling the operating business, retiring, or transitioning to a family trust, we coordinate orderly run-off, claims-tail reserves, license surrender, and final tax returns with counsel and CPA.',
    deliverables: [
      'M&A / sale-of-business transition modeling (merge, retain, or orderly run-off)',
      'Actuarial claims-tail & reserve review with licensed run-off administrator coordination',
      'Final regulatory filings, certificate of authority surrender & domicile release',
      'Coordinated estate, gift, and final Form 1120-PC dissolution planning with CPA & attorney',
    ],
    duration: '6–12 months',
    fee: '$10,000–$25,000',
    depositRule: 'Flat fee · 50% deposit · Milestone billing',
    cpaRole: 'Final return, distribution tax & estate/gift modeling',
    providerRole: 'Loss portfolio transfer (LPT) or tail coverage via licensed broker',
    curvePoints: 'M 10 80 Q 150 66, 290 48 T 490 28',
  },
];

export const QUALIFYING_INDUSTRIES: IndustryProfile[] = [
  {
    id: 'construction',
    name: 'Construction & Contractors',
    risks: 'General liability, workers’ comp deductibles, subcontractor default, property',
    premiumRange: '$500K–$3.0M',
    fit: 'Strong for multi-entity contractors with formal safety programs',
    iconType: 'construction',
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Medical Groups',
    risks: 'Professional liability deductibles, cyber, business interruption, regulatory defense',
    premiumRange: '$500K–$2.0M',
    fit: 'Strong for multi-location physician & specialty practice groups',
    iconType: 'healthcare',
  },
  {
    id: 'realestate',
    name: 'Real Estate Portfolios',
    risks: 'Property deductible buy-backs, liability, business interruption, environmental',
    premiumRange: '$500K–$2.0M',
    fit: 'Strong for multi-LLC commercial & multifamily property portfolios',
    iconType: 'realestate',
  },
  {
    id: 'manufacturing',
    name: 'Mid-Size Manufacturing',
    risks: 'Product liability, product recall, supply-chain disruption, property, BI',
    premiumRange: '$750K–$3.0M',
    fit: 'Strong for operators with recall, warranty, or supplier concentration risk',
    iconType: 'manufacturing',
  },
  {
    id: 'logistics',
    name: 'Trucking & Logistics',
    risks: 'Auto liability layers, cargo, workers’ comp deductibles, terminal property',
    premiumRange: '$1.0M–$3.0M',
    fit: 'Strong for fleets with 50+ vehicles and documented safety controls',
    iconType: 'logistics',
  },
  {
    id: 'staffing',
    name: 'Staffing & PEO Groups',
    risks: 'Workers’ comp large deductibles, professional liability, employment practices',
    premiumRange: '$1.0M–$3.0M',
    fit: 'Strong for multi-state staffing groups with high payroll exposure',
    iconType: 'staffing',
  },
  {
    id: 'saas',
    name: 'Mature Technology & SaaS',
    risks: 'Cyber retained layers, incident response, tech E&O, business interruption',
    premiumRange: '$500K–$2.0M',
    fit: 'Strong for profitable enterprise-facing software firms ($5M+ revenue)',
    iconType: 'saas',
  },
  {
    id: 'familyoffice',
    name: 'Multi-Entity Family Offices',
    risks: 'Operating portfolio property, liability, cyber, D&O retained layers (non-life)',
    premiumRange: '$500K–$2.0M',
    fit: 'Strong for multi-entity operating holdings with aligned ownership',
    iconType: 'familyoffice',
  },
];

export const LICENSED_BENCH: BenchRole[] = [
  {
    initials: 'CA',
    role: 'Captive Attorney',
    credential: 'STATE BAR · INDEPENDENT COUNSEL',
    fee: '$15K–$40K SETUP · $5K–$15K/YR',
    responsibility:
      'Entity formation, arm’s-length policy drafting, domicile filings, written tax opinion, and Form 8886 legal review.',
    arcOffset: 0,
  },
  {
    initials: 'TC',
    role: 'Client’s Tax CPA',
    credential: 'LICENSED CPA · CIRCULAR 230',
    fee: '$10K–$25K SETUP · $10K–$25K/YR',
    responsibility:
      'Mandatory Joint Assessment Meeting, tax modeling, Form 1120-PC, Schedule I Q14 §831(b) election, §953(d), and Form 8886.',
    arcOffset: 90,
  },
  {
    initials: 'FA',
    role: 'Credentialed Actuary',
    credential: 'ACAS / FCAS / MAAA',
    fee: '$10K–$25K SETUP · $5K–$15K/YR',
    responsibility:
      'Independent actuarial premium study grounded in 5-year loss runs, exposure bases, loss reserves, and 1-in-100-year stress tests.',
    arcOffset: 180,
  },
  {
    initials: 'AM',
    role: 'Approved Captive Manager',
    credential: 'DOMICILE REGULATORY APPROVAL',
    fee: '$25K–$50K SETUP · $25K–$50K/YR',
    responsibility:
      'Maintains captive books and records, state premium tax returns, annual reports, and direct insurance department liaison.',
    arcOffset: 270,
  },
];

export const DOMICILE_COMPARISON: DomicileRow[] = [
  {
    domicile: 'Vermont',
    minCapital: '$250,000',
    premiumTax: '0.38% first $20M · Min $7,500 · Max $200,000 ($5K Yr 1–2 credit)',
    licenseFees: '$6,000 actuarial review + $500 license',
    speed: '3–6 months',
    bestFor: 'Top-tier U.S. domicile (~600 captives); complex structures valuing institutional reputation',
  },
  {
    domicile: 'Utah',
    minCapital: '$250,000',
    premiumTax: '0.4% of direct premiums · Min $5,000',
    licenseFees: 'Verify current state schedule',
    speed: '3–6 months',
    bestFor: 'Middle-market captives & Western U.S. operators; business-friendly approved provider list',
  },
  {
    domicile: 'Tennessee',
    minCapital: '$250,000',
    premiumTax: '0.4% · Min $5,000 · Max $100,000',
    licenseFees: '$675 application + $440 certificate',
    speed: '3–6 months',
    bestFor: 'Cost-sensitive middle-market captives; lower premium tax ceiling & central U.S. domicile',
  },
  {
    domicile: 'Delaware',
    minCapital: '$250,000',
    premiumTax: 'Direct cap $200,000 · Assumed cap $110,000',
    licenseFees: 'Verify current state schedule',
    speed: '3–6 months',
    bestFor: 'Holding-company groups & sophisticated corporate ownership structures',
  },
  {
    domicile: 'Offshore + §953(d)',
    minCapital: 'Varies by domicile',
    premiumTax: 'No state tax · 1%/4% Federal Excise Tax unless §953(d) elected',
    licenseFees: 'Higher local legal & physical office fees',
    speed: '4–8 months',
    bestFor: 'International operating groups with non-U.S. risks (never for secrecy or asset hiding)',
  },
];

export const FOUR_PRONG_TEST = [
  {
    num: '01',
    title: 'Insurable Risk',
    detail: 'Fortuitous, identifiable, measurable non-life economic losses (e.g., cyber, BI, recall, deductible layers) — never prefunding or life insurance.',
  },
  {
    num: '02',
    title: 'Risk Shifting',
    detail: 'Genuine transfer of economic loss to a separately capitalized insurer — zero loan-backs, zero guarantees, zero circular fund flows.',
  },
  {
    num: '03',
    title: 'Risk Distribution',
    detail: 'Sufficient independent risk units for the law of large numbers (IRS safe harbors: 12+ unrelated insureds or 12+ brother-sister subsidiaries under Rev. Rul. 2002-89/90).',
  },
  {
    num: '04',
    title: 'Insurance in the Commonly Accepted Sense',
    detail: 'Satisfies the 9 Avrahami / Reserve Mechanical factors: nontax business purpose, arm’s-length policies, independent actuarial pricing, state licensing, adequate capital, and claims paid from segregated accounts.',
  },
];

export const COMPLIANCE_BOUNDARIES = {
  weDo: [
    'Client intake, 100-point qualification scorecard & red-flag screening',
    'Risk-retention assessment & commercial-vs-captive coverage gap mapping',
    'Financial modeling & 5-year capital / premium pro forma analysis',
    'Joint CPA assessment & tax analysis coordination (with client’s licensed CPA)',
    'Entity & policy workflow coordination (with client’s licensed captive attorney)',
    'Actuarial study & domicile selection coordination (with ACAS/FCAS/MAAA & approved manager)',
    'Project management, vendor coordination, board education & compliance calendar',
  ],
  weDoNotDo: [
    'Sell, solicit, or negotiate insurance policies (no producer license held)',
    'Quote premiums, bind coverage, issue policies, or accept insurance commissions',
    'Recommend specific carriers, policies, limits, or retentions where a consultant license is required (e.g., NY §2102(b)(3), VA SCC)',
    'Give legal opinions, draft insurance policies, or sign tax returns / actuarial opinions',
    'Manage claims without a TPA license or act as a domicile-approved captive manager',
    'Charge success fees or percentages of tax savings — strictly flat milestone fees',
    'Promise “zero tax,” guaranteed tax savings, audit immunity, or “family investment vaults”',
  ],
};

export const MASTER_LEGAL_DISCLAIMER =
  'IMPORTANT LEGAL & REGULATORY NOTICE: Northbank Captive Advisory provides independent risk-retention feasibility advisory and project-management coordination only. Nothing on this website or within the interactive qualification funnel constitutes legal, tax, accounting, actuarial, investment, or insurance advice, nor an offer to sell, solicit, or negotiate insurance. We are not an insurance company, licensed insurance producer/broker, licensed insurance consultant (including under NY Ins. Law §2102(b)(3) / §2107 or Virginia SCC rules), law firm, CPA firm, actuarial firm, third-party administrator (TPA), or domicile-approved captive manager. We charge flat, milestone-based advisory fees and accept zero commissions, zero carrier referral fees, and zero percentage-of-tax-savings fees. Captive insurance under IRC §831(b) is not a “zero tax” strategy or an investment fund; investment income, state premium taxes, and eventual distributions remain subject to applicable tax, and qualifying arrangements require genuine risk transfer, bona fide risk distribution, independent actuarial pricing, adequate regulatory capital ($250,000+ minimum for U.S. pure captives), substantial setup ($50,000–$150,000) and annual operating ($25,000–$75,000) costs, and ongoing IRS compliance including T.D. 10029 Form 8886 / Form 8918 disclosure obligations where applicable. All legal, tax, actuarial, captive-management, and commercial insurance placement services must be performed by independently engaged licensed professionals. Results vary; consult your licensed attorney and CPA before acting.';

export const COMPACT_FUNNEL_DISCLAIMER =
  'Educational & feasibility screening only — not legal, tax, actuarial, or insurance advice. We do not sell, quote, or bind insurance and accept no commissions or success fees. IRC §831(b) requires genuine risk transfer, risk distribution, actuarial pricing, $250K+ capital, and strict IRS compliance (including Form 8886 where required). Consult your licensed CPA and attorney.';
