import { Section } from '../primitives/Section'

const drift = [
  { source: 'Inquiry inbox', symptom: 'First reply waits hours; quote and payment link go out late', cost: 'Lost conversion' },
  { source: 'Chat + sheet', symptom: 'Order, stock and invoice updated in three places', cost: 'Mismatched orders' },
  { source: 'Follow-up', symptom: 'Overdue dues chased from memory, not the ledger', cost: 'Delayed cash' },
]

export function Context() {
  return (
    <Section id="context">
      <div className="max-w-4xl">
        <p className="text-2xl leading-snug tracking-tight text-foreground md:text-3xl">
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
          <div className="hidden grid-cols-[140px_minmax(0,1fr)_140px] gap-4 border-b border-border px-4 py-2.5 text-sm text-foreground/60 md:grid">
            <span>Source</span>
            <span>What drifts</span>
            <span className="text-right">Cost</span>
          </div>
          {drift.map((row) => (
            <div
              key={row.source}
              className="grid gap-1.5 border-b border-border px-4 py-3.5 transition-colors duration-150 last:border-b-0 hover:bg-muted/50 md:grid-cols-[140px_minmax(0,1fr)_140px] md:items-center md:gap-4"
            >
              <span className="text-sm text-foreground">{row.source}</span>
              <span className="text-sm leading-relaxed text-foreground/70">{row.symptom}</span>
              <span className="text-sm text-foreground md:text-right">{row.cost}</span>
            </div>
          ))}
        </div>

        <p className="mt-6 text-sm font-medium text-foreground">The gap is the cost.</p>
      </div>
    </Section>
  )
}
