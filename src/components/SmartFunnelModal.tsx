import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Download,
  FileText,
  Printer,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { CAPTIVE_FUNNEL_DOCUMENT, US_STATES } from '../funnel/captiveFunnelDocument';
import {
  ContactAndAdvisers,
  FunnelAttribution,
  StepTelemetry,
  buildOpenFunnelWebhookPayload,
  captureAttribution,
  evaluateFunnel,
  pipeTemplate,
  resolveNextStepId,
} from '../funnel/openFunnelEngine';
import { COMPACT_FUNNEL_DISCLAIMER, OFFER_LADDER } from '../data/captiveContent';
import { NorthbankBrandMark } from './IconsAndMarks';

export interface FunnelPrefill {
  firstName?: string;
  companyName?: string;
  industry?: string;
  revenueOptionId?: string;
  sourceTag?: string;
}

interface SmartFunnelModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefill?: FunnelPrefill;
}

const INITIAL_CONTACT: ContactAndAdvisers = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  companyName: '',
  industry: '',
  operatingState: '',
  cpaName: '',
  cpaFirm: '',
  cpaEmail: '',
  jointCpaMeetingConsent: true,
  commercialBrokerName: '',
  commercialBrokerFirm: '',
  commercialProviderConsent: true,
  legalDisclaimerAccepted: false,
};

