# Relay — Operations & Payment Ledger

One ledger from order to payment. Orders, stock movements, and invoices stay aligned in one place, flagging only the exceptions that need a decision.

A light-mode, client-facing concept demo for **Relay · Systems & Workflow Engineering**.

## Stack

- React 18 + Vite + TypeScript
- Tailwind CSS with a strict light palette
- Framer Motion, restrained micro-transitions only
- lucide-react at `1.5px` stroke width
- No backend: the interactive ledger runs entirely in the browser

## Run

```bash
npm install
npm run dev        # local dev server
npm run build      # typecheck + production build
npm run preview    # preview the production build
npm run assets     # regenerate favicon.png / og.png from source vectors
```

## Sections

| # | Section | What it shows |
|---|---------|---------------|
| - | Hero | Headline, CTA pair, and three hard metrics |
| 01 | Context | Why disconnected tools leak margin |
| 02 | Workflow | Interactive Order → Stock → Invoice → Settlement stages |
| 03 | Integrations | Node schematic with sync status, retry policy, event log |
| 04 | Live Workbench | Filterable ledger, exception inspector, live summaries, activity log |
| 05 | Impact Calculator | Cash unlocked, conversion lift, manual hours reclaimed |
| 06 | Work Together | Two engagement tiers, direct contact, WhatsApp brief form |

## Architecture

```
src/
├─ App.tsx                     # section composition + LedgerProvider
├─ styles/index.css            # light design tokens, hairline grids, range inputs
├─ types/relay.ts              # ledger, workflow, integration and lead types
├─ data/relayData.ts           # orders, exceptions, integration specs, ROI defaults, tiers
├─ state/
│  ├─ LedgerProvider.tsx       # context over the reducer
│  └─ ledgerReducer.ts         # filter, select, approve & settle, reminder, payment
├─ lib/                        # INR formatting, ROI math, ledger helpers, contact links
├─ hooks/useAnimatedNumber.ts
└─ components/
   ├─ primitives/              # Section, Micro, StatusPill, Button, Icon, Reveal, BrandMark
   ├─ layout/                  # TopBar, Footer
   └─ sections/                # Hero, Context, Workflow, Integrations, Workbench,
                               # ImpactCalculator, Engage
```

`src/data/relayData.ts` is the single source of demo content. The workbench reads and mutates one reducer, so filtering, the inspector, the live summary totals and the activity log always agree.

## Design tokens

| Token | Value | Usage |
|-------|-------|-------|
| `paper` | `#FFFFFF` | Canvas, panels |
| `rule` | `#EDEEF3` | 1px borders, grids, dividers |
| `graphite` | `#44494D` | Primary text and borders |
| `ink` | `#191B1D` | Headline hierarchy |
| `accent` | `#475BA1` | Active states, actions, status indicators |

Typography: Archivo (variable grotesque) for UI text, JetBrains Mono with `tabular-nums` for currency, percentages, IDs and latency figures.

## Deployment

Vercel: `vercel.json` rewrites all routes to `index.html` for SPA hosting.
