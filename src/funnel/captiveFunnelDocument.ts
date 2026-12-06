import type { FunnelDocument } from './openFunnelEngine';

/**
 * Declarative openFunnel JSON Funnel Document
 * Covers all 10 weighted qualification criteria (100 pts), all 15 IRS/T.D. 10029 red flags,
 * state consultant licensing boundary screening, preliminary advisory fee qualification
 * ($5K-$15K Readiness Sprint -> $20K-$50K Feasibility -> $50K-$150K Implementation),
 * mandatory Joint CPA Assessment Meeting capture, and licensed commercial provider handoff.
 */
export const CAPTIVE_FUNNEL_DOCUMENT: FunnelDocument = {
  id: 'northbank-captive-readiness-v2026',
  version: '2026.12',
  name: 'Northbank Captive Readiness & 100-Point Compliance Scorecard',
  complianceStandard: 'IRC §831(b) · T.D. 10029 · Rev. Rul. 2002-89/90 · Avrahami 9-Factor',
  initialStepId: 'motivation_gate',
  steps: [
    {
      id: 'motivation_gate',
      type: 'single_choice',
      phaseTag: 'STEP 01 OF 13 · BUSINESS PURPOSE GATE',
      title: '{{greeting}}What is your primary business objective in evaluating a captive insurance company?',
      subtitle:
        'Under the four-prong common-law insurance test and Tax Court precedent (Avrahami, Reserve Mechanical, Patel), a defensible captive must solve a genuine nontax risk-financing problem.',
      legalNote:
        'IRC §6662(i) imposes a 40% strict-liability penalty for undisclosed noneconomic substance transactions. We screen primary motivation first.',
      required: true,
      options: [
        {
          id: 'mot_risk_retention',
          label: 'Retain selected business risks, close commercial coverage gaps & smooth volatile insurance costs',
          sublabel:
            'We purchase commercial insurance today and want to evaluate retaining high deductibles, uncovered perils, or volatile layers inside a licensed insurer.',
          badge: 'COMPLIANT PURPOSE',
        },
        {
          id: 'mot_hybrid_risk_first',
          label: 'Formalize existing self-insured risks alongside our CPA & commercial broker',
          sublabel:
            'We currently absorb substantial uninsured or deductible losses on our balance sheet and want actuarial underwriting, reserve discipline, and long-term risk capital.',
          badge: 'COMPLIANT PURPOSE',
        },
        {
          id: 'mot_tax_deduction',
          label: 'Primarily to capture a $2.9M–$3.0M tax deduction or “pay zero tax” on business profits',
          sublabel:
            'My main motivation is reducing current-year federal income tax rather than insuring active operational loss exposures.',
          badge: 'RED FLAG CHECK',
          redFlagId: 'rf_tax_motivation',
          redFlagReason:
            'Primary tax motivation fails Factor 1 (Legitimate Nontax Business Reasons) and invites IRS disallowance and IRC §6662(i) 40% strict-liability penalties (Patel v. Commissioner, 2025).',
        },
        {
          id: 'mot_family_vault',
          label: 'Build a tax-free private investment fund or family asset-protection vault',
          sublabel:
            'I want to move surplus operating cash into an entity to invest in stocks, real estate, or personal assets.',
          badge: 'RED FLAG CHECK',
          redFlagId: 'rf_investment_fund',
          redFlagReason:
            'Operating a captive as a private investment fund fails the federal insurance test, violates securities / 1940 Act boundaries, and triggers IRS audit enforcement.',
        },
      ],
    },
    {
      id: 'revenue',
      type: 'single_choice',
      phaseTag: 'STEP 02 OF 13 · SCALE & FIXED-COST COVERAGE (10 PTS)',
      title: 'What is the combined annual revenue of your operating business(es)?',
      subtitle:
        'A licensed captive carries $50,000–$150,000 in setup costs and $25,000–$75,000 in annual operating expenses (manager, actuary, audit, tax, domicile). Scale determines economic viability.',
      required: true,
      options: [
        {
          id: 'rev_25m_plus',
          label: '$25 million or more',
          sublabel: 'Institutional middle-market scale; strong capacity for fixed captive operating costs.',
          badge: '10 / 10 PTS',
          scoreCriterion: 'revenue',
          points: 10,
        },
        {
          id: 'rev_5m_25m',
          label: '$5 million to $25 million',
          sublabel: 'Core qualifying middle-market profile for a compliant U.S. captive feasibility study.',
          badge: '10 / 10 PTS',
          scoreCriterion: 'revenue',
          points: 10,
        },
        {
          id: 'rev_2m_5m',
          label: '$2 million to $5 million',
          sublabel: 'Conditional scale — viable only with unusually high insurable risk exposure and healthy margins.',
          badge: '5 / 10 PTS',
          scoreCriterion: 'revenue',
          points: 5,
        },
        {
          id: 'rev_under_2m',
          label: 'Under $2 million',
          sublabel: 'Typically below the economic break-even threshold for a standalone licensed captive.',
          badge: '0 / 10 PTS',
          scoreCriterion: 'revenue',
          points: 0,
        },
      ],
    },
    {
      id: 'ebitda',
      type: 'single_choice',
      phaseTag: 'STEP 03 OF 13 · PROFITABILITY & CAPITAL CUSHION (10 PTS)',
      title: 'What is the operating group’s typical EBITDA margin?',
      subtitle:
        'Insurance premiums and regulatory capital must be funded cleanly without straining operating cash flow or creating circular loan-back pressure.',
      required: true,
      options: [
        {
          id: 'ebitda_10_plus',
          label: '10% or higher (stable or growing)',
          sublabel: 'Strong operating margin capable of supporting actuarial premiums and $250K+ regulatory capital.',
          badge: '10 / 10 PTS',
          scoreCriterion: 'ebitda',
          points: 10,
        },
        {
          id: 'ebitda_5_10',
          label: '5% to 10%',
          sublabel: 'Moderate margin — requires careful cash-flow stress testing during Readiness.',
          badge: '5 / 10 PTS',
          scoreCriterion: 'ebitda',
          points: 5,
        },
        {
          id: 'ebitda_under_5',
          label: 'Under 5% or inconsistent profitability',
          sublabel: 'Insufficient cushion to lock up regulatory capital and pay ongoing captive administration fees.',
          badge: '0 / 10 PTS',
          scoreCriterion: 'ebitda',
          points: 0,
        },
      ],
    },
    {
      id: 'years_in_business',
      type: 'single_choice',
      phaseTag: 'STEP 04 OF 13 · OPERATING & LOSS HISTORY (10 PTS)',
      title: 'How long has the operating business been established with clean financial statements?',
      subtitle:
        'An independent credentialed actuary (ACAS/FCAS/MAAA) requires credible multi-year financial and loss history to set defensible premiums.',
      required: true,
      options: [
        {
          id: 'yrs_5_plus',
          label: '5+ years in business (with 3+ years of clean financials)',
          sublabel: 'Ideal underwriting history for actuarial loss-run modeling and domicile licensing.',
          badge: '10 / 10 PTS',
          scoreCriterion: 'yearsInBusiness',
          points: 10,
        },
        {
          id: 'yrs_3_5',
          label: '3 to 5 years in business',
          sublabel: 'Conditional — actuary will supplement internal loss runs with industry benchmark data.',
          badge: '5 / 10 PTS',
          scoreCriterion: 'yearsInBusiness',
          points: 5,
        },
        {
          id: 'yrs_under_3',
          label: 'Under 3 years (or start-up / pre-revenue)',
          sublabel: 'Start-ups lack loss history, stable profits, and capital cushion required for licensing.',
          badge: 'RED FLAG · 0 PTS',
          scoreCriterion: 'yearsInBusiness',
          points: 0,
          redFlagId: 'rf_startup',
          redFlagReason:
            'Start-up or sub-3-year businesses lack credible multi-year loss runs and operating history required by independent actuaries and domicile regulators.',
        },
      ],
    },
    {
      id: 'employees',
      type: 'single_choice',
      phaseTag: 'STEP 05 OF 13 · WORKFORCE & PAYROLL EXPOSURE (10 PTS)',
      title: 'How many full-time employees or active contractors operate across your business?',
      subtitle:
        'Payroll, workforce, and operational volume form the underwriting backbone of most commercial and captive risk programs.',
      required: true,
      options: [
        {
          id: 'emp_20_plus',
          label: '20+ employees (or significant subcontractor / fleet / clinical workforce)',
          sublabel: 'Substantial operational footprint supporting meaningful insurable exposure bases.',
          badge: '10 / 10 PTS',
          scoreCriterion: 'employees',
          points: 10,
        },
        {
          id: 'emp_10_20',
          label: '10 to 20 employees / contractors',
          sublabel: 'Moderate operational footprint; feasibility depends on multi-entity or third-party risk distribution.',
          badge: '5 / 10 PTS',
          scoreCriterion: 'employees',
          points: 5,
        },
        {
          id: 'emp_under_10',
          label: 'Under 10 employees (or solo owner-operator)',
          sublabel: 'Very limited payroll/operational exposure; solo entities rarely satisfy risk distribution.',
          badge: '0 / 10 PTS',
          scoreCriterion: 'employees',
          points: 0,
        },
      ],
    },
    {
      id: 'entities',
      type: 'single_choice',
      phaseTag: 'STEP 06 OF 13 · RISK DISTRIBUTION ARCHITECTURE (10 PTS)',
      title: 'How many distinct operating entities, subsidiaries, or physical locations do you operate?',
      subtitle:
        'Risk distribution is where most micro-captives fail in Tax Court (Avrahami, Reserve Mechanical, Swift). IRS safe harbors recognize 12+ unrelated insureds (Rev. Rul. 2002-89) or 12+ brother-sister operating subsidiaries (Rev. Rul. 2002-90).',
      required: true,
      options: [
        {
          id: 'ent_12_plus',
          label: '12+ brother-sister entities/locations (or eligible unrelated insureds)',
          sublabel: 'Strong structural alignment with IRS risk-distribution safe harbors.',
          badge: '10 / 10 PTS · SAFE HARBOR FIT',
          scoreCriterion: 'entities',
          points: 10,
        },
        {
          id: 'ent_3_11',
          label: '3 to 11 distinct operating entities, locations, or business lines',
          sublabel: 'Strong starting profile; Feasibility Study will structure third-party risk distribution or bona fide pooling.',
          badge: '10 / 10 PTS',
          scoreCriterion: 'entities',
          points: 10,
        },
        {
          id: 'ent_2',
          label: '2 entities or operating locations',
          sublabel: 'Conditional — will require carefully vetted unrelated risk or bona fide pool structure.',
          badge: '5 / 10 PTS',
          scoreCriterion: 'entities',
          points: 5,
        },
        {
          id: 'ent_1_solo',
          label: 'Single operating entity with one policyholder and no unrelated insureds',
          sublabel: 'A single policyholder alone cannot satisfy federal risk-distribution requirements.',
          badge: '0 / 10 PTS',
          scoreCriterion: 'entities',
          points: 0,
          redFlagId: 'rf_single_entity',
          redFlagReason:
            'A single operating company with no unrelated insureds or brother-sister structure fails federal risk distribution (Avrahami v. Commissioner, 149 T.C. 144; Swift v. Commissioner, 5th Cir. 2025).',
        },
      ],
    },
    {
      id: 'insurable_risks',
      type: 'multi_choice',
      phaseTag: 'STEP 07 OF 13 · INSURABLE NON-LIFE EXPOSURES (15 PTS)',
      title: 'Which genuine non-life business risks are you evaluating for captive retention?',
      subtitle:
        'Select all active exposures your company faces today (3+ qualifying non-life lines = full 15 points). Captives supplement commercial insurance — they do not replace it.',
      legalNote:
        'IRC §831(b) applies strictly to non-life insurance companies. Life insurance and personal/non-business expenses do not qualify.',
      required: true,
      options: [
        {
          id: 'risk_cyber',
          label: 'Cyber & Incident Response',
          sublabel: 'Retained layers above volatile commercial limits and breach response costs.',
        },
        {
          id: 'risk_bi',
          label: 'Business Interruption & Extra Expense',
          sublabel: 'Commercial policy gaps, contingent BI, and operational downtime.',
        },
        {
          id: 'risk_supply_chain',
          label: 'Supply Chain & Key-Vendor Disruption',
          sublabel: 'Documented supplier concentration with objective loss triggers.',
        },
        {
          id: 'risk_deductible_gl_prop',
          label: 'General Liability / Property Deductible Buy-Back',
          sublabel: 'High commercial deductibles or catastrophe-exposed property perils.',
        },
        {
          id: 'risk_product_recall',
          label: 'Product Liability, Recall & Warranty',
          sublabel: 'Contamination, recall execution, and specialized warranty layers.',
        },
        {
          id: 'risk_prof_eo_wc',
          label: 'Professional Liability / E&O / Workers’ Comp Deductible',
          sublabel: 'Rising commercial retentions and large-deductible program layers.',
        },
        {
          id: 'risk_crime',
          label: 'Crime, Fidelity & Social Engineering',
          sublabel: 'Commercial sub-limits on internal fraud and wire/social-engineering losses.',
        },
        {
          id: 'risk_no_commercial',
          label: 'We do not currently carry commercial business insurance',
          sublabel: 'Operating without commercial policies today.',
          badge: 'RED FLAG',
          redFlagId: 'rf_no_commercial',
          redFlagReason:
            'A business that does not purchase commercial insurance today is not a viable captive candidate; captives supplement the commercial market rather than replace it.',
        },
        {
          id: 'risk_key_life_personal',
          label: 'Key-person life insurance or personal family/travel expenses',
          sublabel: 'Life policies or owner personal expenses.',
          badge: 'DISQUALIFYING',
          redFlagId: 'rf_non_qualifying_life',
          redFlagReason:
            'IRC §831(b) applies exclusively to non-life insurance companies; funding life insurance or personal expenses creates constructive dividends and disqualifies the captive.',
        },
      ],
    },
    {
      id: 'premium_capacity',
      type: 'single_choice',
      phaseTag: 'STEP 08 OF 13 · ACTUARIAL PREMIUM CAPACITY (10 PTS)',
      title: 'What annual risk-transfer premium volume could your exposures realistically support?',
      subtitle:
        'Premiums are determined solely by an independent actuary — never set arbitrarily to hit the statutory cap ($2.9M in 2026; $3.0M in 2027). Below $500K, fixed operating costs consume too much of the premium.',
      required: true,
      options: [
        {
          id: 'prem_500k_3m',
          label: '$500,000 to $3.0 million annually',
          sublabel: 'Optimal economic band for an IRC §831(b) micro-captive (2026 cap: $2.9M · 2027 cap: $3.0M).',
          badge: '10 / 10 PTS · §831(B) FIT',
          scoreCriterion: 'premiumCapacity',
          points: 10,
        },
        {
          id: 'prem_over_3m',
          label: 'Over $3.0 million annually',
          sublabel: 'Exceeds §831(b) ceiling — strong candidate for a standard Non-831(b) licensed captive taxed under §831(a).',
          badge: '10 / 10 PTS · NON-831(B) TRACK',
          scoreCriterion: 'premiumCapacity',
          points: 10,
          tags: ['non_831b_track'],
        },
        {
          id: 'prem_250k_500k',
          label: '$250,000 to $500,000 annually',
          sublabel: 'Conditional — fixed costs ($25K–$75K/yr) weigh heavily; cell captive or commercial deductible plan may fit better.',
          badge: '5 / 10 PTS',
          scoreCriterion: 'premiumCapacity',
          points: 5,
        },
        {
          id: 'prem_under_250k',
          label: 'Under $250,000 annually',
          sublabel: 'Uneconomical for a standalone captive; commercial insurance optimization is typically superior.',
          badge: '0 / 10 PTS',
          scoreCriterion: 'premiumCapacity',
          points: 0,
        },
      ],
    },
    {
      id: 'liquid_capital',
      type: 'single_choice',
      phaseTag: 'STEP 09 OF 13 · REGULATORY CAPITALIZATION (10 PTS)',
      title: 'Can you commit $250,000 to $1,000,000 in dedicated liquid regulatory capital?',
      subtitle:
        'Leading U.S. domiciles (Vermont, Utah, Tennessee, Delaware) mandate at least $250,000 in minimum pure captive capital — separate from premiums and setup fees — to pay claims under stress.',
      required: true,
      options: [
        {
          id: 'cap_250k_plus',
          label: 'Yes — $250,000 to $1,000,000+ available as dedicated captive capital',
          sublabel: 'Meets statutory U.S. domicile capitalization and actuarial stress-test requirements.',
          badge: '10 / 10 PTS',
          scoreCriterion: 'liquidCapital',
          points: 10,
        },
        {
          id: 'cap_100k_250k',
          label: '$100,000 to $250,000 available (evaluating sponsored cell structure)',
          sublabel: 'Below pure captive minimum; may conditionally explore a sponsored cell captive ($100K VT minimum).',
          badge: '5 / 10 PTS',
          scoreCriterion: 'liquidCapital',
          points: 5,
        },
        {
          id: 'cap_under_100k',
          label: 'Under $100,000 or unwilling to lock up regulatory capital',
          sublabel: 'Insufficient statutory capital; captive would be undercapitalized and fail state licensing.',
          badge: 'RED FLAG · 0 PTS',
          scoreCriterion: 'liquidCapital',
          points: 0,
          redFlagId: 'rf_unwilling_capital',
          redFlagReason:
            'Inability or unwillingness to fund $250,000+ in statutory regulatory capital violates domicile capitalization rules and Factor 8 (Adequate Capitalization).',
        },
      ],
    },
    {
      id: 'horizon',
      type: 'single_choice',
      phaseTag: 'STEP 10 OF 13 · TIME HORIZON & FINANCING FACTOR GATE (5 PTS)',
      title: 'What is your intended operating horizon, and will captive funds remain free of loan-backs?',
      subtitle:
        'Under IRS Final Regulations (T.D. 10029), lending, pledging, or guaranteeing captive funds back to the owner or operating business creates a “financing factor” — a primary listed-transaction trigger.',
      required: true,
      options: [
        {
          id: 'hor_5_plus_clean',
          label: '5 to 10+ years — zero loan-backs, segregated bank account & prudent reserves',
          sublabel: 'Captive capital and premiums remain strictly dedicated to underwriting reserves and claims-paying ability.',
          badge: '5 / 5 PTS',
          scoreCriterion: 'horizon',
          points: 5,
        },
        {
          id: 'hor_3_5_clean',
          label: '3 to 5 years — no loan-backs or circular financing',
          sublabel: 'Conditional horizon — exit/run-off strategy must be modeled upfront in the Feasibility Study.',
          badge: '2.5 / 5 PTS',
          scoreCriterion: 'horizon',
          points: 2.5,
        },
        {
          id: 'hor_under_3_or_loanback',
          label: 'Under 3 years, or we may need to loan/access captive funds within 12 months',
          sublabel: 'Short horizon or desire to recycle premiums back to the operating business.',
          badge: 'RED FLAG · 0 PTS',
          scoreCriterion: 'horizon',
          points: 0,
          redFlagId: 'rf_financing_factor',
          redFlagReason:
            'Needing capital back within 12 months or loaning captive funds to the insured creates a circular flow / “financing factor” triggering Listed Transaction status under T.D. 10029.',
        },
      ],
    },
    {
      id: 'tax_compliance_gate',
      type: 'red_flag_checklist',
      phaseTag: 'STEP 11 OF 13 · IRS T.D. 10029 & COMPLIANCE AUDIT (10 PTS)',
      title: 'Confirm your tax compliance, claims governance, and disclosure posture.',
      subtitle:
        'Check any item below that applies to your business or expectations. If none of the risk factors apply and you have 3+ years of clean tax filings, select the first box.',
      legalNote:
        'Under T.D. 10029 (Jan. 2025) and pending 5th/6th Circuit appeals (CIC Services, Drake Plastics, Ryan LLC), conservative compliance assumes Form 8886 disclosure applies when triggered (loss ratio <60% TOI; <30% + financing factor Listed Transaction).',
      required: true,
      options: [
        {
          id: 'rf_none_clean',
          label: 'Clean 3+ year tax returns · Willing to pay legitimate claims · Willing to file Form 8886 with CPA if required',
          sublabel:
            'No open IRS insurance audits, audited/clean books, aligned operating/captive ownership, and U.S. onshore transparency.',
          badge: '10 / 10 PTS · COMPLIANT',
        },
        {
          id: 'rf_minor_bookkeeping',
          label: 'Clean tax history, but internal financials/loss runs require cleanup prior to underwriting',
          sublabel: 'Minor bookkeeping cleanup needed before engaging the independent actuary.',
          badge: '5 / 10 PTS · CONDITIONAL',
        },
        {
          id: 'rf_prior_audit',
          label: 'Prior or open IRS audit / adjustment involving insurance premiums or a micro-captive',
          badge: 'RED FLAG',
          redFlagId: 'rf_prior_irs_audit',
          redFlagReason:
            'Prior IRS insurance premium adjustments or open audits indicate heightened enforcement exposure and require specialized tax controversy counsel before any new structure.',
        },
        {
          id: 'rf_refuse_8886',
          label: 'Unwilling to file IRS Form 8886 (Reportable Transaction Disclosure) if required by our CPA',
          badge: 'RED FLAG',
          redFlagId: 'rf_refuse_form_8886',
          redFlagReason:
            'Refusing Form 8886 exposes taxpayers to IRC §6707A penalties (up to $200,000 per year for listed transactions; $50,000 for TOI) and keeps the statute of limitations open indefinitely under §6501(c)(10).',
        },
        {
          id: 'rf_no_claims',
          label: 'Unwilling to fund/pay real claims (expecting a 0% loss ratio so cash compounds untouched)',
          badge: 'RED FLAG',
          redFlagId: 'rf_unwilling_claims',
          redFlagReason:
            'A 0% loss ratio over 10 years is the exact audit profile targeted by T.D. 10029 (<30% listed transaction / <60% transaction of interest). A captive that never pays claims is not an insurer.',
        },
        {
          id: 'rf_ownership_mismatch',
          label: 'Non-owner family members / heirs will own a disproportionate share of the captive vs. the operating company',
          badge: 'RED FLAG',
          redFlagId: 'rf_specified_holder',
          redFlagReason:
            'Disproportionate family ownership (>2 percentage points mismatch) fails the PATH Act §831(b) specified-holder diversification test unless the 20% unrelated premium test is met.',
        },
        {
          id: 'rf_offshore_secrecy',
          label: 'Seeking an offshore captive specifically for secrecy or asset hiding without §953(d) U.S. tax reporting',
          badge: 'RED FLAG',
          redFlagId: 'rf_offshore_secrecy',
          redFlagReason:
            'Offshore captives without a §953(d) election face 1%/4% Federal Excise Tax (Form 720), CFC/Form 5471 rules, and heightened IRS scrutiny; secrecy positioning is non-compliant.',
        },
      ],
    },
    {
      id: 'advisory_fee_qualification',
      type: 'fee_commitment',
      phaseTag: 'STEP 12 OF 13 · ADVISORY FEES & COST REALITY',
      title: 'Confirm alignment with our independent fixed-fee structure and Year-1 capital commitment.',
      subtitle:
        'We operate strictly on transparent flat fees (50% deposit, milestone billing) — zero commissions, zero carrier kickbacks, and zero percentage-of-tax-savings fees. Every client begins with a paid Captive Readiness Sprint before committing to a full Feasibility Study or Implementation.',
      legalNote:
        'Typical Year-1 third-party setup & professional costs total $50,000–$150,000 (all-in $100K–$250K including initial annual ops) PLUS $250,000–$1M in regulatory capital and actuarial premiums. Annual ongoing costs run $25,000–$75,000/yr.',
      required: true,
      options: [
        {
          id: 'fee_ready_full',
          label: 'Yes — prepared to fund the $5,000–$15,000 Captive Readiness Sprint (50% deposit) to receive a formal Go/No-Go',
          sublabel:
            'I understand the phased offer ladder ($5K–$15K Readiness → $20K–$50K Feasibility → $50K–$150K Implementation → $25K–$75K/yr Counsel) and third-party capital requirements.',
          badge: 'QUALIFIED FOR SPRINT',
          tags: ['fee_ready'],
        },
        {
          id: 'fee_ready_cpa_review',
          label: 'Prepared for the $5,000–$15,000 Readiness Sprint after an introductory call with our CFO/CPA',
          sublabel:
            'We have the budget and capital capacity, and want to align our CPA on the engagement letter scope before wiring the 50% deposit.',
          badge: 'QUALIFIED · CPA ALIGNMENT',
          tags: ['fee_ready'],
        },
        {
          id: 'fee_not_ready',
          label: 'Not prepared to pay preliminary fixed advisory fees (or looking for contingency / commission-based setup)',
          sublabel:
            'We are only exploring free consultations or contingency-based tax-savings arrangements.',
          badge: 'DOES NOT FIT MODEL',
        },
      ],
    },
    {
      id: 'cpa_broker_intake',
      type: 'cpa_broker_intake',
      phaseTag: 'STEP 13 OF 13 · EXECUTIVE, CPA & COMMERCIAL PROVIDER COORDINATION',
      title: 'Finalize your dossier & coordinate your Joint CPA Assessment Meeting.',
      subtitle:
        'Because your current CPA and licensed counsel must review tax posture (Form 1120-PC, §831(b), Form 8886) and a licensed commercial insurance producer handles commercial layers or fronting during possible implementation, we coordinate them from Day 1.',
      legalNote:
        'We do not give legal or tax opinions and do not sell, quote, or bind insurance. Submitting this intake generates your 100-Point Scorecard Dossier and does not create an attorney-client, CPA-client, or insurance broker relationship.',
      required: true,
    },
    {
      id: 'calculating',
      type: 'calculating',
      phaseTag: 'OPENFUNNEL ENGINE · EVALUATING',
      title: 'Computing your 100-Point Captive Readiness Scorecard…',
      subtitle:
        'Cross-checking qualification weights, T.D. 10029 compliance rules, state consultant-licensing boundaries, and phased fee recommendations.',
      defaultNextStepId: 'outcome',
    },
    {
      id: 'outcome',
      type: 'outcome',
      phaseTag: 'CONFIDENTIAL PRELIMINARY SCORECARD DOSSIER',
      title: '{{companyName}} — Captive Readiness Assessment',
      subtitle: 'Prepared exclusively for {{firstName}} {{lastName}}',
    },
  ],
};

export const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY', 'DC',
];
