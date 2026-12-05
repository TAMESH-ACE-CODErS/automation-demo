import { useState, type FormEvent } from 'react'
import { engagementTiers } from '../../data/relayData'
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  DIRECT_EMAIL_URL,
  DIRECT_WHATSAPP_URL,
  buildBrief,
  whatsappBriefUrl,
} from '../../lib/contact'
import type { LeadBrief } from '../../types/relay'
import { Button, LinkButton } from '../primitives/Button'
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
  'w-full border-b border-rule bg-transparent py-3 text-sm text-graphite placeholder:text-graphite/30 focus:border-accent focus:outline-none'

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
    <Section id="contact" index="06" label="Work Together">
      <div className="max-w-3xl">
        <h2 className="text-3xl tracking-tight text-ink md:text-4xl">Work together.</h2>
        <p className="mt-4 text-sm leading-relaxed text-graphite/80 md:text-base">
          Two ways in, both scoped plainly. You talk to the engineers who design, build and deploy
          the system.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="grid gap-px border border-rule bg-rule md:grid-cols-2">
            {engagementTiers.map((tier) => (
              <div key={tier.index} className="flex flex-col bg-paper p-5 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Micro className="text-accent">PHASE {tier.index}</Micro>
                  <Micro className="text-graphite/40">{tier.turnaround}</Micro>
                </div>
                <h3 className="mt-4 text-lg tracking-tight text-ink md:text-xl">{tier.name}</h3>
                <div className="mt-3 font-mono text-sm text-graphite tabular-nums">{tier.price}</div>
                <p className="mt-3 text-xs leading-relaxed text-graphite/60">{tier.summary}</p>
                <ul className="mt-5 space-y-2">
                  {tier.items.map((item) => (
                    <li key={item} className="flex gap-3 text-xs leading-relaxed text-graphite/80">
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

          <div className="mt-6 border border-rule p-5 md:p-6">
            <Micro className="text-graphite/50">DIRECT</Micro>
            <div className="mt-4 flex flex-wrap gap-3">
              <LinkButton href={DIRECT_WHATSAPP_URL} external>
                CHAT ON WHATSAPP
              </LinkButton>
              <LinkButton href={DIRECT_EMAIL_URL} variant="outline" external>
                EMAIL
              </LinkButton>
            </div>
            <div className="mt-4 space-y-1 font-mono text-[0.58rem] tracking-micro text-graphite/50">
              <div>{CONTACT_PHONE}</div>
              <div>{CONTACT_EMAIL}</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="border border-rule">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule px-4 py-3">
              <Micro className="text-ink">15-SECOND WORKFLOW REQUEST</Micro>
              <Micro className="text-graphite/40">WHATSAPP BRIEF</Micro>
            </div>
            <form onSubmit={submit} className="p-4 md:p-5">
              <label htmlFor="brief-name">
                <Micro className="text-graphite/50">NAME</Micro>
              </label>
              <input
                id="brief-name"
                value={brief.name}
                onChange={(event) => update('name', event.target.value)}
                placeholder="Your name"
                autoComplete="name"
                className={fieldClass}
              />

              <label htmlFor="brief-type" className="mt-5 block">
                <Micro className="text-graphite/50">BUSINESS TYPE</Micro>
              </label>
              <select
                id="brief-type"
                value={brief.businessType}
                onChange={(event) => update('businessType', event.target.value)}
                className={fieldClass}
              >
                {businessTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>

              <label htmlFor="brief-bottleneck" className="mt-5 block">
                <Micro className="text-graphite/50">PRIMARY BOTTLENECK</Micro>
              </label>
              <textarea
                id="brief-bottleneck"
                value={brief.bottleneck}
                onChange={(event) => update('bottleneck', event.target.value)}
                placeholder="e.g. payments chased manually on WhatsApp, stock counted in a register"
                rows={3}
                className={fieldClass + ' resize-none'}
              />

              <div className="mt-6 border border-rule bg-rule/30 p-3">
                <Micro className="text-graphite/40">BRIEF PREVIEW</Micro>
                <p className="mt-2 font-mono text-[0.58rem] leading-relaxed text-graphite">
                  {buildBrief(brief)}
                </p>
              </div>

              <Button type="submit" disabled={!canSubmit} className="mt-5 w-full">
                GENERATE WHATSAPP BRIEF <span aria-hidden="true">→</span>
              </Button>
              <p className="mt-3 text-center font-mono text-[0.5rem] uppercase tracking-micro text-graphite/40">
                NO LOGIN. YOUR BRIEF OPENS DIRECTLY IN WHATSAPP.
              </p>
            </form>
          </div>
        </div>
      </div>
    </Section>
  )
}
