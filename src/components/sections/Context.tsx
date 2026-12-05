import { Section } from '../primitives/Section'
import { Micro } from '../primitives/Micro'

const disconnected = ['Chat thread', 'Stock sheet', 'Billing tool', 'Payment memory']

export function Context() {
  return (
    <Section id="context" index="01" label="Context">
      <div className="max-w-4xl">
        <p className="text-2xl leading-snug tracking-tight text-ink md:text-3xl">
          Most teams do not lose money in one dramatic place. They lose it in the handoff.
        </p>

        <div className="mt-8 grid gap-6 text-sm leading-relaxed text-graphite/80 md:grid-cols-2 md:text-base">
          <p>
            An order lives in a chat thread. Stock lives in a spreadsheet. The invoice lives in a
            billing tool, and the payment follow-up lives in someone&apos;s memory. Each tool is
            correct on its own; together they disagree.
          </p>
          <p>
            Adding another dashboard does not fix that. It adds a fourth screen that is also
            slightly behind. Relay starts from the transaction itself: one order object, one stock
            movement, one invoice, one settlement, updated together.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-px border border-rule bg-rule md:grid-cols-4">
          {disconnected.map((tool, index) => (
            <div key={tool} className="bg-paper p-4">
              <Micro className="text-graphite/50">
                DISCONNECTED {String(index + 1).padStart(2, '0')}
              </Micro>
              <div className="mt-2 text-sm text-graphite">{tool}</div>
              <div className="mt-3 font-mono text-[0.52rem] uppercase tracking-micro text-graphite/40">
                Separate truth
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-3">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          <Micro className="text-accent">THE GAP IS THE COST.</Micro>
        </div>
      </div>
    </Section>
  )
}
