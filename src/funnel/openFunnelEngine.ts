/**
 * openFunnel-Inspired Zero-Dependency JSON Funnel Engine
 * Modeled on https://github.com/luispdoesai/openFunnel (packages/engine):
 * - Declarative JSON Funnel Document contract
 * - Dynamic {{variable}} answer piping
 * - Smart conditional branching via rule predicates
 * - Real-time 100-point weighted qualification scorecard + 15-point legal red-flag engine
 * - UTM / Referrer attribution & step telemetry + webhook payload export
 */

export type StepType =
  | 'welcome'
  | 'single_choice'
  | 'multi_choice'
  | 'red_flag_checklist'
  | 'fee_commitment'
  | 'cpa_broker_intake'
  | 'calculating'
  | 'outcome';

export interface StepOption {
  id: string;
  label: string;
  sublabel?: string;
  badge?: string;
  scoreCriterion?: ScoreCriterionKey;
  points?: number;
  redFlagId?: string;
  redFlagReason?: string;
  nextStepId?: string;
  tags?: string[];
}

export type ScoreCriterionKey =
  | 'revenue'
  | 'ebitda'
  | 'yearsInBusiness'
  | 'employees'
  | 'entities'
  | 'insurableRisks'
  | 'premiumCapacity'
  | 'liquidCapital'
  | 'taxCompliance'
  | 'horizon';

export interface BranchRule {
  when: {
    stepId?: string;
    optionId?: string;
    minScore?: number;
    maxScore?: number;
    hasRedFlags?: boolean;
  };
  goToStepId: string;
}

export interface FunnelStep {
  id: string;
  type: StepType;
  phaseTag: string;
  title: string;
  subtitle?: string;
  legalNote?: string;
  required?: boolean;
  maxSelections?: number;
  options?: StepOption[];
  defaultNextStepId?: string;
  branchRules?: BranchRule[];
}

export interface FunnelDocument {
  id: string;
  version: string;
  name: string;
  complianceStandard: string;
  initialStepId: string;
  steps: FunnelStep[];
}

export interface ContactAndAdvisers {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  companyName: string;
  industry: string;
  operatingState: string;
  cpaName: string;
  cpaFirm: string;
  cpaEmail: string;
  jointCpaMeetingConsent: boolean;
  commercialBrokerName: string;
  commercialBrokerFirm: string;
  commercialProviderConsent: boolean;
  legalDisclaimerAccepted: boolean;
}

export interface FunnelAttribution {
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_content: string | null;
  referrer: string;
  landingUrl: string;
  startedAt: string;
}

export interface StepTelemetry {
  stepId: string;
  enteredAt: string;
  completedAt?: string;
  durationMs?: number;
}

export interface ScoreBreakdownItem {
  key: ScoreCriterionKey;
  label: string;
  weight: number;
  earned: number;
  benchmark: string;
  status: 'strong' | 'moderate' | 'gap';
}

export interface RedFlagHit {
  id: string;
  label: string;
  legalCitation: string;
}

export type QualificationTier = 'strong' | 'conditional' | 'decline';

export interface EvaluationResult {
  totalScore: number;
  maxScore: 100;
  tier: QualificationTier;
  tierLabel: string;
  breakdown: ScoreBreakdownItem[];
  redFlags: RedFlagHit[];
  stateLicensingWarning: string | null;
  non831bTrack: boolean;
  recommendedSprintFee: string;
  recommendedDeposit: string;
  feeReady: boolean;
  cpaReady: boolean;
}

export const SCORE_CRITERIA_META: Record<
  ScoreCriterionKey,
  { label: string; weight: number; benchmark: string }
