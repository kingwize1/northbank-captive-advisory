# Northbank Captive Advisory — 90-Day Launch Plan, Budget, KPIs & AI Governance Spec

> **Important Legal Notice:** This operational launch manual is for internal planning only and does not constitute legal, tax, accounting, or investment advice. Review entity formation, engagement letters, state insurance consultant licensing rules (including NY Ins. Law §§2102, 2107 and Virginia SCC rules), and marketing pieces with licensed counsel prior to launch.

---

## 1. Strategic Operating Model & Key Numbers Dashboard

- **Operating Model:** **Advisory / Quarterback Model** (No individual insurance producer license required when staying strictly within feasibility, financial/risk modeling, and vendor coordination — zero selling, soliciting, negotiating, quoting, binding, or commissions).
- **Positioning Statement:** *"We help profitable private companies decide whether a captive insurance company is the right way to retain risk, and we manage the feasibility, design, and implementation process with their legal, tax, and actuarial advisers."*

### Master Key Numbers Reference

| Metric | Verified 2026–2027 Benchmark | Source / Rule |
|---|---|---|
| **IRC §831(b) Premium Limit — 2026** | **$2.9 million** | Rev. Proc. 2025-32 (ceiling, not target) |
| **IRC §831(b) Premium Limit — 2027** | **$3.0 million** | Rev. Proc. 2026-35 (ceiling, not target) |
| **Minimum Capital — U.S. Pure Captive** | **$250,000** | Vermont, Utah, Tennessee, Delaware |
| **Typical Setup Cost (Excl. Capital)** | **$50,000–$150,000** | Legal, actuarial, domicile, manager, CPA |
| **Typical Annual Operating Cost** | **$25,000–$75,000 / yr** | Manager, audit, actuarial, tax, filings |
| **All-In Year-1 Client Commitment** | **$100,000–$250,000** + **$250K–$1M** capital + **$500K–$3M** premium | Report §4.5 |
| **Advisory Offer Ladder (Flat Fees)** | **$5K–$15K** (Readiness) / **$20K–$50K** (Feasibility) / **$50K–$150K** (Implementation) / **$25K–$75K/yr** (Annual Counsel) / **$10K–$25K** (Exit) | 50% deposit, milestone billing, 0% commissions, 0% tax-savings contingency |
| **Qualification Scorecard Thresholds** | **80–100 Strong** / **60–79 Conditional** / **<60 or Red Flag = Decline** | 10 weighted criteria + 15 red flags |
| **IRS T.D. 10029 Loss Ratios** | **<30% + financing factor** = Listed Transaction (Form 8886/8918) · **<60% or financing factor** = Transaction of Interest | T.D. 10029 (Jan. 14, 2025) |
| **90-Day Launch Budget** | **$25,000–$65,000** | Excludes founder time |
| **Year-1 Operating Budget** | **$100,000–$180,000** | Contractors passed through to clients |
| **Year-1 Revenue Target & Break-Even** | **$500,000–$1,000,000** (5–10 clients) · **Break-even Month 9–12** | 2–3 implementations + 5–10 annual counsel |

---

## 2. The 90-Day Execution Roadmap (Every Deliverable Accounted For)

### Phase I — Days 1–30: Foundation (`$10,000–$25,000`)

| # | Task | Deliverable / Status | Linked Asset |
|---|---|---|---|
| 1.1 | Form LLC (taxed as S-Corp or Partnership) & obtain EIN | Articles, Operating Agreement, EIN | Legal counsel filing |
| 1.2 | Open dedicated operating & client-deposit bank accounts | Business checking + reserve account | Maintain 6-month reserve target |
| 1.3 | Purchase professional liability insurance stack | **E&O ($1M–$5M)** covering consulting/feasibility/PM, **D&O ($1M–$3M)**, **Cyber ($1M–$2M)**, **GL ($1M–$2M)** | Required before first paid engagement |
| 1.4 | Draft attorney-reviewed Client Engagement Letter | 14-clause scope, exclusions, flat fees, Form 8886, AI/GLBA privacy | [02-Client-Engagement-Letter-Template.md](./02-Client-Engagement-Letter-Template.md) |
| 1.5 | Build institutional website & openFunnel Smart Funnel | Luxury dark-mode landing page + 13-step interactive scorecard & intake app | `src/components/LandingPage.tsx` & `SmartFunnelModal.tsx` |
| 1.6 | Finalize Offer Ladder & 100-Point Qualification Scorecard | 5-tier fixed-fee ladder + 100-pt matrix + 15 red flags | Live in app + `captiveFunnelDocument.ts` |
| 1.7 | Build 30–50 Page Feasibility Study Template | Standardized risk matrix, actuarial inputs, 5-yr pro forma, domicile comparison, exit plan | [03-Feasibility-Study-Template-and-Data-Checklist.md](./03-Feasibility-Study-Template-and-Data-Checklist.md) |
| 1.8 | Identify **20 CPA & Tax Attorney Target Leads** | 12 middle-market CPA firms + 8 captive/tax law practices with niche pitch angles | [04-CPA-Attorney-20-Target-Leads-and-Outreach-Letters.md](./04-CPA-Attorney-20-Target-Leads-and-Outreach-Letters.md) |
| 1.9 | Create State Licensing Verification File | Statute/DOI tracker starting with NY (§2102/2107), VA (SCC), LA, OR, CA, FL, TX, PA | Built into Funnel Step 13 state alerts |

