import { useState, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { engagementTiers } from '@/data/relayData'
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  DIRECT_EMAIL_URL,
  DIRECT_WHATSAPP_URL,
  buildBrief,
  whatsappBriefUrl,
} from '@/lib/contact'
import type { LeadBrief } from '@/types/relay'
import { Section } from '../primitives/Section'

const businessTypes = [
  'Retail / D2C',
  'Manufacturing',
  'Distribution / Wholesale',
  'Services / Agency',
  'Hospitality',
  'Other',
]

const fieldClass =
  'w-full rounded-sm border border-input bg-background px-3 py-2.5 text-sm text-foreground transition-colors duration-150 placeholder:text-foreground/30 hover:border-primary focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30'

const initialBrief: LeadBrief = {
  name: '',
  businessType: businessTypes[0],
  bottleneck: '',
}

export function Engage() {
  const [brief, setBrief] = useState<LeadBrief>(initialBrief)
  const canSubmit = brief.name.trim().length > 0 && brief.bottleneck.trim().length > 0

  function update<K extends keyof LeadBrief>(key: K, value: LeadBrief[K]) {
    setBrief((previous) => ({ ...previous, [key]: value }))
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!canSubmit) {
      document
        .getElementById(brief.name.trim() ? 'brief-bottleneck' : 'brief-name')
        ?.focus()
      return
    }
    window.open(whatsappBriefUrl(brief), '_blank', 'noopener,noreferrer')
  }

  return (
    <Section id="scope">
      <div className="max-w-3xl">
        <h2 className="text-3xl tracking-tight text-foreground md:text-4xl">Work together.</h2>
        <p className="mt-4 text-sm leading-relaxed text-foreground/70 md:text-base">
          Two ways in, both scoped plainly. You talk to the engineers who design, build and deploy
          the system.
        </p>
      </div>

      <div className="mt-9 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="border-t border-border">
            {engagementTiers.map((tier) => (
              <div
                key={tier.index}
                className="grid gap-4 border-b border-border py-6 transition-colors duration-150 hover:bg-muted/40 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:gap-8"
              >
                <div>
                  <h3 className="text-lg leading-tight tracking-tight text-foreground">{tier.name}</h3>
                  <div className="mt-1 font-mono text-sm text-foreground tabular-nums">
                    {tier.price}
                  </div>
                  <p className="mt-1 text-xs text-foreground/70">{tier.turnaround}</p>
                  <p className="mt-3 max-w-sm text-xs leading-relaxed text-foreground/70">
                    {tier.summary}
                  </p>
                </div>
                <div className="md:pt-1">
                  <p className="max-w-sm text-xs leading-relaxed text-foreground/70">
                    {tier.items.join(', ')}.
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-5">
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="accent">
                <a href={DIRECT_WHATSAPP_URL} target="_blank" rel="noreferrer noopener">
                  Chat on WhatsApp <ArrowUpRight strokeWidth={1.5} aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={DIRECT_EMAIL_URL}>
                  Email <ArrowUpRight strokeWidth={1.5} aria-hidden="true" />
                </a>
              </Button>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-xs text-foreground/70">
              <span>{CONTACT_PHONE}</span>
              <span>{CONTACT_EMAIL}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="border-t border-border pt-5">
            <form onSubmit={submit}>
              <label htmlFor="brief-name" className="text-sm text-foreground/70">
                Name
              </label>
              <input
                id="brief-name"
                value={brief.name}
                onChange={(event) => update('name', event.target.value)}
                placeholder="Your name"
                autoComplete="off"
                className={fieldClass + ' mt-2'}
              />

              <label
                htmlFor="brief-type"
                className="mt-4 block text-sm text-foreground/70"
              >
                Business type
              </label>
              <select
                id="brief-type"
                value={brief.businessType}
                onChange={(event) => update('businessType', event.target.value)}
                className={fieldClass + ' mt-2'}
              >
                {businessTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>

              <label
                htmlFor="brief-bottleneck"
                className="mt-4 block text-sm text-foreground/70"
              >
                Primary bottleneck
              </label>
              <textarea
                id="brief-bottleneck"
                value={brief.bottleneck}
                onChange={(event) => update('bottleneck', event.target.value)}
                placeholder="e.g. payments chased manually on WhatsApp, stock counted in a register"
                rows={3}
                className={fieldClass + ' mt-2 resize-none'}
              />

              <div className="mt-5 border-l-2 border-primary bg-muted/20 px-3 py-2.5">
                <p className="font-mono text-xs leading-relaxed text-foreground">
                  {buildBrief(brief)}
                </p>
              </div>

              <Button type="submit" className="mt-5 w-full">
                Generate WhatsApp brief <span aria-hidden="true">→</span>
              </Button>
              <p className="mt-3 text-center text-xs text-foreground/40">
                No login. Your brief opens directly in WhatsApp.
              </p>
            </form>
          </div>
        </div>
      </div>
    </Section>
  )
}