> = {
  revenue: { label: 'Annual Revenue', weight: 10, benchmark: '$5M+' },
  ebitda: { label: 'EBITDA Margin', weight: 10, benchmark: '10%+' },
  yearsInBusiness: { label: 'Years in Business', weight: 10, benchmark: '5+ years' },
  employees: { label: 'Employees / Contractors', weight: 10, benchmark: '20+' },
  entities: { label: 'Entities / Locations', weight: 10, benchmark: '3+ risk units' },
  insurableRisks: { label: 'Insurable Non-Life Risks', weight: 15, benchmark: '3+ active lines' },
  premiumCapacity: { label: 'Annual Premium Capacity', weight: 10, benchmark: '$500K–$3.0M' },
  liquidCapital: { label: 'Liquid Regulatory Capital', weight: 10, benchmark: '$250K+' },
  taxCompliance: { label: 'Tax & Disclosure Compliance', weight: 10, benchmark: 'Clean 3+ yrs' },
  horizon: { label: 'Operating Horizon', weight: 5, benchmark: '5+ years' },
};

const CONSULTANT_LICENSE_STATES: Record<string, string> = {
  NY: 'New York (NY Ins. Law §§2102(b)(3), 2107): Fee-based policy/coverage advice requires an insurance consultant or producer license. Our Readiness & Feasibility engagement remains strictly within risk-retention modeling, financial pro forma, and project-management coordination alongside your licensed NY attorney, CPA, actuary, and licensed producer.',
  VA: 'Virginia (VA SCC Bureau of Insurance): Recommending specific insurance policies for a fee triggers consultant licensing unless statutorily exempt. Our scope strictly excludes policy/carrier recommendations and coordinates your licensed VA professionals.',
  LA: 'Louisiana: Separate insurance consultant licensing rules apply to fee-based policy evaluation. Advisory scope is strictly restricted to business feasibility and vendor coordination.',
  OR: 'Oregon: State insurance consultant licensing rules apply to fee-based policy review. Advisory scope is strictly restricted to feasibility modeling and licensed team coordination.',
  CA: 'California (CA DOI): Fee-based policy advice may require a producer or consultant license; no commission sharing with unlicensed persons. Advisory scope remains strictly feasibility & project management.',
  FL: 'Florida (FL DFS): Separate consultant licensing exists for fee-based insurance policy evaluation. Advisory scope remains strictly business feasibility & vendor coordination.',
};

/**
 * Dynamic {{variable}} answer piping (core openFunnel concept)
 */
export function pipeTemplate(
  template: string,
  variables: Record<string, string | number | undefined>
): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
    const val = variables[key];
    if (val === undefined || val === null || val === '') {
      return '';
    }
    return String(val);
  });
}

export function captureAttribution(): FunnelAttribution {
  if (typeof window === 'undefined') {
    return {
      utm_source: null,
      utm_medium: null,
      utm_campaign: null,
      utm_content: null,
      referrer: '',
      landingUrl: '',
      startedAt: new Date().toISOString(),
    };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source'),
    utm_medium: params.get('utm_medium'),
    utm_campaign: params.get('utm_campaign'),
    utm_content: params.get('utm_content'),
    referrer: document.referrer || 'direct',
    landingUrl: window.location.href,
    startedAt: new Date().toISOString(),
  };
}