### Phase II — Days 31–60: Network & Content (`$5,000–$15,000`)

| # | Task | Deliverable / Status | Linked Asset |
|---|---|---|---|
| 2.1 | Meet **10 CPA / Tax Attorney targets** | 10 discovery & referral alignment meetings using compliance-first deck | Letter A & B in `04-CPA-Attorney...md` |
| 2.2 | Host **1 Compliance-First Educational Webinar** | 60-min CPE-style session: *Evaluating §831(b) Captives Post-T.D. 10029* | [05-Approved-Manager-Partner-MOU-and-Content-Kit.md](./05-Approved-Manager-Partner-MOU-and-Content-Kit.md) |
| 2.3 | Publish **2 Compliance-Reviewed Thought Leadership Articles** | Article 1 (Social Media Myths vs. T.D. 10029 Law) & Article 2 (Why Risk Distribution Decides Everything) | Included in `05-...md` |
| 2.4 | Create **2 Illustrative Case Studies** | Case Study 1 ($20M Mfg Risk Retention Economics) & Case Study 2 (Why We Said No to a $12M Single-Entity Owner) | Included in `05-...md` |
| 2.5 | Build **Client Data Request Checklist** | 26-item request across Corporate, Financial, Insurance, Risk, Tax/Legal | Included in `03-...md` |
| 2.6 | Build **12-Month Compliance Calendar** | Jan–Dec tracking Form 1120-PC, 8886, 8918, 5471, 720, state premium tax & board meetings | Included in `03-...md` |
| 2.7 | Sign **1 Approved Captive Manager Partner Agreement** (+ Commercial Broker Handoff MOU) | Non-exclusive independence MOU (zero commission sharing, clean lane separation) | Included in `05-...md` |

### Phase III — Days 61–90: First Clients (`$10,000–$25,000`)

| # | Task | Deliverable / Status | Linked Asset |
|---|---|---|---|
| 3.1 | Sell **3 Paid Captive Readiness Sprints** (`$5K–$15K` each) | 3 signed engagement letters + 50% deposits + 3 Joint CPA Assessment Meetings | Proposal Letter C in `04-...md` |
| 3.2 | Deliver **1 Full Feasibility Study** (`$20K–$50K`) | 30–50 page feasibility report, actuarial coordination, 5-year pro forma & board Go/No-Go | Proposal Letter D + `03-...md` |
| 3.3 | Submit **1 Implementation Partnership Proposal** (`$50K–$150K`) | 12-step project plan, RACI matrix, vendor bench & licensed commercial insurance provider handoff | Proposal Letter D in `04-...md` |
| 3.4 | Join **1 Captive Trade Association** | Target shortlist: **VCIA** (Vermont Captive Insurance Assoc.), **CICA** (Captive Insurance Companies Assoc.), **TCIA** (Tennessee), or **UCIA** (Utah) + 1 niche industry association (AGC / MGMA) | Section 4 below |
| 3.5 | Hire **1 Part-Time Project Manager** | 20 hrs/wk operations & client-file coordinator (`$40K–$60K` annualized Year-1 budget) | Role description in Section 5 below |
| 3.6 | Deploy **AI Intake & Scoring Model** | openFunnel JSON state machine + 100-pt scorecard + GLBA human-in-the-loop QA protocol | Section 6 below + `src/funnel/` |

---

## 3. Financial Model, Year-1 Budget & KPIs

### Year-1 Operating Budget (`$100,000–$180,000`)
- Entity, legal, and accounting: **$10,000–$20,000**
- E&O, D&O, and cyber insurance: **$10,000–$20,000**
- Website, brand, and marketing: **$15,000–$30,000**
- Content, webinars, and events: **$10,000–$20,000**
- Software and AI tools (openFunnel hosting, encrypted VDR, CRM): **$5,000–$10,000**
- Travel and client / CPA development: **$10,000–$20,000**
- Part-time project manager: **$40,000–$60,000**
- Licensed contractors (captive attorney, CPA, actuary, approved manager): **Passed through directly to clients**

