# Northbank Captive Advisory — Luxury Landing Page, openFunnel Smart Qualification App & 90-Day Launch Kit

A compliance-first IRC §831(b) & §831(a) captive insurance advisory platform built for high-net-worth private business owners and their CPAs, styled on the dark obsidian-and-champagne-gold editorial aesthetic of Northbank Capital and powered by an **openFunnel**-architected declarative JSON smart funnel engine.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
```

## Architecture

- **`src/funnel/openFunnelEngine.ts`**: Zero-dependency state machine modeled on [`luispdoesai/openFunnel`](https://github.com/luispdoesai/openFunnel) supporting declarative JSON funnel documents, dynamic `{{variable}}` answer piping, conditional branching, real-time 100-point weighted scorecard evaluation, 15-point IRS/T.D. 10029 red-flag screening, state consultant-licensing alerts (NY, VA, LA, OR, CA, FL), UTM/referrer attribution, step telemetry, and `openfunnel.lead.v1` JSON webhook export.
- **`src/funnel/captiveFunnelDocument.ts`**: Declarative 13-step intake & qualification funnel covering business purpose, all 10 scorecard weights, all 15 IRS/T.D. 10029 red flags, transparent preliminary advisory fee qualification (`$5K–$15K` Readiness Sprint → `$20K–$50K` Feasibility → `$50K–$150K` Implementation → `$25K–$75K/yr` Annual Counsel), mandatory Joint CPA Assessment Meeting capture, and licensed commercial insurance provider handoff.
- **`src/components/LandingPage.tsx`**: Full-bleed golden-hour skyline hero, key benchmarks marquee ticker, 2×2 key numbers grid, interactive 5-phase offer ladder, 8-sector SVG mark grid, legal/domicile/cost-stack tabs, 4 orbital monogram bench cards, licensing boundary ledger, and bottom launchpad — where **every CTA button routes exclusively into the Smart Qualification Funnel**.
- **`launch-kit/`**: Complete 90-Day Launch Plan covering every deliverable, budget, 14-clause Engagement Letter template, 30–50 page Feasibility Study outline + 26-item Data Request Checklist + 12-Month Compliance Calendar, 20 vetted CPA & Captive Tax Attorney target leads, 4 ready-to-send outreach/proposal/CPA letters, Approved Manager MOU, CPE Webinar blueprint, 2 compliance-reviewed articles, and 2 illustrative case studies.
