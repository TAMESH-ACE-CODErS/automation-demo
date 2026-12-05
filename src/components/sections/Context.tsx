import { SectionShell } from '../primitives/SectionShell'
import { Micro } from '../primitives/Micro'
import { cn } from '../../lib/cn'

const disconnected = ['SHOP', 'STOCK', 'LEDGER', 'WHATSAPP']

export function Context() {
  return (
    <SectionShell id="context" index="01" label="Context">
      <div className="max-w-4xl">
        <p className="text-2xl leading-[1.15] tracking-tight md:text-4xl">
          A growing business does not need another dashboard. It needs one place where an order, a
          stock movement, and a payment agree.
        </p>
        <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          Most of the day—and real profit—is lost in the gaps between three disconnected tools,
          WhatsApp chats, and registers, each holding a slightly different version of the truth.
        </p>

        <div className="mt-12">
          <div className="mb-3 flex items-center justify-between">
            <Micro className="text-muted">CURRENT STATE / 04 SEPARATE TRUTHS</Micro>
            <Micro className="hidden text-muted sm:block">BEFORE RELAY</Micro>
          </div>
          <div className="grid grid-cols-2 border border-hairline md:grid-cols-4">
            {disconnected.map((tool, index) => (
              <div
                key={tool}
                className={cn(
                  'border-hairline p-4',
                  index > 0 && 'border-l',
                  index === 2 && 'border-t md:border-t-0',
                  index === 3 && 'border-t md:border-t-0',
                )}
              >
                <Micro className="text-ink">{tool}</Micro>
                <div className="mt-3 font-mono text-[0.56rem] uppercase tracking-micro text-dim line-through">
                  Separate truth
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <span className="h-px w-10 bg-hairline" />
          <Micro className="text-ink">THE GAP IS THE COST.</Micro>
        </div>
      </div>
    </SectionShell>
  )
}