### Three-Year Revenue Scenarios (Report §6.4)

| Metric | Conservative | Base | Aggressive |
|---|---:|---:|---:|
| Readiness Assessments / Year | 15 | 30 | 50 |
| Conversion to Feasibility | 50% | 60% | 70% |
| Feasibility Studies / Year | 7–8 | 18 | 35 |
| Conversion to Implementation | 40% | 50% | 60% |
| Implementations / Year | 3 | 9 | 21 |
| Avg. Implementation Fee | $60,000 | $75,000 | $90,000 |
| Implementation Revenue | $180,000 | $675,000 | $1,890,000 |
| Feasibility Revenue | $150,000 | $540,000 | $1,050,000 |
| Readiness Revenue | $75,000 | $225,000 | $375,000 |
| Annual Counsel Clients (Cumulative) | 5 | 20 | 50 |
| Annual Counsel Revenue ($30K–$50K avg) | $150,000 | $800,000 | $2,500,000 |
| **Total Revenue** | **$555,000** | **$2,240,000** | **$5,815,000** |
| Direct Delivery Costs (40–50%) | $250,000 | $1,000,000 | $2,600,000 |
| Overhead (15–20%) | $100,000 | $400,000 | $1,000,000 |
| **Net Margin** | **20%** | **25%** | **28%** |

### Operating KPIs (Report §6.11)
- Qualified leads/month: **10–20** | Readiness assessments/month: **2–4**
- Readiness → Feasibility conversion: **50–70%** | Feasibility → Implementation conversion: **40–60%**
- Average implementation fee: **$75,000+** | Implementation cycle time: **4–6 months**
- Annual counsel retention: **90%+** | Client loss ratio target band: **30–60%** (tax defensibility)
- IRS audit rate: **0–5%** | Revenue per client LTV: **$150,000+** | CAC payback: **<6 months**

---

## 4. Trade Association Membership Shortlist (Days 61–90)
1. **VCIA (Vermont Captive Insurance Association)** — Premier U.S. captive conference & service-provider directory (~600 Vermont captives).
2. **CICA (Captive Insurance Companies Association)** — Domicile-neutral national captive community; strong actuary, attorney, and manager networking.
3. **TCIA (Tennessee Captive Insurance Association)** / **UCIA (Utah Captive Insurance Association)** — High-growth middle-market onshore domiciles.
4. **Niche Vertical Association (Select 1):** AGC (Associated General Contractors) for Construction, MGMA for Healthcare Groups, or NAIOP/NMHC for Real Estate Portfolios.

---

## 5. Part-Time Project Manager Role Specification (Days 61–90)
- **Compensation:** `$40,000–$60,000/yr` (20–25 hrs/week, W-2 or 1099 under strict NDA & licensing boundary training).
- **Responsibilities:** Manage client Virtual Data Rooms (VDR), chase 26-item Appendix B data checklists, run weekly vendor status calls across Attorney/CPA/Actuary/Approved Manager, maintain 12-month compliance calendars, verify 22-document client audit-defense files (10-year retention), and QA marketing pieces against prohibited-claims list.
- **Strict Boundary Rule:** Never discusses specific insurance policy terms, quotes premiums, or offers legal/tax conclusions.

---

## 6. AI Intake Model & Data Privacy Guardrails (Report §6.7.1 & §7.8)
**Core Operating Rule:** **AI drafts, humans decide, licensed professionals sign.**
- **Approved AI Use Cases:**
  1. Structured `openFunnel` client intake & 100-point scorecard computation (`src/funnel/openFunnelEngine.ts`).
  2. Document drafting automation (engagement letters, Appendix B data requests, board minute templates).
  3. Preliminary 5-year pro forma & domicile premium-tax sensitivity modeling.
  4. Automated compliance calendar reminders (Form 1120-PC, Form 8886, premium tax, annual report).
  5. Client-file completeness QA (flagging missing loss runs, unsigned minutes, or loss ratio drops below 60%/30%).
- **Prohibited AI Use Cases:** Generating legal/tax opinions, generating actuarial opinions, generating unreviewed marketing claims, putting client tax/financial data into public AI training models, or automating final Go/No-Go decisions without principal review.
- **Security Controls:** Encryption at rest & in transit, MFA across all workspaces, GLBA / FTC Safeguards Rule compliance, zero-retention enterprise AI DPAs, and written AI disclosure inside the Client Engagement Letter.