export function evaluateFunnel(
  doc: FunnelDocument,
  answers: Record<string, string | string[]>,
  contact: ContactAndAdvisers
): EvaluationResult {
  const earnedByCriterion: Record<ScoreCriterionKey, number> = {
    revenue: 0,
    ebitda: 0,
    yearsInBusiness: 0,
    employees: 0,
    entities: 0,
    insurableRisks: 0,
    premiumCapacity: 0,
    liquidCapital: 0,
    taxCompliance: 0,
    horizon: 0,
  };

  const redFlags: RedFlagHit[] = [];
  let non831bTrack = false;
  let feeReady = false;

  for (const step of doc.steps) {
    const raw = answers[step.id];
    if (!raw || !step.options) continue;

    if (step.type === 'single_choice' || step.type === 'fee_commitment') {
      const selected = step.options.find((o) => o.id === raw);
      if (!selected) continue;

      if (selected.scoreCriterion && typeof selected.points === 'number') {
        earnedByCriterion[selected.scoreCriterion] = selected.points;
      }
      if (selected.redFlagId && selected.redFlagReason) {
        redFlags.push({
          id: selected.redFlagId,
          label: selected.label,
          legalCitation: selected.redFlagReason,
        });
      }
      if (selected.tags?.includes('non_831b_track')) {
        non831bTrack = true;
      }
      if (step.id === 'advisory_fee_qualification' && selected.tags?.includes('fee_ready')) {
        feeReady = true;
      }
    } else if (step.type === 'multi_choice') {
      const selectedIds = Array.isArray(raw) ? raw : [];
      const selectedOpts = step.options.filter((o) => selectedIds.includes(o.id));

      // Special scoring for insurable non-life risks (Weight 15: 1 line = 0, 2 lines = 7.5, 3+ lines = 15)
      if (step.id === 'insurable_risks') {
        const qualifyingLines = selectedOpts.filter((o) => !o.redFlagId);
        if (qualifyingLines.length >= 3) {
          earnedByCriterion.insurableRisks = 15;
        } else if (qualifyingLines.length === 2) {
          earnedByCriterion.insurableRisks = 7.5;
        } else {
          earnedByCriterion.insurableRisks = 0;
        }
      }

      for (const opt of selectedOpts) {
        if (opt.redFlagId && opt.redFlagReason) {
          redFlags.push({
            id: opt.redFlagId,
            label: opt.label,
            legalCitation: opt.redFlagReason,
          });
        }
      }
    } else if (step.type === 'red_flag_checklist') {
      const selectedIds = Array.isArray(raw) ? raw : [];
      const selectedOpts = step.options.filter((o) => selectedIds.includes(o.id));
      const hasNoneOfAbove = selectedIds.includes('rf_none_clean');

      if (hasNoneOfAbove && selectedOpts.every((o) => !o.redFlagId)) {
        earnedByCriterion.taxCompliance = 10;
      } else {
        const minorOnly =
          selectedIds.length === 1 && selectedIds.includes('rf_minor_bookkeeping');
        earnedByCriterion.taxCompliance = minorOnly ? 5 : 0;
      }

      for (const opt of selectedOpts) {
        if (opt.redFlagId && opt.redFlagReason) {
          redFlags.push({
            id: opt.redFlagId,
            label: opt.label,
            legalCitation: opt.redFlagReason,
          });
        }
      }
    }
  }

  const breakdown: ScoreBreakdownItem[] = (
    Object.keys(SCORE_CRITERIA_META) as ScoreCriterionKey[]
  ).map((key) => {
    const meta = SCORE_CRITERIA_META[key];
    const earned = earnedByCriterion[key];
    const ratio = earned / meta.weight;
    const status: 'strong' | 'moderate' | 'gap' =
      ratio >= 0.9 ? 'strong' : ratio >= 0.45 ? 'moderate' : 'gap';
    return {
      key,
      label: meta.label,
      weight: meta.weight,
      earned,
      benchmark: meta.benchmark,
      status,
    };
  });

  const totalScore = Math.round(
    breakdown.reduce((sum, item) => sum + item.earned, 0) * 10
  ) / 10;

  let tier: QualificationTier = 'decline';
  let tierLabel = 'Compliance Decline — Alternative Risk Financing Recommended';
  let recommendedSprintFee = 'Not Recommended';
  let recommendedDeposit = 'N/A';

  if (redFlags.length === 0 && totalScore >= 80 && feeReady) {
    tier = 'strong';
    tierLabel = 'Strong Captive Candidate (80–100 pts)';
    recommendedSprintFee = '$10,000–$15,000 flat fee';
    recommendedDeposit = '$5,000–$7,500 (50% deposit upon engagement)';
  } else if (redFlags.length === 0 && totalScore >= 60) {
    tier = 'conditional';
    tierLabel =
      totalScore >= 80 && !feeReady
        ? 'Financially Qualified — Fee Alignment Required'
        : 'Conditional Candidate (60–79 pts)';
    recommendedSprintFee = '$5,000–$7,500 scoped Readiness Sprint';
    recommendedDeposit = '$2,500–$3,750 (50% deposit upon engagement)';
  }

  const stateCode = (contact.operatingState || '').trim().toUpperCase();
  const stateLicensingWarning = CONSULTANT_LICENSE_STATES[stateCode] || null;
  const cpaReady = Boolean(contact.jointCpaMeetingConsent && contact.cpaName.trim());

  return {
    totalScore,
    maxScore: 100,
    tier,
    tierLabel,
    breakdown,
    redFlags,
    stateLicensingWarning,
    non831bTrack,
    recommendedSprintFee,
    recommendedDeposit,
    feeReady,
    cpaReady,
  };
}

