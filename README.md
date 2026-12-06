# Relay — Operations & Payments

One ledger from order to payment. Orders, stock movements, and invoices stay aligned in one place, flagging only the exceptions that need a decision.

A light-mode, client-facing concept demo for **Relay · Systems & Workflow Engineering**, built in the visual craft tradition of Linear and Vercel.

## Stack

- React 18 + Vite + TypeScript
- Tailwind CSS v3 with semantic design tokens
- shadcn/ui primitives (hand-authored): Button, Badge, Tabs, Card, Table, Slider, Separator
- Radix UI (Tabs, Slider, Slot)
- Framer Motion, restrained micro-transitions only
- lucide-react at `1.5px` stroke width
- No backend: the interactive ledger runs entirely in the browser

## Run

```bash
npm install
npm run dev        # local dev server
npm run build      # typecheck + production build
npm run preview    # preview the production build
npm run assets     # regenerate favicon, OG image and diagram PNGs
```

## Sections

| # | Section | What it shows |
|---|---------|---------------|
| - | Hero | Headline, CTA pair, operations board preview, three KPIs |
| 01 | Why Systems Break | Chat / spreadsheet / billing drift, and why exception-driven workflows beat passive dashboards |
| 02 | Flow | Interactive Order → Stock → Invoice → Settlement stages with automated vs. review detail |
| 03 | Live Ledger | Filterable ledger, exception inspector, live totals, activity log |
| 04 | Impact | Monthly cash surfaced, conversion lift, manual hours reclaimed |
| 05 | Engagement | Two hairline engagement rows, direct contact actions, WhatsApp brief previewer |

## Architecture

```
src/
├─ App.tsx                      # section composition + LedgerProvider
├─ main.tsx                     # MotionConfig (reducedMotion="user")
├─ styles/index.css             # semantic tokens, base layer
├─ types/relay.ts               # ledger, workflow, ROI and lead types
├─ data/relayData.ts            # orders, stages, ROI defaults, engagement tiers
├─ state/
│  ├─ LedgerProvider.tsx        # context over the reducer
│  └─ ledgerReducer.ts          # filter, select, approve & settle, reminder, payment
├─ lib/
│  ├─ utils.ts                  # cn (clsx + tailwind-merge)
│  ├─ motion.ts                 # easing and duration tokens
│  ├─ format.ts                 # INR and number formatting
│  ├─ ledger.ts                 # filter counts and summary totals
│  ├─ roi.ts                    # ROI model
│  └─ contact.ts                # neutral demo contact placeholders
├─ hooks/useAnimatedNumber.ts
└─ components/
   ├─ ui/                       # shadcn primitives
   ├─ primitives/               # Section, Micro, Reveal, BrandMark
   ├─ layout/                   # TopBar, Footer
   └─ sections/                 # Hero, Context, Workflow, Workbench,
                                # ImpactCalculator, Engage
```

`src/data/relayData.ts` is the single source of demo content. The workbench reads and mutates one reducer, so filters, inspector, summary totals and activity log always agree.

## Motion

`MotionConfig reducedMotion="user"` is set at the root. Only three patterns are used: 150ms control transitions, a shared `layoutId` indicator for tabs and ledger filters, and a 200ms `y: 6 → 0` entrance stagger. Number readouts animate with `tabular-nums`.

## Design tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--background` | `#FFFFFF` | Canvas, panels |
| `--muted` / `--border` | `#EDEEF3` | Subtle surfaces, 1px rules |
| `--input` | `#DCE0EB` | Crisper control borders |
| `--foreground` | `#44494D` | Primary text |
| `--primary` | `#44494D` | Primary actions, graphite buttons |
| `--primary-hover` / `--primary-border` | `#2F3337` / `#363A3E` | Button hover and edge |
| `--accent` | `#475BA1` | Active states, indicators, focus |

Typography: Archivo (variable grotesque) for UI text, JetBrains Mono with `tabular-nums` for currency, percentages, IDs and latency figures.

## Privacy

The demo uses neutral placeholders only (`hello@relay-ops-demo.example`, `+91 80000 00000`, `https://wa.me/918000000000`). No personal names, real contact details or locations appear in copy, metadata or assets.

## Deployment

Vercel: `vercel.json` pins `npm install --include=dev`, `npx vite build`, `dist` as the output
directory, and rewrites all routes to `index.html` for SPA hosting. Optional Sheets intake
variables are documented in `.env.example`.
