import { Micro } from '../primitives/Micro'
import { Section } from '../primitives/Section'

const drift = [
  { source: 'Chat thread', symptom: 'Order agreed verbally, status buried in scrollback', cost: 'Manual re-entry' },
  { source: 'Stock sheet', symptom: 'Quantities updated after the fact', cost: 'Oversell or dead hold' },
  { source: 'Billing tool', symptom: 'Invoice waits on a copy-paste', cost: 'Delayed cash' },
]

export function Context() {
  return (
    <Section id="context" index="01" label="Why Systems Break">
      <div className="max-w-4xl">
        <p className="text-2xl leading-snug tracking-tight text-ink md:text-3xl">
          Most teams do not lose money in one dramatic place. They lose it in the handoff.
        </p>

        <div className="mt-8 grid gap-6 text-sm leading-relaxed text-foreground/80 md:grid-cols-2 md:text-base">
          <p>
            An order lives in a chat thread. Stock lives in a spreadsheet. The invoice lives in a
            billing tool, and the follow-up lives in someone&apos;s memory. Each tool is correct on
            its own; together they disagree.
          </p>
          <p>
            Another dashboard does not fix that. It adds a fourth screen that is also slightly
            behind. Exception-driven workflows start from the transaction itself: one order
            object, one stock movement, one invoice, one settlement, updated together.
          </p>
        </div>

        <div className="mt-9 border-y border-border">
          <div className="hidden grid-cols-[140px_minmax(0,1fr)_140px] gap-4 border-b border-border px-4 py-2.5 font-mono text-[0.52rem] uppercase tracking-micro text-foreground/40 md:grid">
            <span>Source</span>
            <span>What drifts</span>
            <span className="text-right">Cost</span>
          </div>
          {drift.map((row) => (
            <div
              key={row.source}
              className="grid gap-1.5 border-b border-border px-4 py-3.5 last:border-b-0 md:grid-cols-[140px_minmax(0,1fr)_140px] md:items-center md:gap-4"
            >
              <Micro className="text-foreground">{row.source}</Micro>
              <span className="text-xs leading-relaxed text-foreground/70">{row.symptom}</span>
              <Micro className="text-primary md:text-right">{row.cost}</Micro>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-3">
          <span className="h-px w-8 bg-primary" aria-hidden="true" />
          <Micro className="text-primary">THE GAP IS THE COST.</Micro>
        </div>
      </div>
    </Section>
  )
}
