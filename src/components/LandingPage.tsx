import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  Scale,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import {
  COMPLIANCE_BOUNDARIES,
  DOMICILE_COMPARISON,
  FOUR_PRONG_TEST,
  KEY_BENCHMARKS_TICKER,
  LICENSED_BENCH,
  MASTER_LEGAL_DISCLAIMER,
  OFFER_LADDER,
  QUALIFYING_INDUSTRIES,
} from '../data/captiveContent';
import {
  IndustrySvgMark,
  NorthbankBrandMark,
  OrbitalMonogram,
} from './IconsAndMarks';
import { FunnelPrefill } from './SmartFunnelModal';

interface LandingPageProps {
  onLaunchFunnel: (prefill?: FunnelPrefill) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLaunchFunnel }) => {
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);
  const [hoveredIndustryId, setHoveredIndustryId] = useState<string | null>(null);
  const [activeStandardTab, setActiveStandardTab] = useState<
    'legal' | 'domiciles' | 'costs'
  >('legal');

  // Quick-start bottom card state (pipes directly into openFunnel)
  const [quickName, setQuickName] = useState('');
  const [quickCompany, setQuickCompany] = useState('');
  const [quickRevenue, setQuickRevenue] = useState('rev_5m_25m');
  const [quickIndustry, setQuickIndustry] = useState('Construction & Contractors');

  const activePhase = OFFER_LADDER[activePhaseIndex];

  const handleQuickStartSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLaunchFunnel({
      firstName: quickName.trim(),
      companyName: quickCompany.trim(),
      industry: quickIndustry,
      revenueOptionId: quickRevenue,
      sourceTag: 'bottom_launchpad',
    });
  };

  return (
    <div className="min-h-screen bg-[#0D1210] text-[#F4F3EE] selection:bg-[#EFC070]/30">
      {/* STICKY GLASS NAVIGATION (Matches Northbank Capital Top Bar) */}
      <header className="fixed top-0 inset-x-0 z-40 border-b border-white/[0.06] bg-[#0D1210]/75 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between gap-6">
          <a
            href="#top"
            className="flex items-center gap-3 group"
            aria-label="Northbank Captive Advisory Home"
          >
            <NorthbankBrandMark className="w-7 h-7 transition-transform duration-300 group-hover:scale-105" />
            <span className="text-[15px] tracking-tight font-semibold text-[#F4F3EE]">
              Northbank{' '}
              <span className="font-normal text-[#9AA39C]">Captive</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-[13px] text-[#B8C0BA]">
            <a href="#approach" className="hover:text-[#F4F3EE] transition-colors">
              Approach
            </a>
            <a href="#offer-ladder" className="hover:text-[#F4F3EE] transition-colors">
              Offer Ladder
            </a>
            <a href="#industries" className="hover:text-[#F4F3EE] transition-colors">
              Industries
            </a>
            <a href="#standards" className="hover:text-[#F4F3EE] transition-colors">
              Standards
            </a>
            <a href="#bench" className="hover:text-[#F4F3EE] transition-colors">
              Advisory Bench
            </a>
          </nav>

          <button
            type="button"
            onClick={() => onLaunchFunnel({ sourceTag: 'nav_cta' })}
            className="rounded-full bg-[#EFC070] px-5 py-2.5 text-xs sm:text-[13px] font-semibold text-[#0D1210] hover:bg-[#f5ce88] transition-all cursor-pointer shadow-[0_0_24px_rgba(239,192,112,0.28)]"
          >
            Start Qualification
          </button>
        </div>
      </header>

      {/* HERO SECTION (Full-bleed golden-hour skyline matching Frame 1) */}
      <section
        id="top"
        className="relative min-h-[92vh] flex flex-col justify-end pt-28 pb-16 sm:pb-20 overflow-hidden"
      >
        {/* Background skyline photograph */}
        <div className="absolute inset-0">
          <img
            src="./hero-skyline.jpg"
            alt="Financial district skyline at golden hour"
            className="w-full h-full object-cover object-center scale-[1.01]"
          />
          {/* Moody forest-obsidian directional vignette matching Northbank Capital */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(13,18,16,0.58) 0%, rgba(13,18,16,0.28) 38%, rgba(13,18,16,0.82) 76%, #0D1210 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 75% 70% at 18% 72%, rgba(13,18,16,0.88) 0%, rgba(13,18,16,0.35) 55%, rgba(13,18,16,0.12) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#C8CFC9]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EFC070]" />
                COMPLIANCE-FIRST CAPTIVE ADVISORY · IRC §831(B) &amp; §831(A)
              </div>

              <h1 className="mt-5 text-5xl sm:text-6xl lg:text-[74px] font-semibold tracking-[-0.03em] leading-[1.03] text-[#F4F3EE]">
                Retain real risk with
                <br />a captive{' '}
                <span className="font-serif-editorial italic font-normal text-[#EFC070] tracking-normal">
                  built to endure.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base sm:text-[17px] text-[#C8CFC9] leading-relaxed">
                We help profitable private companies decide whether a licensed
                captive insurance company is the right way to retain risk — and we
                manage the feasibility, design, and implementation process with
                your licensed CPA, captive attorney, and credentialed actuary.
              </p>

              {/* ALL CTA buttons lead directly into the openFunnel Smart Funnel */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onLaunchFunnel({ sourceTag: 'hero_primary' })}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#EFC070] px-7 py-3.5 text-sm font-semibold text-[#0D1210] hover:bg-[#f5ce88] transition-all cursor-pointer shadow-[0_0_32px_rgba(239,192,112,0.3)]"
                >
                  Start Readiness Scorecard
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onLaunchFunnel({ sourceTag: 'hero_secondary' })}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0D1210]/65 backdrop-blur-md px-7 py-3.5 text-sm font-medium text-[#F4F3EE] hover:border-[#EFC070]/60 hover:bg-[#141D18]/80 transition-all cursor-pointer"
                >
                  Review Fees &amp; Qualify
                </button>
              </div>
            </div>

            {/* Bottom-right institutional summary badge (Matches Frame 1) */}
            <div className="lg:text-right border-t lg:border-t-0 border-white/10 pt-5 lg:pt-0 shrink-0">
              <div className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#9AA39C]">
                READINESS · FEASIBILITY · IMPLEMENTATION
              </div>
              <div className="mt-1.5 font-serif-editorial italic text-2xl text-[#F4F3EE]">
                Independent fixed fees, compliance-first counsel.
              </div>
              <div className="mt-1.5 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#EFC070]">
                • 2026 CAP $2.9M · 2027 CAP $3.0M · MIN CAPITAL $250K
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE KEY BENCHMARKS TICKER (Matches Frame 2 & 3) */}
      <div className="border-y border-white/[0.08] bg-[#0B100E] overflow-hidden">
        <div className="flex items-center">
          <div className="shrink-0 z-10 bg-[#0B100E] border-r border-white/[0.08] px-5 sm:px-7 py-3.5 flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#F4F3EE]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EFC070]" />
            KEY NUMBERS
          </div>
          <div className="overflow-hidden flex-1 py-3.5">
            <div className="animate-marquee flex items-center gap-10 pr-10">
              {[...KEY_BENCHMARKS_TICKER, ...KEY_BENCHMARKS_TICKER].map(
                (item, idx) => (
                  <div
                    key={`${item.label}-${idx}`}
                    className="flex items-center gap-2.5 font-mono-label text-xs whitespace-nowrap"
                  >
                    <span className="text-[#F4F3EE] font-medium">
                      {item.label}
                    </span>
                    <span className="text-[#727D76]">{item.tag}</span>
                    <span className="text-[#EFC070] font-semibold">
                      ▲ {item.value}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 1: APPROACH & 2x2 METRICS GRID (Matches Frame 3) */}
      <section id="approach" className="py-24 sm:py-32 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-start">
            {/* Left Statement */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#9AA39C]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EFC070]" />
                OUR POSITIONING
              </div>
              <h2 className="mt-6 text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#F4F3EE]">
                We screen rigorously, stay independent and{' '}
                <span className="font-serif-editorial italic font-normal text-[#EFC070]">
                  say no when a captive does not fit.
                </span>{' '}
                <span className="text-[#6F7A73]">
                  Risk retention and feasibility — never “zero tax” pitches.
                  Fixed flat fees. Documented governance.
                </span>
              </h2>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onLaunchFunnel({ sourceTag: 'approach_cta' })}
                  className="inline-flex items-center gap-2 rounded-full border border-[#EFC070]/40 bg-[#EFC070]/10 px-6 py-3 text-xs sm:text-sm font-medium text-[#EFC070] hover:bg-[#EFC070] hover:text-[#0D1210] transition-all cursor-pointer"
                >
                  Run Your 100-Point Qualification Scorecard
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right 2x2 Hairline Metric Grid */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 border-t border-white/[0.09]">
                <div className="py-8 pr-6 sm:pr-8 border-b border-r border-white/[0.09]">
                  <div className="text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-tight text-[#F4F3EE]">
                    $2.9
                    <span className="font-serif-editorial italic font-normal text-[#EFC070]">
                      M
                    </span>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-[#9AA39C] leading-relaxed">
                    2026 IRC §831(b) net written premium ceiling (rising to{' '}
                    <span className="text-[#F4F3EE]">$3.0M in 2027</span>). A
                    statutory cap — never an actuarial target.
                  </p>
                </div>

                <div className="py-8 pl-6 sm:pl-8 border-b border-white/[0.09]">
                  <div className="text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-tight text-[#F4F3EE]">
                    $250
                    <span className="font-serif-editorial italic font-normal text-[#EFC070]">
                      K+
                    </span>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-[#9AA39C] leading-relaxed">
                    Minimum liquid regulatory capital for a U.S. pure captive
                    (VT, UT, TN, DE), held strictly for claims-paying capacity.
                  </p>
                </div>

                <div className="py-8 pr-6 sm:pr-8 border-r border-white/[0.09]">
                  <div className="text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-tight text-[#F4F3EE]">
                    80
                    <span className="font-serif-editorial italic font-normal text-[#EFC070]">
                      +
                    </span>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-[#9AA39C] leading-relaxed">
                    Scorecard benchmark for strong candidates (60–79 conditional;
                    below 60 or any IRS red flag declined upfront).
                  </p>
                </div>

                <div className="py-8 pl-6 sm:pl-8">
                  <div className="text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-tight text-[#F4F3EE]">
                    0
                    <span className="font-serif-editorial italic font-normal text-[#EFC070]">
                      %
                    </span>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-[#9AA39C] leading-relaxed">
                    Insurance commissions, carrier referral fees, or contingency
                    percentages of tax savings. Paid solely by you on flat fees.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Real-World Economics vs. Social Media Myth Strip */}
          <div className="mt-16 rounded-2xl border border-white/[0.09] bg-[#121915] p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <div className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#EFC070]">
                  REALITY CHECK · ILLUSTRATIVE MIDDLE-MARKET ECONOMICS (REPORT §3.5)
                </div>
                <h3 className="mt-2 text-lg sm:text-xl font-semibold text-[#F4F3EE]">
                  A captive is a risk-retention and deferral structure — not “zero tax” or free money.
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#9AA39C] leading-relaxed">
                  Example: A profitable company ($20M revenue, $2M EBITDA, 35% marginal rate) paying an actuarially determined <strong className="text-[#F4F3EE]">$1.0M</strong> premium deducts $1.0M ($350K federal tax reduction), while the captive pays <strong className="text-[#F4F3EE]">$150K</strong> operating costs, incurs <strong className="text-[#F4F3EE]">$500K</strong> expected losses, earns $40K investment income, and pays <strong className="text-[#F4F3EE]">$8,400</strong> corporate tax on investment income — while locking up <strong className="text-[#F4F3EE]">$500K</strong> in capital and <strong className="text-[#F4F3EE]">$500K</strong> in loss reserves to pay real claims.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onLaunchFunnel({ sourceTag: 'economics_cta' })}
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#EFC070] px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#0D1210] hover:bg-[#f5ce88] transition-colors cursor-pointer"
              >
                Test Your Company’s Fit
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INTERACTIVE 5-PHASE OFFER LADDER (Matches Frame 4 & 5) */}
      <section
        id="offer-ladder"
        className="py-24 sm:py-32 px-5 sm:px-8 border-t border-white/[0.06]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#9AA39C]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EFC070]" />
                THE OFFER LADDER · FLAT-FEE ENGAGEMENT MODEL
              </div>
              <h2 className="mt-4 text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.025em] leading-[1.08] text-[#F4F3EE]">
                Five disciplined phases from{' '}
                <span className="font-serif-editorial italic font-normal text-[#EFC070]">
                  readiness to legacy.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#9AA39C] leading-relaxed">
              Every engagement starts with a low-commitment paid Readiness Sprint
              and Joint CPA Review before any client commits $50K–$150K to
              implementation. Flat fees, 50% deposit, milestone billing, zero
              success fees.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Numbered Index Selector (Matches Frame 4 & 5) */}
            <div className="lg:col-span-5 divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
              {OFFER_LADDER.map((phase, index) => {
                const isActive = index === activePhaseIndex;
                return (
                  <div
                    key={phase.id}
                    role="tab"
                    tabIndex={0}
                    aria-selected={isActive}
                    onClick={() => setActivePhaseIndex(index)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActivePhaseIndex(index);
                      }
                    }}
                    className={`py-6 flex items-center justify-between gap-4 cursor-pointer transition-all group ${
                      isActive ? 'opacity-100' : 'opacity-50 hover:opacity-85'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono-label text-xs ${
                          isActive ? 'text-[#EFC070]' : 'text-[#6A756E]'
                        }`}
                      >
                        {phase.number}
                      </span>
                      <div>
                        <div className="text-xl sm:text-2xl font-medium tracking-tight text-[#F4F3EE]">
                          {phase.title}
                        </div>
                        <div className="mt-1 font-mono-label text-[11px] text-[#9AA39C]">
                          {phase.fee} · {phase.duration}
                        </div>
                      </div>
                    </div>
                    <div
                      className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                        isActive
                          ? 'border-[#EFC070]/60 text-[#EFC070] bg-[#EFC070]/10'
                          : 'border-white/15 text-[#7B867F]'
                      }`}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Elevated Dark Showcase Card (Matches Frame 5) */}
            <div className="lg:col-span-7">
              <div className="relative rounded-3xl border border-white/[0.1] bg-gradient-to-b from-[#17211C] to-[#111714] p-7 sm:p-10 overflow-hidden shadow-2xl">
                {/* Ambient top gold glow */}
                <div
                  className="pointer-events-none absolute -top-24 right-10 w-80 h-56 rounded-full blur-3xl opacity-20"
                  style={{ background: '#EFC070' }}
                />

                {/* Minimalist ascending SVG gold trajectory matching Frame 4/5 */}
                <div className="relative h-28 w-full mb-4 border-b border-white/[0.06]">
                  <svg
                    viewBox="0 0 500 110"
                    fill="none"
                    className="w-full h-full"
                    preserveAspectRatio="none"
                  >
                    <line
                      x1="0"
                      y1="35"
                      x2="500"
                      y2="35"
                      stroke="rgba(255,255,255,0.05)"
                      strokeWidth="1"
                    />
                    <line
                      x1="0"
                      y1="72"
                      x2="500"
                      y2="72"
                      stroke="rgba(255,255,255,0.05)"
                      strokeWidth="1"
                    />
                    <path
                      d={activePhase.curvePoints}
                      stroke="#EFC070"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute top-0 right-0 font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#EFC070]">
                    PHASE {activePhase.number} · {activePhase.duration}
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F3EE] leading-snug">
                  {activePhase.headline}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] text-[#9AA39C] leading-relaxed">
                  {activePhase.summary}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-[#DCE1DD]">
                  {activePhase.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="text-[#EFC070] font-mono-label mt-0.5">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Mono Pill Badges matching Frame 5 */}
                <div className="mt-7 flex flex-wrap items-center gap-2.5">
                  <span className="font-mono-label text-[11px] rounded-full border border-[#EFC070]/35 bg-[#EFC070]/10 px-3.5 py-1.5 text-[#EFC070]">
                    Flat Fee {activePhase.fee}
                  </span>
                  <span className="font-mono-label text-[11px] rounded-full border border-white/12 bg-black/25 px-3.5 py-1.5 text-[#C8CFC9]">
                    {activePhase.depositRule}
                  </span>
                  <span className="font-mono-label text-[11px] rounded-full border border-white/12 bg-black/25 px-3.5 py-1.5 text-[#C8CFC9]">
                    {activePhase.cpaRole}
                  </span>
                </div>

                <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs text-[#8D9790]">
                    <strong className="text-[#C8CFC9]">Commercial Provider Role:</strong>{' '}
                    {activePhase.providerRole}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onLaunchFunnel({ sourceTag: `offer_phase_${activePhase.id}` })
                    }
                    className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#EFC070] px-6 py-3 text-xs sm:text-sm font-semibold text-[#0D1210] hover:bg-[#f5ce88] transition-colors cursor-pointer"
                  >
                    Qualify for Phase 01
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: TARGET INDUSTRIES MARK GRID (Matches Frame 6 & 7) */}
      <section
        id="industries"
        className="py-24 sm:py-32 px-5 sm:px-8 border-t border-white/[0.06]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#9AA39C]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EFC070]" />
                QUALIFYING SECTORS
              </div>
              <h2 className="mt-4 text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.025em] leading-[1.08] text-[#F4F3EE]">
                Built for profitable{' '}
                <span className="font-serif-editorial italic font-normal text-[#EFC070]">
                  multi-entity operators.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#9AA39C] leading-relaxed">
              Captives fit narrow, well-capitalized private businesses ($5M–$100M+
              revenue) with real non-life loss exposures. Hover a sector to view
              risk profile &amp; premium capacity, or click to enter the funnel.
            </p>
          </div>

          {/* 4-column Hairline Grid Matching Frame 6 & 7 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/[0.09]">
            {QUALIFYING_INDUSTRIES.map((sector) => {
              const isHovered = hoveredIndustryId === sector.id;
              return (
                <button
                  key={sector.id}
                  type="button"
                  onMouseEnter={() => setHoveredIndustryId(sector.id)}
                  onMouseLeave={() => setHoveredIndustryId(null)}
                  onClick={() =>
                    onLaunchFunnel({
                      industry: sector.name,
                      sourceTag: `industry_${sector.id}`,
                    })
                  }
                  className="text-left border-r border-b border-white/[0.09] p-7 sm:p-8 min-h-[190px] flex flex-col justify-between bg-[#0D1210] hover:bg-[#131B17] transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3.5">
                    <IndustrySvgMark type={sector.iconType} />
                    <span className="text-base font-medium tracking-tight text-[#F4F3EE] group-hover:text-[#EFC070] transition-colors">
                      {sector.name}
                    </span>
                  </div>

                  <div className="mt-6">
                    <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#EFC070]">
                      ACTUARIAL POTENTIAL · {sector.premiumRange}
                    </div>
                    <p className="mt-2 text-xs text-[#9AA39C] leading-relaxed">
                      {isHovered ? sector.fit : sector.risks}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3B: LEGAL ARCHITECTURE, DOMICILES & ALL-IN COST STACK */}
      <section
        id="standards"
        className="py-20 sm:py-24 px-5 sm:px-8 border-t border-white/[0.06] bg-[#0B100E]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#9AA39C]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EFC070]" />
                GOVERNING LAW, DOMICILES &amp; COST TRANSPARENCY
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F3EE]">
                Only the legal facts.{' '}
                <span className="font-serif-editorial italic font-normal text-[#EFC070]">
                  Zero shortcuts.
                </span>
              </h2>
            </div>

            {/* Clean Switcher */}
            <div className="inline-flex rounded-full border border-white/12 bg-[#131A16] p-1">
              {(
                [
                  ['legal', '4-Prong & T.D. 10029'],
                  ['domiciles', 'U.S. Domiciles'],
                  ['costs', 'All-In Cost Stack'],
                ] as const
              ).map(([tabKey, label]) => (
                <div
                  key={tabKey}
                  role="tab"
                  tabIndex={0}
                  aria-selected={activeStandardTab === tabKey}
                  onClick={() => setActiveStandardTab(tabKey)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveStandardTab(tabKey);
                    }
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                    activeStandardTab === tabKey
                      ? 'bg-[#EFC070] text-[#0D1210] font-semibold'
                      : 'text-[#9AA39C] hover:text-[#F4F3EE]'
                  }`}
                >
                  {label}
                </div>
              ))}
            </div>
          </div>

          {activeStandardTab === 'legal' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {FOUR_PRONG_TEST.map((prong) => (
                  <div
                    key={prong.num}
                    className="rounded-2xl border border-white/[0.09] bg-[#121915] p-6"
                  >
                    <div className="font-mono-label text-xs text-[#EFC070]">
                      PRONG {prong.num}
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-[#F4F3EE]">
                      {prong.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#9AA39C] leading-relaxed">
                      {prong.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[#EFC070]/25 bg-[#131B17] p-6">
                  <div className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#EFC070]">
                    IRS FINAL REGULATIONS (T.D. 10029 · JAN. 14, 2025)
                  </div>
                  <h4 className="mt-2 text-base font-semibold text-[#F4F3EE]">
                    Listed Transactions vs. Transactions of Interest &amp; Form 8886
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-[#9AA39C] leading-relaxed">
                    Under T.D. 10029, an 831(b) captive with 20%+ related ownership is a{' '}
                    <strong className="text-[#F4F3EE]">Listed Transaction</strong> if it has both a{' '}
                    <strong className="text-[#F4F3EE]">financing factor</strong> (loan-back/guarantee) and a{' '}
                    <strong className="text-[#F4F3EE]">10-year loss ratio below 30%</strong>, or a{' '}
                    <strong className="text-[#F4F3EE]">Transaction of Interest</strong> if it has either a financing factor or a{' '}
                    <strong className="text-[#F4F3EE]">loss ratio below 60%</strong>. Despite pending 5th/6th Circuit appeals (<em>CIC Services</em>, <em>Drake Plastics</em>, <em>Ryan LLC</em>), conservative compliance requires coordinating{' '}
                    <strong className="text-[#F4F3EE]">Form 8886</strong> with your CPA (avoiding IRC §6707A penalties up to $200,000/yr) and{' '}
                    <strong className="text-[#F4F3EE]">Form 8918 / §6112</strong> where material-advisor thresholds apply.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.09] bg-[#121915] p-6">
                  <div className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#EFC070]">
                    ENFORCEMENT REALITY &amp; TAX COURT RECORD
                  </div>
                  <h4 className="mt-2 text-base font-semibold text-[#F4F3EE]">
                    Why Rigorous Pre-Screening Protects Your Enterprise
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-[#9AA39C] leading-relaxed">
                    Abusive micro-captives remained on the IRS “Dirty Dozen” in 2026. Through October 2026, the IRS has won every litigated micro-captive case on the merits (<em>Avrahami</em>, <em>Syzygy</em>, <em>Caylor</em>, <em>Reserve Mechanical</em>, <em>Keating</em>, <em>Swift</em> [5th Cir. 2025], and <em>Patel</em> [Nov. 2025, upholding a 40% strict-liability §6662(i) penalty]). A defensible captive requires genuine actuarial risk transfer, bona fide risk distribution, paid legitimate claims, independent governance, and full disclosure.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeStandardTab === 'domiciles' && (
            <div className="rounded-2xl border border-white/[0.09] bg-[#121915] overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/[0.09] font-mono-label text-[10px] uppercase tracking-[0.15em] text-[#EFC070]">
                    <th className="py-4 px-5">Domicile</th>
                    <th className="py-4 px-5">Pure Min Capital</th>
                    <th className="py-4 px-5">Premium Tax</th>
                    <th className="py-4 px-5">License / Filing</th>
                    <th className="py-4 px-5">Speed</th>
                    <th className="py-4 px-5">Best Fit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.07]">
                  {DOMICILE_COMPARISON.map((row) => (
                    <tr key={row.domicile} className="hover:bg-white/[0.02]">
                      <td className="py-4 px-5 font-semibold text-[#F4F3EE]">
                        {row.domicile}
                      </td>
                      <td className="py-4 px-5 font-mono-label text-[#EFC070]">
                        {row.minCapital}
                      </td>
                      <td className="py-4 px-5 text-[#C8CFC9]">{row.premiumTax}</td>
                      <td className="py-4 px-5 text-[#9AA39C]">{row.licenseFees}</td>
                      <td className="py-4 px-5 font-mono-label text-[#C8CFC9]">
                        {row.speed}
                      </td>
                      <td className="py-4 px-5 text-[#9AA39C]">{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeStandardTab === 'costs' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 rounded-2xl border border-white/[0.09] bg-[#121915] overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-white/[0.09] font-mono-label text-[10px] uppercase tracking-[0.15em] text-[#EFC070]">
                      <th className="py-3.5 px-5">Cost Component</th>
                      <th className="py-3.5 px-5">Setup (One-Time)</th>
                      <th className="py-3.5 px-5">Annual (Ongoing)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.07] text-[#C8CFC9]">
                    <tr>
                      <td className="py-3 px-5 font-medium text-[#F4F3EE]">Feasibility &amp; Design Study</td>
                      <td className="py-3 px-5 font-mono-label">$20,000–$50,000</td>
                      <td className="py-3 px-5 font-mono-label text-[#6F7A73]">—</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-5 font-medium text-[#F4F3EE]">Legal Formation &amp; Policy Drafting</td>
                      <td className="py-3 px-5 font-mono-label">$15,000–$40,000</td>
                      <td className="py-3 px-5 font-mono-label">$5,000–$15,000</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-5 font-medium text-[#F4F3EE]">Independent Actuarial Study</td>
                      <td className="py-3 px-5 font-mono-label">$10,000–$25,000</td>
                      <td className="py-3 px-5 font-mono-label">$5,000–$15,000</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-5 font-medium text-[#F4F3EE]">Domicile Application &amp; Review Fees</td>
                      <td className="py-3 px-5 font-mono-label">$7,000–$15,000</td>
                      <td className="py-3 px-5 font-mono-label">$5,000–$10,000</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-5 font-medium text-[#F4F3EE]">Approved Captive Manager</td>
                      <td className="py-3 px-5 font-mono-label">$25,000–$50,000</td>
                      <td className="py-3 px-5 font-mono-label">$25,000–$50,000</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-5 font-medium text-[#F4F3EE]">CPA Tax, Form 1120-PC &amp; Annual Audit</td>
                      <td className="py-3 px-5 font-mono-label">$10,000–$25,000</td>
                      <td className="py-3 px-5 font-mono-label">$10,000–$25,000</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-5 font-medium text-[#F4F3EE]">Captive D&amp;O, E&amp;O &amp; Cyber Coverage</td>
                      <td className="py-3 px-5 font-mono-label">$5,000–$10,000</td>
                      <td className="py-3 px-5 font-mono-label">$5,000–$10,000</td>
                    </tr>
                    <tr className="bg-[#EFC070]/[0.06] font-semibold text-[#F4F3EE]">
                      <td className="py-3.5 px-5">Market Benchmark Subtotal (Excl. Capital &amp; Premium)</td>
                      <td className="py-3.5 px-5 font-mono-label text-[#EFC070]">$50,000–$150,000</td>
                      <td className="py-3.5 px-5 font-mono-label text-[#EFC070]">$25,000–$75,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lg:col-span-4 rounded-2xl border border-[#EFC070]/30 bg-[#131B17] p-6 flex flex-col justify-between">
                <div>
                  <div className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#EFC070]">
                    ALL-IN YEAR-1 CAPITAL &amp; BUDGET REALITY
                  </div>
                  <div className="mt-4 space-y-4">
                    <div>
                      <div className="text-xs text-[#9AA39C]">All-In Year-1 Professional &amp; Setup Costs</div>
                      <div className="text-2xl font-semibold text-[#F4F3EE] font-mono-label">
                        $100,000–$250,000
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[#9AA39C]">Dedicated Regulatory Capital (Client’s Money)</div>
                      <div className="text-2xl font-semibold text-[#EFC070] font-mono-label">
                        $250,000–$1,000,000
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[#9AA39C]">Actuarial Annual Premium Range</div>
                      <div className="text-2xl font-semibold text-[#F4F3EE] font-mono-label">
                        $500,000–$3,000,000
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onLaunchFunnel({ sourceTag: 'cost_stack_cta' })}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#EFC070] px-5 py-3 text-xs sm:text-sm font-semibold text-[#0D1210] hover:bg-[#f5ce88] transition-colors cursor-pointer"
                >
                  Start $5K–$15K Readiness Assessment
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4: THE MULTIDISCIPLINARY LICENSED BENCH (Matches Frame 7 & 8) */}
      <section
        id="bench"
        className="py-24 sm:py-32 px-5 sm:px-8 border-t border-white/[0.06]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#9AA39C]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EFC070]" />
                THE LICENSED BENCH · ADVISORY / QUARTERBACK MODEL
              </div>
              <h2 className="mt-4 text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.025em] leading-[1.08] text-[#F4F3EE]">
                Independent quarterback,{' '}
                <span className="font-serif-editorial italic font-normal text-[#EFC070]">
                  licensed specialists.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#9AA39C] leading-relaxed">
              Every regulated deliverable is signed by an independently engaged
              licensed specialist. We coordinate the workstreams, hold a mandatory
              Joint CPA Assessment Meeting, and hand commercial coverage/fronting
              to a licensed commercial insurance provider.
            </p>
          </div>

          {/* 4 Orbital Monogram Cards (Matches Frame 7 & 8) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LICENSED_BENCH.map((member) => (
              <div
                key={member.initials}
                className="rounded-2xl border border-white/[0.09] bg-[#121915] overflow-hidden flex flex-col"
              >
                <OrbitalMonogram
                  initials={member.initials}
                  arcOffset={member.arcOffset}
                />
                <div className="p-6 flex-1 flex flex-col justify-between border-t border-white/[0.07]">
                  <div>
                    <h3 className="text-lg font-semibold text-[#F4F3EE]">
                      {member.role}
                    </h3>
                    <div className="mt-1 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#EFC070]">
                      {member.credential}
                    </div>
                    <p className="mt-3 text-xs sm:text-sm text-[#9AA39C] leading-relaxed">
                      {member.responsibility}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-white/[0.07] font-mono-label text-[10px] uppercase tracking-[0.12em] text-[#C8CFC9]">
                    TYPICAL FEE · {member.fee}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Supporting Licensed Specialists Bar (Commercial Insurance Broker, Banker, Auditor) */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-[#EFC070]/25 bg-[#131B17] p-5 flex items-start gap-3.5">
              <Building2 className="w-5 h-5 text-[#EFC070] shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-[#F4F3EE]">
                  Licensed Commercial Insurance Provider / Broker
                </div>
                <div className="font-mono-label text-[10px] uppercase tracking-[0.13em] text-[#EFC070] mt-0.5">
                  PRODUCER LICENSE · COMMERCIAL &amp; FRONTING PLACEMENT
                </div>
                <p className="mt-1.5 text-xs text-[#9AA39C]">
                  Places commercial insurance layers, admitted fronting paper, and commercial renewals during possible implementation (never sold or quoted by Northbank).
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-[#121915] p-5 flex items-start gap-3.5">
              <ShieldCheck className="w-5 h-5 text-[#EFC070] shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-[#F4F3EE]">
                  Captive Banker &amp; Custodian
                </div>
                <div className="font-mono-label text-[10px] uppercase tracking-[0.13em] text-[#9AA39C] mt-0.5">
                  REGULATED BANK · SEGREGATED ACCOUNTS &amp; LOCS
                </div>
                <p className="mt-1.5 text-xs text-[#9AA39C]">
                  Maintains separately controlled captive capital, reserve accounts, and Letters of Credit compliant with domicile investment rules.
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-[#121915] p-5 flex items-start gap-3.5">
              <Scale className="w-5 h-5 text-[#EFC070] shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-[#F4F3EE]">
                  Independent Captive Auditor
                </div>
                <div className="font-mono-label text-[10px] uppercase tracking-[0.13em] text-[#9AA39C] mt-0.5">
                  APPROVED CPA AUDITOR · $10K–$20K/YR
                </div>
                <p className="mt-1.5 text-xs text-[#9AA39C]">
                  Conducts mandatory annual statutory financial audits required by Vermont, Utah, Tennessee, Delaware, and offshore domiciles.
                </p>
              </div>
            </div>
          </div>

          {/* What We Do / What We Do Not Do Licensing Boundary Ledger */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/[0.09] bg-[#121915] p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#EFC070]">
                <ShieldCheck className="w-4 h-4" />
                WHAT NORTHBANK CAPTIVE ADVISORY DOES
              </div>
              <ul className="mt-5 space-y-3 text-sm text-[#DCE1DD]">
                {COMPLIANCE_BOUNDARIES.weDo.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#EFC070] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/[0.09] bg-[#121915] p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.16em] text-rose-300">
                <ShieldAlert className="w-4 h-4" />
                STRICT LICENSING BOUNDARIES (WHAT WE DO NOT DO)
              </div>
              <ul className="mt-5 space-y-3 text-sm text-[#B8C0BA]">
                {COMPLIANCE_BOUNDARIES.weDoNotDo.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <XCircle className="w-4 h-4 text-rose-400/80 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: BOTTOM CONVERSION LAUNCHPAD (Matches Frame 9) */}
      <section
        id="get-started"
        className="py-24 sm:py-32 px-5 sm:px-8 border-t border-white/[0.06] relative overflow-hidden"
      >
        {/* Subtle warm ambient corner glow matching Frame 8/9 */}
        <div
          className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[420px] rounded-full blur-[120px] opacity-15"
          style={{ background: '#EFC070' }}
        />

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Headline + 3 Numbered Hairline Steps */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#9AA39C]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EFC070]" />
              FOR QUALIFYING PRIVATE COMPANIES &amp; HNW OWNERS
            </div>
            <h2 className="mt-5 text-4xl sm:text-5xl lg:text-[62px] font-semibold tracking-[-0.03em] leading-[1.04] text-[#F4F3EE]">
              Evaluating a captive?{' '}
              <span className="font-serif-editorial italic font-normal text-[#EFC070]">
                Start with the scorecard.
              </span>
            </h2>

            <div className="mt-12 divide-y divide-white/[0.09] border-t border-b border-white/[0.09]">
              <div className="py-5 flex items-start gap-5">
                <span className="font-mono-label text-xs text-[#EFC070] pt-1">01</span>
                <div>
                  <div className="text-base font-medium text-[#F4F3EE]">
                    Complete the openFunnel Smart Intake (100-Point Scorecard)
                  </div>
                  <p className="mt-1 text-sm text-[#9AA39C]">
                    13 structured risk, capital, and IRS T.D. 10029 compliance questions. Immediate Go / Conditional / Decline scoring.
                  </p>
                </div>
              </div>
              <div className="py-5 flex items-start gap-5">
                <span className="font-mono-label text-xs text-[#EFC070] pt-1">02</span>
                <div>
                  <div className="text-base font-medium text-[#F4F3EE]">
                    Captive Readiness Sprint ($5K–$15K Flat Fee) &amp; Joint CPA Call
                  </div>
                  <p className="mt-1 text-sm text-[#9AA39C]">
                    Qualified candidates sign our engagement letter (50% deposit) and convene a mandatory Joint Assessment Meeting with their current CPA.
                  </p>
                </div>
              </div>
              <div className="py-5 flex items-start gap-5">
                <span className="font-mono-label text-xs text-[#EFC070] pt-1">03</span>
                <div>
                  <div className="text-base font-medium text-[#F4F3EE]">
                    Actuarial Feasibility &amp; Licensed Commercial Implementation
                  </div>
                  <p className="mt-1 text-sm text-[#9AA39C]">
                    Proceed only with a documented Go decision — coordinating independent actuary, captive counsel, approved manager, and licensed commercial insurance provider.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Elevated Dark Launchpad Card (Matches Frame 9 Form Card -> Feeds Directly into openFunnel) */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleQuickStartSubmit}
              className="rounded-3xl border border-white/[0.11] bg-gradient-to-b from-[#161F1A] to-[#111714] p-7 sm:p-9 shadow-2xl"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#9AA39C] mb-2">
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    value={quickName}
                    onChange={(e) => setQuickName(e.target.value)}
                    placeholder="Marcus Sterling"
                    className="w-full rounded-xl border border-white/12 bg-[#0D1210] px-4 py-3 text-sm text-[#F4F3EE] placeholder:text-[#58635C] focus:border-[#EFC070] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#9AA39C] mb-2">
                    OPERATING COMPANY
                  </label>
                  <input
                    type="text"
                    value={quickCompany}
                    onChange={(e) => setQuickCompany(e.target.value)}
                    placeholder="Sterling Industrial Holdings"
                    className="w-full rounded-xl border border-white/12 bg-[#0D1210] px-4 py-3 text-sm text-[#F4F3EE] placeholder:text-[#58635C] focus:border-[#EFC070] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#9AA39C] mb-2">
                    ANNUAL REVENUE
                  </label>
                  <select
                    value={quickRevenue}
                    onChange={(e) => setQuickRevenue(e.target.value)}
                    className="w-full rounded-xl border border-white/12 bg-[#0D1210] px-4 py-3 text-sm text-[#F4F3EE] focus:border-[#EFC070] focus:outline-none"
                  >
                    <option value="rev_25m_plus">$25M+ Annual Revenue</option>
                    <option value="rev_5m_25m">$5M – $25M Annual Revenue</option>
                    <option value="rev_2m_5m">$2M – $5M Annual Revenue</option>
                    <option value="rev_under_2m">Under $2M Annual Revenue</option>
                  </select>
                </div>
                <div>
                  <label className="block font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#9AA39C] mb-2">
                    PRIMARY SECTOR
                  </label>
                  <select
                    value={quickIndustry}
                    onChange={(e) => setQuickIndustry(e.target.value)}
                    className="w-full rounded-xl border border-white/12 bg-[#0D1210] px-4 py-3 text-sm text-[#F4F3EE] focus:border-[#EFC070] focus:outline-none"
                  >
                    {QUALIFYING_INDUSTRIES.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#0D1210]/70 p-4 text-xs text-[#9AA39C] leading-relaxed">
                <strong className="text-[#EFC070]">Upfront Transparency:</strong>{' '}
                Captive Readiness Sprints are <span className="text-[#F4F3EE]">$5,000–$15,000 flat fee</span> (50% deposit). Full implementation requires <span className="text-[#F4F3EE]">$250,000+ regulatory capital</span>, independent actuarial underwriting, and joint coordination with your CPA &amp; licensed commercial insurance provider.
              </div>

              <button
                type="submit"
                className="mt-6 w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#EFC070] px-7 py-4 text-sm font-semibold text-[#0D1210] hover:bg-[#f5ce88] transition-all cursor-pointer shadow-[0_0_32px_rgba(239,192,112,0.28)]"
              >
                Launch Smart Qualification Funnel
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="mt-4 text-center font-mono-label text-[11px] text-[#838E87]">
                Median completion time: 4 minutes · Instant 100-Point Scorecard &amp; Compliance Dossier
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* MANDATORY LEGAL & REGULATORY DISCLAIMER FOOTER */}
      <footer className="border-t border-white/[0.08] bg-[#090D0B] py-14 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <NorthbankBrandMark className="w-6 h-6" />
              <span className="text-sm font-semibold text-[#F4F3EE]">
                Northbank <span className="font-normal text-[#9AA39C]">Captive Advisory LLC</span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => onLaunchFunnel({ sourceTag: 'footer_cta' })}
              className="inline-flex items-center gap-2 rounded-full border border-[#EFC070]/40 px-5 py-2 text-xs font-medium text-[#EFC070] hover:bg-[#EFC070] hover:text-[#0D1210] transition-colors cursor-pointer self-start sm:self-auto"
            >
              Begin Captive Readiness Assessment
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#0E1411] p-5 sm:p-6 flex items-start gap-3.5">
            <Scale className="w-4 h-4 text-[#EFC070] shrink-0 mt-1" />
            <p className="text-[11px] sm:text-xs text-[#8D9790] leading-relaxed">
              {MASTER_LEGAL_DISCLAIMER}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-mono-label text-[#616C65]">
            <span>© 2026 NORTHBANK CAPTIVE ADVISORY LLC · ALL RIGHTS RESERVED</span>
            <span>ADVISORY / QUARTERBACK MODEL · NOT AN INSURANCE PRODUCER, LAW FIRM, OR CPA FIRM</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
