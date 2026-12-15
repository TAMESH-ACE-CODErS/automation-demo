# Relay — Order, Inquiry & Payment Reconciliation

One ledger from order to payment. Inquiry, order, stock, invoice and settlement stay aligned in one place, flagging only the exceptions that need a decision.

A light-mode, multi-page concept demo for **Relay · Systems & Workflow Engineering**, built in the visual craft tradition of Linear and Vercel.

## Stack

- React 18 + Vite + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`) with OKLCH semantic tokens
- shadcn/ui primitives (hand-authored): Button, Badge, Tabs, Card, Table, Slider, Separator
- Radix UI (Tabs, Slider, Slot)
- Framer Motion, restrained micro-transitions only
- Geist + Geist Mono via Fontsource
- lucide-react at `1.5px` stroke width
- No backend: the interactive ledger runs entirely in the browser

## Run

```bash
npm install
npm run dev        # local dev server
npm run build      # typecheck + production build
npm run preview    # preview the production build
npm run assets     # regenerate favicon, OG image and page visuals
```

## Pages

| Route | Page | What it shows |
|-------|------|---------------|
| `/` | Home | Hero, three KPIs, the handoff problem, module links |
| `/workflow` | Workflow | Interactive Order → Stock → Invoice → Settlement stages with automated vs. review detail |
| `/automations` | Automations | Four toggleable rules with animated run bars and live queue/hours totals |
| `/ledger` | Ledger | Full ledger CRUD (create, edit, delete), exception inspector, live totals, dynamic cash-leak map |
| `/calculator` | Calculator | Reactive leak chart plus monthly cash surfaced, conversion lift and hours reclaimed |
| `/contact` | Contact | Two hairline engagement rows, direct contact actions, WhatsApp brief previewer |

Navigation is a small history-API router in `src/lib/router.tsx`; `vercel.json` rewrites every route to `index.html`.

## Architecture

```
src/
├─ App.tsx                      # route table + LedgerProvider
├─ main.tsx                     # fonts + MotionConfig (reducedMotion="user")
├─ styles/index.css             # semantic tokens, base layer
├─ lib/router.tsx               # tiny history-API router (Link, usePathname)
├─ pages/                       # HomePage, WorkflowPage, LedgerPage,
│                               # CalculatorPage, ContactPage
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
| `--background` | `oklch(0.99 0 0)` | Canvas |
| `--muted` / `--border` | `oklch(0.97 0 0)` / `oklch(0.92 0 0)` | Subtle surfaces, 1px rules |
| `--input` | `oklch(0.94 0 0)` | Control borders |
| `--foreground` | `oklch(0 0 0)` | Primary text |
| `--primary` | `oklch(0 0 0)` | Primary actions |
| `--accent` | `oklch(0.94 0 0)` | Hover surfaces, active pills |
| `--chart-1` | `oklch(0.81 0.17 75.35)` | Profit / recovered-cash highlights |
| `--success` / `--warning` | `oklch(0.52 0.09 155)` / `oklch(0.62 0.13 80)` | Settled / in-progress status |

Typography uses exactly two families: Geist for headings and content, Geist Mono for figures, with `tabular-nums` for currency and percentages.

## Privacy

The demo uses neutral placeholders only (`hello@relay-ops-demo.example`, `+91 80000 00000`, `https://wa.me/918000000000`). No personal names, real contact details or locations appear in copy, metadata or assets.

## Deployment

Vercel: `vercel.json` pins `npm install --include=dev`, `npx vite build`, `dist` as the output
directory, and rewrites all routes to `index.html` for SPA hosting. Optional Sheets intake
variables are documented in `.env.example`.
