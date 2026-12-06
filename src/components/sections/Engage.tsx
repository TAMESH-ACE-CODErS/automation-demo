import { useState, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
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
import { Micro } from '../primitives/Micro'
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
  'w-full rounded-sm border border-input bg-background px-3 py-2.5 text-sm text-foreground transition-colors duration-150 placeholder:text-foreground/30 hover:border-accent focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30'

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
    if (!canSubmit) return
    window.open(whatsappBriefUrl(brief), '_blank', 'noopener,noreferrer')
  }

  return (
    <Section id="scope" index="05" label="Engagement">
      <div className="max-w-3xl">
        <h2 className="text-3xl tracking-tight text-ink md:text-4xl">Work together.</h2>
        <p className="mt-4 text-sm leading-relaxed text-foreground/80 md:text-base">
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
                className="grid gap-4 border-b border-border py-6 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:gap-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Micro className="text-foreground/50">PHASE {tier.index}</Micro>
                    <Micro className="text-foreground/40">{tier.turnaround}</Micro>
                  </div>
                  <h3 className="mt-3 text-lg leading-tight tracking-tight text-ink">
                    {tier.name}
                  </h3>
                  <div className="mt-1 font-mono text-sm text-foreground tabular-nums">
                    {tier.price}
                  </div>
                  <p className="mt-3 max-w-sm text-xs leading-relaxed text-foreground/60">
                    {tier.summary}
                  </p>
                </div>
                <ul className="space-y-2 md:pt-7">
                  {tier.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-xs leading-relaxed text-foreground/80"
                    >
                      <span className="text-accent" aria-hidden="true">
                        +
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <Card className="rounded-md">
            <CardHeader className="p-5 pb-0">
              <Micro className="text-foreground/50">DIRECT</Micro>
            </CardHeader>
            <CardContent className="p-5">
              <div className="flex flex-wrap gap-3">
                <Button asChild>
                  <a href={DIRECT_WHATSAPP_URL} target="_blank" rel="noreferrer noopener">
                    Chat on WhatsApp <ArrowUpRight strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="secondary">
                  <a href={DIRECT_EMAIL_URL}>
                    Email <ArrowUpRight strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </Button>
              </div>
              <div className="mt-4 space-y-1 font-mono text-[0.58rem] tracking-micro text-foreground/50">
                <div>{CONTACT_PHONE}</div>
                <div>{CONTACT_EMAIL}</div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-5">
          <Card className="rounded-md">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-3">
              <Micro className="text-ink">15-SECOND WORKFLOW REQUEST</Micro>
              <Micro className="text-foreground/40">WHATSAPP BRIEF</Micro>
            </div>
            <form onSubmit={submit} className="p-5">
              <label
                htmlFor="brief-name"
                className="font-mono text-[0.6rem] uppercase tracking-micro text-foreground/50"
              >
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
                className="mt-4 block font-mono text-[0.6rem] uppercase tracking-micro text-foreground/50"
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
                className="mt-4 block font-mono text-[0.6rem] uppercase tracking-micro text-foreground/50"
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

              <div className="mt-5 border border-border bg-muted/30 p-3">
                <Micro className="text-foreground/40">BRIEF PREVIEW</Micro>
                <p className="mt-2 font-mono text-[0.58rem] leading-relaxed text-foreground">
                  {buildBrief(brief)}
                </p>
              </div>

              <Button type="submit" disabled={!canSubmit} className="mt-5 w-full">
                Generate WhatsApp brief <span aria-hidden="true">→</span>
              </Button>
              <p className="mt-3 text-center font-mono text-[0.5rem] uppercase tracking-micro text-foreground/40">
                NO LOGIN. YOUR BRIEF OPENS DIRECTLY IN WHATSAPP.
              </p>
            </form>
          </Card>
        </div>
      </div>
    </Section>
  )
}