export const SmartFunnelModal: React.FC<SmartFunnelModalProps> = ({
  isOpen,
  onClose,
  prefill,
}) => {
  const doc = CAPTIVE_FUNNEL_DOCUMENT;
  const [currentStepId, setCurrentStepId] = useState<string>(doc.initialStepId);
  const [history, setHistory] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [contact, setContact] = useState<ContactAndAdvisers>(INITIAL_CONTACT);
  const [attribution, setAttribution] = useState<FunnelAttribution>(() => captureAttribution());
  const [telemetry, setTelemetry] = useState<StepTelemetry[]>([]);
  const [stepEnteredMs, setStepEnteredMs] = useState<number>(Date.now());
  const [formError, setFormError] = useState<string | null>(null);
  const [showWebhookJson, setShowWebhookJson] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [selectedMeetingWindow, setSelectedMeetingWindow] = useState('Next 5 Business Days · Joint Owner + CPA Call');

  // Apply prefill when funnel opens
  useEffect(() => {
    if (!isOpen) return;
    setAttribution(captureAttribution());
    setStepEnteredMs(Date.now());
    setFormError(null);
    if (prefill) {
      setContact((prev) => ({
        ...prev,
        firstName: prefill.firstName || prev.firstName,
        companyName: prefill.companyName || prev.companyName,
        industry: prefill.industry || prev.industry,
      }));
      if (prefill.revenueOptionId) {
        setAnswers((prev) => ({ ...prev, revenue: prefill.revenueOptionId! }));
      }
    }
  }, [isOpen, prefill]);

  // Lock body scroll while funnel modal is open
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const currentStep = useMemo(
    () => doc.steps.find((s) => s.id === currentStepId) || doc.steps[0],
    [doc.steps, currentStepId]
  );

  const evaluation = useMemo(
    () => evaluateFunnel(doc, answers, contact),
    [doc, answers, contact]
  );

  // Auto-advance the openFunnel "calculating" step
  useEffect(() => {
    if (!isOpen || currentStep.type !== 'calculating') return;
    const timer = window.setTimeout(() => {
      setCurrentStepId('outcome');
    }, 1450);
    return () => window.clearTimeout(timer);
  }, [isOpen, currentStep.type]);

  const interactiveSteps = useMemo(
    () => doc.steps.filter((s) => s.type !== 'calculating' && s.type !== 'outcome'),
    [doc.steps]
  );

  const progressIndex = interactiveSteps.findIndex((s) => s.id === currentStep.id);
  const progressPct =
    currentStep.type === 'outcome'
      ? 100
      : currentStep.type === 'calculating'
        ? 96
        : Math.round(((progressIndex + 1) / interactiveSteps.length) * 100);

  const pipingVars = useMemo(
    () => ({
      firstName: contact.firstName || 'Executive',
      lastName: contact.lastName || '',
      companyName: contact.companyName || 'Your Operating Company',
      greeting: contact.firstName ? `${contact.firstName}, ` : '',
      score: evaluation.totalScore,
      tier: evaluation.tierLabel,
      recommendedSprintFee: evaluation.recommendedSprintFee,
      cpaName: contact.cpaName || 'your current CPA',
    }),
    [contact, evaluation]
  );

  const webhookPayload = useMemo(
    () =>
      buildOpenFunnelWebhookPayload(
        doc,
        answers,
        contact,
        attribution,
        telemetry,
        evaluation
      ),
    [doc, answers, contact, attribution, telemetry, evaluation]
  );

  if (!isOpen) return null;

  const recordTelemetryAndNavigate = (nextId: string) => {
    const now = Date.now();
    setTelemetry((prev) => [
      ...prev,
      {
        stepId: currentStep.id,
        enteredAt: new Date(stepEnteredMs).toISOString(),
        completedAt: new Date(now).toISOString(),
        durationMs: now - stepEnteredMs,
      },
    ]);
    setHistory((prev) => [...prev, currentStep.id]);
    setCurrentStepId(nextId);
    setStepEnteredMs(now);
    setFormError(null);
  };

  const handleSingleSelect = (optionId: string) => {
    const updatedAnswers = { ...answers, [currentStep.id]: optionId };
    setAnswers(updatedAnswers);
    setFormError(null);
    const updatedEval = evaluateFunnel(doc, updatedAnswers, contact);
    const nextId = resolveNextStepId(doc, currentStep, updatedAnswers, updatedEval);
    if (nextId) {
      window.setTimeout(() => recordTelemetryAndNavigate(nextId), 180);
    }
  };

  const handleMultiToggle = (optionId: string) => {
    setFormError(null);
    const existing = Array.isArray(answers[currentStep.id])
      ? (answers[currentStep.id] as string[])
      : [];

    let next: string[];
    if (currentStep.id === 'tax_compliance_gate') {
      if (optionId === 'rf_none_clean') {
        next = existing.includes('rf_none_clean') ? [] : ['rf_none_clean'];
      } else {
        const withoutClean = existing.filter((id) => id !== 'rf_none_clean');
        next = withoutClean.includes(optionId)
          ? withoutClean.filter((id) => id !== optionId)
          : [...withoutClean, optionId];
      }
    } else {
      next = existing.includes(optionId)
        ? existing.filter((id) => id !== optionId)
        : [...existing, optionId];
    }

    setAnswers((prev) => ({ ...prev, [currentStep.id]: next }));
  };

  const handleContinue = () => {
    if (currentStep.type === 'multi_choice' || currentStep.type === 'red_flag_checklist') {
      const sel = answers[currentStep.id];
      if (!Array.isArray(sel) || sel.length === 0) {
        setFormError('Please select at least one option to continue.');
        return;
      }
    }

    if (currentStep.type === 'single_choice' || currentStep.type === 'fee_commitment') {
      if (!answers[currentStep.id]) {
        setFormError('Please select an option to continue.');
        return;
      }
    }

    if (currentStep.type === 'cpa_broker_intake') {
      if (!contact.firstName.trim() || !contact.lastName.trim()) {
        setFormError('Please enter your first and last name.');
        return;
      }
      if (!contact.email.trim() || !contact.email.includes('@')) {
        setFormError('Please enter a valid business email address.');
        return;
      }
      if (!contact.companyName.trim()) {
        setFormError('Please enter your operating company or family office name.');
        return;
      }
      if (!contact.operatingState) {
        setFormError('Please select your primary operating state for licensing compliance screening.');
        return;
      }
      if (!contact.legalDisclaimerAccepted) {
        setFormError(
          'Please acknowledge the legal, tax, and licensing disclosure notice before generating your Scorecard Dossier.'
        );
        return;
      }
    }

    const nextId = resolveNextStepId(doc, currentStep, answers, evaluation);
    if (nextId) {
      recordTelemetryAndNavigate(nextId);
    }
  };

  const handleBack = () => {
    if (history.length === 0) return;
    const prevId = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setCurrentStepId(prevId);
    setStepEnteredMs(Date.now());
    setFormError(null);
  };

  const handleReset = () => {
    setAnswers({});
    setContact(INITIAL_CONTACT);
    setHistory([]);
    setTelemetry([]);
    setCurrentStepId(doc.initialStepId);
    setBookingConfirmed(false);
    setShowWebhookJson(false);
    setFormError(null);
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(webhookPayload, null, 2));
      setCopiedJson(true);
      window.setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      // Fallback ignored in restricted contexts
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(webhookPayload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const slug = (contact.companyName || 'client').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    a.download = `northbank-captive-scorecard-${slug}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#0A0E0C]/95 backdrop-blur-xl overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Northbank Captive Readiness Smart Funnel"
    >
      {/* Top Funnel Chrome */}
      <header className="sticky top-0 z-20 border-b border-white/[0.08] bg-[#0D1210]/95 backdrop-blur-md no-print">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <NorthbankBrandMark className="w-7 h-7" />
            <div className="leading-tight">
              <div className="text-sm font-medium tracking-tight text-[#F4F3EE]">
                Northbank <span className="text-[#9AA39C] font-normal">Captive Readiness</span>
              </div>
              <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#EFC070]">
                openFunnel Smart Qualification Engine · IRC §831(b)
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {currentStep.type !== 'outcome' && (
              <div className="hidden sm:flex items-center gap-3">
                <div className="text-right">
                  <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#9AA39C]">
                    Live Scorecard
                  </div>
                  <div className="font-mono-label text-xs text-[#EFC070]">
                    {evaluation.totalScore} / 100 pts
                    {evaluation.redFlags.length > 0 && (
                      <span className="ml-2 text-rose-400">
                        · {evaluation.redFlags.length} Flag{evaluation.redFlags.length > 1 ? 's' : ''}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full border border-white/10 text-[#9AA39C] hover:text-[#F4F3EE] hover:border-white/25 transition-colors cursor-pointer"
              aria-label="Close qualification funnel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
        {/* Progress bar */}
        <div className="h-[2px] w-full bg-white/[0.05]">
          <div
            className="h-full bg-gradient-to-r from-[#D9A959] to-[#EFC070] transition-all duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      {/* Main Step Viewport */}
      <main className="flex-1 flex flex-col justify-center py-8 sm:py-12 px-4 sm:px-6">
        <div className="w-full max-w-3xl mx-auto">
          {/* Phase Eyebrow + Back button */}
          {currentStep.type !== 'calculating' && (
            <div className="flex items-center justify-between mb-6 no-print">
              <div className="flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#9AA39C]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EFC070]" />
                {currentStep.phaseTag}
              </div>
              {history.length > 0 && currentStep.type !== 'outcome' && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 text-xs font-mono-label uppercase tracking-[0.12em] text-[#9AA39C] hover:text-[#F4F3EE] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back
                </button>
              )}
            </div>
          )}

          {/* SINGLE CHOICE & FEE COMMITMENT */}
          {(currentStep.type === 'single_choice' || currentStep.type === 'fee_commitment') && (
            <div>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#F4F3EE] leading-[1.15]">
                {pipeTemplate(currentStep.title, pipingVars)}
              </h2>
              {currentStep.subtitle && (
                <p className="mt-4 text-sm sm:text-base text-[#9AA39C] leading-relaxed">
                  {currentStep.subtitle}
                </p>
              )}

              {/* Fee Ladder Transparency Matrix inside Step 12 */}
              {currentStep.type === 'fee_commitment' && (
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {OFFER_LADDER.slice(0, 4).map((phase) => (
                    <div
                      key={phase.id}
                      className={`rounded-xl border p-3.5 ${
                        phase.id === 'readiness'
                          ? 'border-[#EFC070]/50 bg-[#EFC070]/[0.07]'
                          : 'border-white/[0.08] bg-[#131A16]'
                      }`}
                    >
                      <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#EFC070]">
                        {phase.number} · {phase.duration}
                      </div>
                      <div className="mt-1 text-xs font-medium text-[#F4F3EE]">
                        {phase.shortTitle}
                      </div>
                      <div className="mt-1.5 font-mono-label text-sm font-semibold text-[#F4F3EE]">
                        {phase.fee}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-7 space-y-3">
                {currentStep.options?.map((opt) => {
                  const isSelected = answers[currentStep.id] === opt.id;
                  const isRedFlag = Boolean(opt.redFlagId);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSingleSelect(opt.id)}
                      className={`w-full text-left rounded-2xl border p-4 sm:p-5 transition-all duration-200 cursor-pointer group ${
                        isSelected
                          ? isRedFlag
                            ? 'border-rose-400/60 bg-rose-950/25'
                            : 'border-[#EFC070] bg-[#EFC070]/[0.08]'
                          : 'border-white/[0.09] bg-[#131A16] hover:border-[#EFC070]/45 hover:bg-[#17201B]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm sm:text-base font-medium text-[#F4F3EE]">
                              {opt.label}
                            </span>
                            {opt.badge && (
                              <span
                                className={`font-mono-label text-[10px] uppercase tracking-[0.12em] px-2 py-0.5 rounded-full border ${
                                  isRedFlag
                                    ? 'border-rose-400/40 text-rose-300 bg-rose-950/40'
                                    : 'border-[#EFC070]/35 text-[#EFC070] bg-[#EFC070]/10'
                                }`}
                              >
                                {opt.badge}
                              </span>
                            )}
                          </div>
                          {opt.sublabel && (
                            <p className="mt-1.5 text-xs sm:text-sm text-[#9AA39C] leading-relaxed">
                              {opt.sublabel}
                            </p>
                          )}
                        </div>
                        <div
                          className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? 'border-[#EFC070] bg-[#EFC070] text-[#0D1210]'
                              : 'border-white/20 group-hover:border-[#EFC070]/60'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {currentStep.legalNote && (
                <div className="mt-6 rounded-xl border border-[#EFC070]/20 bg-[#131A16]/90 p-4 flex items-start gap-3">
                  <Scale className="w-4 h-4 text-[#EFC070] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#9AA39C] leading-relaxed">{currentStep.legalNote}</p>
                </div>
              )}
            </div>
          )}

          {/* MULTI CHOICE & RED FLAG CHECKLIST */}
          {(currentStep.type === 'multi_choice' || currentStep.type === 'red_flag_checklist') && (
            <div>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#F4F3EE] leading-[1.15]">
                {pipeTemplate(currentStep.title, pipingVars)}
              </h2>
              {currentStep.subtitle && (
                <p className="mt-4 text-sm sm:text-base text-[#9AA39C] leading-relaxed">
                  {currentStep.subtitle}
                </p>
              )}

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentStep.options?.map((opt) => {
                  const selectedArr = Array.isArray(answers[currentStep.id])
                    ? (answers[currentStep.id] as string[])
                    : [];
                  const isSelected = selectedArr.includes(opt.id);
                  const isRedFlag = Boolean(opt.redFlagId);
                  const isFullSpan =
                    currentStep.type === 'red_flag_checklist' ||
                    opt.id === 'risk_no_commercial' ||
                    opt.id === 'risk_key_life_personal';

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleMultiToggle(opt.id)}
                      className={`${isFullSpan ? 'sm:col-span-2' : ''} text-left rounded-2xl border p-4 transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? isRedFlag
                            ? 'border-rose-400/65 bg-rose-950/30'
                            : 'border-[#EFC070] bg-[#EFC070]/[0.09]'
                          : 'border-white/[0.09] bg-[#131A16] hover:border-[#EFC070]/40 hover:bg-[#17201B]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-medium text-[#F4F3EE]">{opt.label}</span>
                            {opt.badge && (
                              <span
                                className={`font-mono-label text-[10px] uppercase tracking-[0.12em] px-2 py-0.5 rounded-full border ${
                                  isRedFlag
                                    ? 'border-rose-400/40 text-rose-300 bg-rose-950/40'
                                    : 'border-[#EFC070]/35 text-[#EFC070] bg-[#EFC070]/10'
                                }`}
                              >
                                {opt.badge}
                              </span>
                            )}
                          </div>
                          {opt.sublabel && (
                            <p className="mt-1 text-xs text-[#9AA39C] leading-relaxed">
                              {opt.sublabel}
                            </p>
                          )}
                        </div>
                        <div
                          className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                            isSelected
                              ? isRedFlag
                                ? 'border-rose-400 bg-rose-400 text-[#0D1210]'
                                : 'border-[#EFC070] bg-[#EFC070] text-[#0D1210]'
                              : 'border-white/25'
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {currentStep.legalNote && (
                <div className="mt-6 rounded-xl border border-[#EFC070]/20 bg-[#131A16]/90 p-4 flex items-start gap-3">
                  <Scale className="w-4 h-4 text-[#EFC070] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#9AA39C] leading-relaxed">{currentStep.legalNote}</p>
                </div>
              )}

              {formError && (
                <p className="mt-4 text-xs text-rose-400 font-medium">{formError}</p>
              )}

              <div className="mt-7 flex justify-end">
                <button
                  type="button"
                  onClick={handleContinue}
                  className="inline-flex items-center gap-2 rounded-full bg-[#EFC070] px-7 py-3.5 text-sm font-semibold text-[#0D1210] hover:bg-[#f4cc86] transition-colors cursor-pointer shadow-[0_0_30px_rgba(239,192,112,0.2)]"
                >
                  Continue Assessment
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 13: EXECUTIVE, CURRENT CPA & LICENSED COMMERCIAL PROVIDER COORDINATION */}
          {currentStep.type === 'cpa_broker_intake' && (
            <div>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#F4F3EE] leading-[1.15]">
                {pipeTemplate(currentStep.title, pipingVars)}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#9AA39C] leading-relaxed">
                {currentStep.subtitle}
              </p>

              <div className="mt-7 space-y-6 rounded-2xl border border-white/[0.1] bg-[#131A16] p-5 sm:p-7">
                {/* Principal & Company */}
                <div>
                  <div className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#EFC070] mb-3">
                    01 · Principal & Operating Entity
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#9AA39C] mb-1.5">
                        First Name *
                      </label>
                      <input
                        type="text"
                        value={contact.firstName}
                        onChange={(e) => setContact({ ...contact, firstName: e.target.value })}
                        placeholder="Marcus"
                        className="w-full rounded-xl border border-white/12 bg-[#0D1210] px-3.5 py-2.5 text-sm text-[#F4F3EE] placeholder:text-[#5E6861] focus:border-[#EFC070] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#9AA39C] mb-1.5">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        value={contact.lastName}
                        onChange={(e) => setContact({ ...contact, lastName: e.target.value })}
                        placeholder="Sterling"
                        className="w-full rounded-xl border border-white/12 bg-[#0D1210] px-3.5 py-2.5 text-sm text-[#F4F3EE] placeholder:text-[#5E6861] focus:border-[#EFC070] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#9AA39C] mb-1.5">
                        Business Email *
                      </label>
                      <input
                        type="email"
                        value={contact.email}
                        onChange={(e) => setContact({ ...contact, email: e.target.value })}
                        placeholder="msterling@sterlingindustrial.com"
                        className="w-full rounded-xl border border-white/12 bg-[#0D1210] px-3.5 py-2.5 text-sm text-[#F4F3EE] placeholder:text-[#5E6861] focus:border-[#EFC070] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#9AA39C] mb-1.5">
                        Direct Phone
                      </label>
                      <input
                        type="tel"
                        value={contact.phone}
                        onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                        placeholder="(212) 555-0194"
                        className="w-full rounded-xl border border-white/12 bg-[#0D1210] px-3.5 py-2.5 text-sm text-[#F4F3EE] placeholder:text-[#5E6861] focus:border-[#EFC070] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#9AA39C] mb-1.5">
                        Operating Company / Family Office *
                      </label>
                      <input
                        type="text"
                        value={contact.companyName}
                        onChange={(e) => setContact({ ...contact, companyName: e.target.value })}
                        placeholder="Sterling Holdings LLC"
                        className="w-full rounded-xl border border-white/12 bg-[#0D1210] px-3.5 py-2.5 text-sm text-[#F4F3EE] placeholder:text-[#5E6861] focus:border-[#EFC070] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#9AA39C] mb-1.5">
                        Primary Operating State (Licensing Check) *
                      </label>
                      <select
                        value={contact.operatingState}
                        onChange={(e) => setContact({ ...contact, operatingState: e.target.value })}
                        className="w-full rounded-xl border border-white/12 bg-[#0D1210] px-3.5 py-2.5 text-sm text-[#F4F3EE] focus:border-[#EFC070] focus:outline-none"
                      >
                        <option value="">Select state…</option>
                        {US_STATES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Mandatory Joint CPA Assessment Meeting */}
                <div className="pt-5 border-t border-white/[0.08]">
                  <div className="flex items-center gap-2 font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#EFC070] mb-3">
                    <Users className="w-3.5 h-3.5" />
                    02 · Current CPA — Joint Assessment Meeting Coordination
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div>
                      <label className="block font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#9AA39C] mb-1.5">
                        Current CPA Name
                      </label>
                      <input
                        type="text"
                        value={contact.cpaName}
                        onChange={(e) => setContact({ ...contact, cpaName: e.target.value })}
                        placeholder="Elena Vance, CPA"
                        className="w-full rounded-xl border border-white/12 bg-[#0D1210] px-3.5 py-2.5 text-sm text-[#F4F3EE] placeholder:text-[#5E6861] focus:border-[#EFC070] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#9AA39C] mb-1.5">
                        CPA Firm
                      </label>
                      <input
                        type="text"
                        value={contact.cpaFirm}
                        onChange={(e) => setContact({ ...contact, cpaFirm: e.target.value })}
                        placeholder="RSM / Plante Moran / Regional CPA"
                        className="w-full rounded-xl border border-white/12 bg-[#0D1210] px-3.5 py-2.5 text-sm text-[#F4F3EE] placeholder:text-[#5E6861] focus:border-[#EFC070] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#9AA39C] mb-1.5">
                        CPA Email (Optional)
                      </label>
                      <input
                        type="email"
                        value={contact.cpaEmail}
                        onChange={(e) => setContact({ ...contact, cpaEmail: e.target.value })}
                        placeholder="evance@cpafirm.com"
                        className="w-full rounded-xl border border-white/12 bg-[#0D1210] px-3.5 py-2.5 text-sm text-[#F4F3EE] placeholder:text-[#5E6861] focus:border-[#EFC070] focus:outline-none"
                      />
                    </div>
                  </div>
                  <label className="mt-3.5 flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={contact.jointCpaMeetingConsent}
                      onChange={(e) =>
                        setContact({ ...contact, jointCpaMeetingConsent: e.target.checked })
                      }
                      className="mt-1 accent-[#EFC070] w-4 h-4 rounded"
                    />
                    <span className="text-xs text-[#C6CCC7] leading-relaxed">
                      I understand a <strong className="text-[#F4F3EE]">Joint Assessment Meeting with our current CPA</strong> is a core milestone of the Captive Readiness &amp; Feasibility phases (to review Form 1120-PC, §831(b) diversification, and Form 8886 obligations).
                    </span>
                  </label>
                </div>

                {/* Licensed Commercial Insurance Provider */}
                <div className="pt-5 border-t border-white/[0.08]">
                  <div className="flex items-center gap-2 font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#EFC070] mb-3">
                    <Building2 className="w-3.5 h-3.5" />
                    03 · Licensed Commercial Insurance Broker / Provider (Implementation Handoff)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#9AA39C] mb-1.5">
                        Current Commercial Broker Name (Optional)
                      </label>
                      <input
                        type="text"
                        value={contact.commercialBrokerName}
                        onChange={(e) =>
                          setContact({ ...contact, commercialBrokerName: e.target.value })
                        }
                        placeholder="David Chen, CPCU"
                        className="w-full rounded-xl border border-white/12 bg-[#0D1210] px-3.5 py-2.5 text-sm text-[#F4F3EE] placeholder:text-[#5E6861] focus:border-[#EFC070] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#9AA39C] mb-1.5">
                        Brokerage / Commercial Carrier Firm (Optional)
                      </label>
                      <input
                        type="text"
                        value={contact.commercialBrokerFirm}
                        onChange={(e) =>
                          setContact({ ...contact, commercialBrokerFirm: e.target.value })
                        }
                        placeholder="Marsh / Lockton / Regional Commercial Agency"
                        className="w-full rounded-xl border border-white/12 bg-[#0D1210] px-3.5 py-2.5 text-sm text-[#F4F3EE] placeholder:text-[#5E6861] focus:border-[#EFC070] focus:outline-none"
                      />
                    </div>
                  </div>
                  <label className="mt-3.5 flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={contact.commercialProviderConsent}
                      onChange={(e) =>
                        setContact({ ...contact, commercialProviderConsent: e.target.checked })
                      }
                      className="mt-1 accent-[#EFC070] w-4 h-4 rounded"
                    />
                    <span className="text-xs text-[#C6CCC7] leading-relaxed">
                      I acknowledge that Northbank Captive Advisory <strong className="text-[#F4F3EE]">does not sell, quote, or bind insurance</strong>; any commercial coverage adjustments, fronting carriers, or reinsurance placements during possible Implementation are executed exclusively through a licensed commercial insurance producer/provider.
                    </span>
                  </label>
                </div>

                {/* Mandatory Legal Disclaimer Acceptance */}
                <div className="pt-5 border-t border-white/[0.08]">
                  <label className="flex items-start gap-3 cursor-pointer rounded-xl border border-[#EFC070]/30 bg-[#EFC070]/[0.05] p-4">
                    <input
                      type="checkbox"
                      checked={contact.legalDisclaimerAccepted}
                      onChange={(e) =>
                        setContact({ ...contact, legalDisclaimerAccepted: e.target.checked })
                      }
                      className="mt-0.5 accent-[#EFC070] w-4 h-4 rounded shrink-0"
                    />
                    <span className="text-xs text-[#D7DCD8] leading-relaxed">
                      <strong className="text-[#EFC070]">Required Compliance Acknowledgment:</strong> I understand this assessment is educational and preliminary feasibility screening only — not legal, tax, actuarial, investment, or insurance advice. No tax savings or IRS audit outcomes are guaranteed. All legal, tax, actuarial, captive-management, and insurance-placement work must be performed by independently engaged licensed professionals.
                    </span>
                  </label>
                </div>
              </div>

              {formError && (
                <p className="mt-4 text-xs text-rose-400 font-medium">{formError}</p>
              )}

              <div className="mt-7 flex justify-end">
                <button
                  type="button"
                  onClick={handleContinue}
                  className="inline-flex items-center gap-2 rounded-full bg-[#EFC070] px-8 py-4 text-sm font-semibold text-[#0D1210] hover:bg-[#f4cc86] transition-colors cursor-pointer shadow-[0_0_32px_rgba(239,192,112,0.25)]"
                >
                  Generate 100-Point Scorecard Dossier
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* CALCULATING TRANSITION */}
          {currentStep.type === 'calculating' && (
            <div className="py-16 text-center">
              <div className="mx-auto w-20 h-20 rounded-full border border-[#EFC070]/30 flex items-center justify-center relative">
                <div className="absolute inset-0 rounded-full border-t-2 border-[#EFC070] animate-spin" />
                <Sparkles className="w-7 h-7 text-[#EFC070]" />
              </div>
              <h2 className="mt-7 text-2xl sm:text-3xl font-semibold text-[#F4F3EE]">
                {currentStep.title}
              </h2>
              <p className="mt-3 max-w-lg mx-auto text-sm text-[#9AA39C] leading-relaxed">
                {currentStep.subtitle}
              </p>
              <div className="mt-8 max-w-md mx-auto space-y-2 text-left font-mono-label text-[11px] text-[#9AA39C]">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                  <span>100-Point Weighted Underwriting Matrix</span>
                  <span className="text-[#EFC070]">VERIFIED</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                  <span>IRS T.D. 10029 &amp; 15-Point Red-Flag Screen</span>
                  <span className="text-[#EFC070]">VERIFIED</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>State Licensing &amp; CPA Handoff Protocol</span>
                  <span className="text-[#EFC070]">VERIFIED</span>
                </div>
              </div>
            </div>
          )}

          {/* DYNAMIC OUTCOME SCREEN (STRONG / CONDITIONAL / COMPLIANCE DECLINE) */}
          {currentStep.type === 'outcome' && (
            <div className="space-y-6">
              {/* Top Tier Banner */}
              <div
                className={`rounded-2xl border p-6 sm:p-8 ${
                  evaluation.tier === 'strong'
                    ? 'border-[#EFC070]/50 bg-gradient-to-br from-[#1A241E] to-[#111814]'
                    : evaluation.tier === 'conditional'
                      ? 'border-amber-400/40 bg-gradient-to-br from-[#201D14] to-[#121613]'
                      : 'border-rose-400/40 bg-gradient-to-br from-[#231517] to-[#121614]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.16em] px-3 py-1 rounded-full border border-white/15 bg-black/30 text-[#EFC070]">
                      {evaluation.tier === 'strong' ? (
                        <ShieldCheck className="w-3.5 h-3.5" />
                      ) : evaluation.tier === 'conditional' ? (
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-300" />
                      ) : (
                        <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                      )}
                      {evaluation.tierLabel}
                    </div>
                    <h2 className="mt-4 text-2xl sm:text-4xl font-semibold tracking-tight text-[#F4F3EE]">
                      {pipeTemplate(currentStep.title, pipingVars)}
                    </h2>
                    <p className="mt-1.5 text-sm text-[#9AA39C]">
                      {pipeTemplate(currentStep.subtitle || '', pipingVars)} · Operating State:{' '}
                      <span className="text-[#F4F3EE] font-medium">
                        {contact.operatingState || 'N/A'}
                      </span>
                    </p>
                  </div>

                  {/* Giant Score Circle */}
                  <div className="shrink-0 flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0D1210]/80 px-6 py-4">
                    <div>
                      <div className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#9AA39C]">
                        Qualification Score
                      </div>
                      <div className="mt-1 flex items-baseline gap-1">
                        <span className="text-4xl sm:text-5xl font-semibold text-[#F4F3EE]">
                          {evaluation.totalScore}
                        </span>
                        <span className="font-serif-editorial italic text-2xl text-[#EFC070]">
                          /100
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Non-831(b) Track Note */}
                {evaluation.non831bTrack && (
                  <div className="mt-5 rounded-xl border border-[#EFC070]/35 bg-[#EFC070]/10 p-4 text-xs sm:text-sm text-[#F4F3EE]">
                    <strong>Non-831(b) Captive Track Identified:</strong> Because estimated annual premium exceeds the IRC §831(b) cap ($2.9M for 2026 / $3.0M for 2027), our Readiness Sprint will model a standard <strong>IRC §831(a) licensed captive</strong> taxed on underwriting and investment income with full reserve deductions.
                  </div>
                )}

                {/* State Consultant-Licensing Notice */}
                {evaluation.stateLicensingWarning && (
                  <div className="mt-4 rounded-xl border border-amber-400/35 bg-amber-950/25 p-4 flex items-start gap-3">
                    <Scale className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-100/90 leading-relaxed">
                      <strong>State Licensing Compliance Boundary:</strong>{' '}
                      {evaluation.stateLicensingWarning}
                    </p>
                  </div>
                )}
              </div>

              {/* RED FLAGS TRIGGERED (IF ANY) */}
              {evaluation.redFlags.length > 0 && (
                <div className="rounded-2xl border border-rose-500/35 bg-[#191113] p-6">
                  <div className="flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.16em] text-rose-300">
                    <ShieldAlert className="w-4 h-4" />
                    Compliance Screening Alerts ({evaluation.redFlags.length})
                  </div>
                  <p className="mt-2 text-sm text-[#D1C6C8]">
                    Our compliance-first charter requires declining captive formation whenever IRS enforcement red flags or economic-substance disqualifiers are present.
                  </p>
                  <div className="mt-4 space-y-3">
                    {evaluation.redFlags.map((rf) => (
                      <div
                        key={rf.id}
                        className="rounded-xl border border-rose-500/20 bg-black/30 p-4"
                      >
                        <div className="text-sm font-medium text-rose-200">{rf.label}</div>
                        <p className="mt-1 text-xs text-[#B6B0B2] leading-relaxed">
                          {rf.legalCitation}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 rounded-xl border border-white/10 bg-[#131A16] p-4">
                    <div className="font-mono-label text-[10px] uppercase tracking-[0.15em] text-[#EFC070]">
                      Compliant Alternatives Recommended (Report §8.1)
                    </div>
                    <ul className="mt-2 space-y-1.5 text-xs text-[#C6CCC7] list-disc pl-4">
                      <li>
                        <strong>Commercial Insurance Optimization:</strong> Work with a licensed commercial insurance broker to negotiate higher deductibles, manuscript endorsements, or parametric weather/cyber coverage.
                      </li>
                      <li>
                        <strong>Balance-Sheet Self-Insurance:</strong> Retain predictable, low-frequency losses directly without forming an insurance subsidiary or triggering §831(b) / Form 8886 scrutiny.
                      </li>
                      <li>
                        <strong>Re-evaluate at Scale:</strong> Revisit captive feasibility once annual revenue exceeds $5M+, 3+ independent risk units exist, and risk retention — not tax reduction — drives the business case.
                      </li>
                    </ul>
                  </div>
                </div>
              )}

              {/* QUALIFIED NEXT STEPS: PRELIMINARY FEE + JOINT CPA MEETING + COMMERCIAL PROVIDER PATHWAY */}
              {evaluation.tier !== 'decline' && (
                <div className="rounded-2xl border border-[#EFC070]/35 bg-[#131A16] p-6 sm:p-7 space-y-6">
                  <div>
                    <div className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#EFC070]">
                      Recommended Immediate Engagement · Phase 01
                    </div>
                    <h3 className="mt-2 text-xl sm:text-2xl font-semibold text-[#F4F3EE]">
                      Captive Readiness Sprint &amp; Joint CPA Assessment
                    </h3>
                    <p className="mt-2 text-sm text-[#9AA39C] leading-relaxed">
                      Before committing $20,000–$50,000 to an actuarial Feasibility Study or $250,000+ in regulatory capital, our 1–2 week Readiness Sprint delivers a written Go / No-Go determination alongside your CPA.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div className="rounded-xl border border-white/10 bg-[#0D1210] p-4">
                      <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#9AA39C]">
                        Preliminary Advisory Fee
                      </div>
                      <div className="mt-1.5 text-lg font-semibold text-[#EFC070]">
                        {evaluation.recommendedSprintFee}
                      </div>
                      <div className="mt-1 text-xs text-[#9AA39C]">
                        {evaluation.recommendedDeposit}
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#0D1210] p-4">
                      <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#9AA39C]">
                        Joint CPA Assessment
                      </div>
                      <div className="mt-1.5 text-sm font-semibold text-[#F4F3EE]">
                        {contact.cpaName || 'Current Tax CPA'}
                      </div>
                      <div className="mt-1 text-xs text-[#9AA39C]">
                        {contact.cpaFirm || 'Mandatory tax & Form 8886 alignment session'}
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#0D1210] p-4">
                      <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#9AA39C]">
                        Commercial Provider Handoff
                      </div>
                      <div className="mt-1.5 text-sm font-semibold text-[#F4F3EE]">
                        {contact.commercialBrokerFirm || 'Licensed Commercial Producer'}
                      </div>
                      <div className="mt-1 text-xs text-[#9AA39C]">
                        Commercial layer &amp; fronting coordination during Implementation
                      </div>
                    </div>
                  </div>

                  {/* Step-by-step Progression toward Implementation */}
                  <div className="rounded-xl border border-white/[0.08] bg-[#0D1210]/70 p-4 sm:p-5">
                    <div className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#9AA39C] mb-3">
                      Phased Path From Readiness to Licensed Implementation
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                      <div>
                        <span className="font-mono-label text-[#EFC070]">STAGE 1 · WEEKS 1–2</span>
                        <div className="mt-1 font-medium text-[#F4F3EE]">
                          Engagement Letter &amp; 50% Deposit
                        </div>
                        <p className="mt-1 text-[#9AA39C]">
                          Execute written scope &amp; exclusions letter, fund 50% Readiness deposit, collect 5-year loss runs &amp; hold Joint CPA Meeting.
                        </p>
                      </div>
                      <div>
                        <span className="font-mono-label text-[#EFC070]">STAGE 2 · WEEKS 3–10</span>
                        <div className="mt-1 font-medium text-[#F4F3EE]">
                          Feasibility &amp; Actuarial Study ($20K–$50K)
                        </div>
                        <p className="mt-1 text-[#9AA39C]">
                          Independent ACAS/FCAS/MAAA actuarial premium study, 5-year pro forma, entity chart, domicile shortlist (VT/UT/TN/DE) &amp; CPA tax memo.
                        </p>
                      </div>
                      <div>
                        <span className="font-mono-label text-[#EFC070]">STAGE 3 · MONTHS 3–9</span>
                        <div className="mt-1 font-medium text-[#F4F3EE]">
                          Implementation ($50K–$150K) + Commercial Provider
                        </div>
                        <p className="mt-1 text-[#9AA39C]">
                          Captive attorney forms entity, approved manager secures Certificate of Authority, and licensed commercial insurance provider binds commercial/fronting layers.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Reserve Intro + Joint CPA Kickoff Action */}
                  {!bookingConfirmed ? (
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 no-print">
                      <select
                        value={selectedMeetingWindow}
                        onChange={(e) => setSelectedMeetingWindow(e.target.value)}
                        className="flex-1 rounded-full border border-white/15 bg-[#0D1210] px-4 py-3 text-xs sm:text-sm text-[#F4F3EE] focus:border-[#EFC070] focus:outline-none"
                      >
                        <option>Next 5 Business Days · Joint Owner + CPA Call</option>
                        <option>Week 1 Principal Intro → Week 2 Joint CPA Session</option>
                        <option>Request Readiness Engagement Letter &amp; 50% Deposit Invoice First</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => setBookingConfirmed(true)}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#EFC070] px-6 py-3.5 text-sm font-semibold text-[#0D1210] hover:bg-[#f4cc86] transition-colors cursor-pointer"
                      >
                        <Calendar className="w-4 h-4" />
                        Request Engagement Letter &amp; CPA Call
                      </button>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-emerald-400/35 bg-emerald-950/25 p-4 flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div className="text-xs sm:text-sm text-emerald-100">
                        <strong>Readiness Request Logged ({selectedMeetingWindow}):</strong> Your 100-Point Scorecard Dossier and openFunnel intake record are ready for partner review. Next step: a 15-minute alignment call followed by the Captive Readiness Sprint engagement letter (50% deposit) and Joint CPA Assessment invitation.
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 10-CRITERION WEIGHTED SCORECARD BREAKDOWN */}
              <div className="rounded-2xl border border-white/[0.09] bg-[#131A16] p-6">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div>
                    <div className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#EFC070]">
                      100-Point Captive Qualification Scorecard
                    </div>
                    <h3 className="mt-1 text-lg font-semibold text-[#F4F3EE]">
                      Criterion-by-Criterion Audit Breakdown
                    </h3>
                  </div>
                  <div className="font-mono-label text-xs text-[#9AA39C]">
                    80+ Strong · 60–79 Conditional · &lt;60 Decline
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {evaluation.breakdown.map((item) => {
                    const pct = Math.round((item.earned / item.weight) * 100);
                    return (
                      <div
                        key={item.key}
                        className="rounded-xl border border-white/[0.07] bg-[#0D1210] p-3.5"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-[#F4F3EE]">{item.label}</span>
                          <span
                            className={`font-mono-label font-semibold ${
                              item.status === 'strong'
                                ? 'text-[#EFC070]'
                                : item.status === 'moderate'
                                  ? 'text-amber-300'
                                  : 'text-rose-400'
                            }`}
                          >
                            {item.earned} / {item.weight}
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              item.status === 'strong'
                                ? 'bg-[#EFC070]'
                                : item.status === 'moderate'
                                  ? 'bg-amber-400'
                                  : 'bg-rose-500'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <div className="mt-1.5 font-mono-label text-[10px] text-[#7D8780]">
                          Strong benchmark: {item.benchmark}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Bar: Print Dossier, Inspect/Export openFunnel Webhook JSON, Restart */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 no-print">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#131A16] px-4 py-2.5 text-xs font-medium text-[#F4F3EE] hover:border-[#EFC070]/50 transition-colors cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5 text-[#EFC070]" />
                    Print / Save PDF Dossier
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadJson}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#131A16] px-4 py-2.5 text-xs font-medium text-[#F4F3EE] hover:border-[#EFC070]/50 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#EFC070]" />
                    Export openFunnel JSON
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowWebhookJson((v) => !v)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#131A16] px-4 py-2.5 text-xs font-medium text-[#9AA39C] hover:text-[#F4F3EE] transition-colors cursor-pointer"
                  >
                    <Code2 className="w-3.5 h-3.5 text-[#EFC070]" />
                    {showWebhookJson ? 'Hide' : 'Inspect'} openFunnel Webhook Payload
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-mono-label uppercase tracking-[0.12em] text-[#9AA39C] hover:text-[#F4F3EE] cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  New Assessment
                </button>
              </div>

              {/* openFunnel JSON Webhook Payload Inspector */}
              {showWebhookJson && (
                <div className="rounded-2xl border border-white/10 bg-[#090D0B] p-4 no-print">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#EFC070]">
                      openFunnel Lead &amp; Telemetry Webhook Payload (schema: openfunnel.lead.v1)
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyJson}
                      className="inline-flex items-center gap-1.5 text-xs text-[#9AA39C] hover:text-[#F4F3EE] cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      {copiedJson ? 'Copied!' : 'Copy JSON'}
                    </button>
                  </div>
                  <pre className="max-h-72 overflow-auto text-[11px] font-mono-label text-[#B4BFB7] leading-relaxed">
                    {JSON.stringify(webhookPayload, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Persistent Legal Disclaimer Bar inside the Funnel Process */}
      <footer className="border-t border-white/[0.07] bg-[#0B0F0D] py-4 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto flex items-start gap-2.5 text-[11px] text-[#7A847D] leading-relaxed">
          <Scale className="w-3.5 h-3.5 text-[#EFC070]/80 shrink-0 mt-0.5" />
          <p>{COMPACT_FUNNEL_DISCLAIMER}</p>
        </div>
      </footer>
    </div>
  );
};