export function resolveNextStepId(
  doc: FunnelDocument,
  currentStep: FunnelStep,
  answers: Record<string, string | string[]>,
  evaluation: EvaluationResult
): string | null {
  const answer = answers[currentStep.id];

  // Option-level direct jump (openFunnel answer-ID routing)
  if (typeof answer === 'string' && currentStep.options) {
    const opt = currentStep.options.find((o) => o.id === answer);
    if (opt?.nextStepId) return opt.nextStepId;
  }

  // Rule-level conditional branching
  if (currentStep.branchRules) {
    for (const rule of currentStep.branchRules) {
      const cond = rule.when;
      let match = true;
      if (cond.stepId && cond.optionId) {
        const val = answers[cond.stepId];
        match = Array.isArray(val) ? val.includes(cond.optionId) : val === cond.optionId;
      }
      if (match && typeof cond.hasRedFlags === 'boolean') {
        match = (evaluation.redFlags.length > 0) === cond.hasRedFlags;
      }
      if (match && typeof cond.minScore === 'number') {
        match = evaluation.totalScore >= cond.minScore;
      }
      if (match && typeof cond.maxScore === 'number') {
        match = evaluation.totalScore <= cond.maxScore;
      }
      if (match) return rule.goToStepId;
    }
  }

  if (currentStep.defaultNextStepId) {
    return currentStep.defaultNextStepId;
  }

  const idx = doc.steps.findIndex((s) => s.id === currentStep.id);
  return idx >= 0 && idx < doc.steps.length - 1 ? doc.steps[idx + 1].id : null;
}

export function buildOpenFunnelWebhookPayload(
  doc: FunnelDocument,
  answers: Record<string, string | string[]>,
  contact: ContactAndAdvisers,
  attribution: FunnelAttribution,
  telemetry: StepTelemetry[],
  evaluation: EvaluationResult
) {
  return {
    schema: 'openfunnel.lead.v1',
    funnelId: doc.id,
    funnelVersion: doc.version,
    complianceStandard: doc.complianceStandard,
    submittedAt: new Date().toISOString(),
    attribution,
    qualification: {
      score: evaluation.totalScore,
      maxScore: evaluation.maxScore,
      tier: evaluation.tier,
      tierLabel: evaluation.tierLabel,
      non831bTrack: evaluation.non831bTrack,
      feeReady: evaluation.feeReady,
      cpaJointMeetingReady: evaluation.cpaReady,
      recommendedSprintFee: evaluation.recommendedSprintFee,
      recommendedDeposit: evaluation.recommendedDeposit,
      redFlagCount: evaluation.redFlags.length,
      redFlags: evaluation.redFlags,
      stateLicensingAlert: evaluation.stateLicensingWarning,
      scorecardBreakdown: evaluation.breakdown,
    },
    lead: {
      firstName: contact.firstName,
      lastName: contact.lastName,
      email: contact.email,
      phone: contact.phone,
      companyName: contact.companyName,
      industry: contact.industry,
      operatingState: contact.operatingState,
      legalDisclaimerAccepted: contact.legalDisclaimerAccepted,
    },
    professionalCoordination: {
      currentCpa: {
        name: contact.cpaName,
        firm: contact.cpaFirm,
        email: contact.cpaEmail,
        jointMeetingAuthorized: contact.jointCpaMeetingConsent,
      },
      commercialInsuranceProvider: {
        brokerName: contact.commercialBrokerName,
        firm: contact.commercialBrokerFirm,
        implementationHandoffAcknowledged: contact.commercialProviderConsent,
      },
    },
    responses: answers,
    telemetry: {
      stepsCompleted: telemetry.length,
      stepEvents: telemetry,
    },
  };
}
