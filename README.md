# Relay // Operations & Payment Engine

An operations & payment reconciliation layer built around actual cash flow-not another bloated dashboard. This is a standalone, client-facing concept demo by **Tamesh Bhave & Pratham Telang** (Software & Automation Architects).

Every screen demonstrates how an order, a stock movement, an invoice and a payment stay locked to **one source of truth**, surfacing only the exceptions that need human action.

## Stack

- React 18 + Vite + TypeScript
- Tailwind CSS (Swiss-obsidian design tokens)
- Framer Motion (mechanical transitions only)
- lucide-react (strict `1.25px` stroke width)
- Zero backend: interactive ledger state runs entirely in the browser

## Run

```bash
npm install
npm run dev        # local dev server
npm run build      # typecheck + production build
npm run preview    # preview the production build
npm run assets     # regenerate favicon.png / og.png from source vectors
```

## Sections

| # | Section | What it proves |
|---|---------|----------------|
| - | Hero | Hard numbers: recovered dues, < 90 sec sync, 99.4% ledger accuracy |
| 01 | Context | The cost of four disconnected truths |
| 02 | Approach | Interactive Order → Stock → Invoice → Dispatch pipeline |
| 03 | Integration Map | Circuit node map with exact webhook/API payload logs |
| 04 | Artifact | Live workbench: inspect orders, approve invoice exceptions |
| 05 | Exceptions | Priority triage queue shared with the workbench |
| 06 | ROI Simulator | Profit recovery / admin hours / conversion lift model |
| 07 | Builders | Engagement tiers + direct WhatsApp/email + 15-second brief |

## Architecture

```
src/
├─ App.tsx                  # section composition + LedgerProvider
├─ styles/index.css         # Tailwind theme, hairline grids, range inputs
├─ types/ledger.ts          # Order, Stage, IntegrationNode, RoiInputs, LeadBrief
├─ data/                    # orders, pipeline stages, integration nodes
├─ state/
│  ├─ LedgerProvider.tsx    # context over the reducer
│  └─ ledgerReducer.ts      # pure state transitions (select, approve, send link, settle)
├─ lib/                     # INR formatting, ROI math, WhatsApp brief builder
├─ hooks/                   # useAnimatedNumber, useMediaQuery
└─ components/
   ├─ primitives/           # SectionShell, Micro, StatusPill, Button, Reveal, Icon
   ├─ layout/               # TopNav, Footer
   └─ sections/             # Hero, Context, Pipeline, IntegrationMap, Artifact,
                            # Exceptions, RoiSimulator, Builders
```

The workbench (04) and the exception queue (05) read from the same reducer, so approving `#1044` in one place clears it in the other - the demo's core proof.

## Design tokens

| Token | Value | Usage |
|-------|-------|-------|
| `obsidian` | `#050505` | Canvas |
| `hairline` | `#1A1A1A` | Borders, grid, dividers |
| `ink` | `#FFFFFF` | Headlines, active states |
| `muted` | `#888888` | Secondary copy |
| `surface` | `#0A0A0A` | Inset panels |

Typography: Archivo (variable grotesque) for display/body, JetBrains Mono for micro-metadata (uppercase, wide tracking).

## Deployment

Vercel: `vercel.json` rewrites all routes to `index.html` for SPA hosting.

## Contact

- WhatsApp: [+91 70205 36632](https://wa.me/917020536632)
- Email: [tameshbhave1@gmail.com](mailto:tameshbhave1@gmail.com)
