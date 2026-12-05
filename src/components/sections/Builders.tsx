import { useState, type FormEvent } from 'react'
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  DIRECT_EMAIL_URL,
  DIRECT_WHATSAPP_URL,
  buildBrief,
  whatsappBriefUrl,
} from '../../lib/whatsapp'
import type { LeadBrief } from '../../types/ledger'
import { Button, LinkButton } from '../primitives/Button'
import { Micro } from '../primitives/Micro'
import { SectionShell } from '../primitives/SectionShell'

const tiers = [
  {
    index: 'PHASE 01',
    title: 'Rapid Workflow & Lead-to-Payment Setup',
    price: '₹4,000 – ₹8,000',
    timeline: '48–72 HRS',
    items: [
      'High-converting mobile front door',
      'Structured intake + qualification',
      'Instant WhatsApp payment / invoice triggers',
    ],
  },
  {
    index: 'PHASE 02',
    title: 'Custom Operations & Reconciliation System',
    price: '₹18,000 – ₹45,000+',
    timeline: 'BUILT AROUND YOUR LEDGER',
    items: [
      'Order, inventory and payment ledger',
      'Automated payment reminders + exception triage',
      'React, Python / FastAPI, Google Sheets / DB',
    ],
  },
]

const businessTypes = [
  'Retail / D2C',
  'Manufacturing',
  'Distribution / Wholesale',
  'Services / Agency',
  'Hospitality',
  'Other',
]

const fieldClass =
  'w-full border-b border-hairline bg-transparent py-3 text-sm text-ink placeholder:text-dim focus:border-ink focus:outline-none'

const initialBrief: LeadBrief = {
  name: '',
  businessType: businessTypes[0],
  bottleneck: '',
}

export function Builders() {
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
    <SectionShell id="builders" index="07" label="Builders">
      <div className="max-w-3xl">
        <h2 className="text-3xl tracking-tight md:text-5xl">Engineered by real builders</h2>
        <p className="mt-5 text-sm leading-relaxed text-muted md:text-base">
          You work directly with the engineers who design, build and deploy the system. No
          outsourcing middleman, no account layer between the problem and the person solving it.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="border-t border-hairline pt-4">
            <div className="text-xl tracking-tight">Tamesh Bhave</div>
            <Micro className="mt-1 text-muted">FULL-STACK SYSTEMS / PAYMENT AUTOMATION</Micro>
          </div>
          <div className="mt-4 border-t border-hairline pt-4">
            <div className="text-xl tracking-tight">Pratham Telang</div>
            <Micro className="mt-1 text-muted">CUSTOM BUSINESS SOFTWARE / INTEGRATIONS</Micro>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
            Software &amp; Automation Architects. VIT-AP / India. Accountable for the architecture,
            the code and the deployment.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href={DIRECT_WHATSAPP_URL} external>
              CHAT ON WHATSAPP
            </LinkButton>
            <LinkButton href={DIRECT_EMAIL_URL} variant="outline" external>
              EMAIL DIRECT
            </LinkButton>
          </div>
          <div className="mt-4 space-y-1 font-mono text-[0.6rem] uppercase tracking-micro text-muted">
            <div>{CONTACT_PHONE_DISPLAY}</div>
            <div>{CONTACT_EMAIL}</div>
          </div>
        </div>

        <div className="space-y-px border border-hairline bg-hairline lg:col-span-7">
          {tiers.map((tier) => (
            <div key={tier.index} className="bg-obsidian p-5 md:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Micro className="text-ink">{tier.index}</Micro>
                <Micro className="text-muted">{tier.timeline}</Micro>
              </div>
              <h3 className="mt-4 text-xl tracking-tight md:text-2xl">{tier.title}</h3>
              <div className="mt-3 font-mono text-sm text-ink">{tier.price}</div>
              <ul className="mt-5 space-y-2">
                {tier.items.map((item) => (
                  <li key={item} className="flex gap-3 text-xs leading-relaxed text-muted">
                    <span className="text-ink" aria-hidden="true">
                      +
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 border border-hairline">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-4 py-3">
          <Micro className="text-ink">15-SECOND CUSTOM WORKFLOW REQUEST</Micro>
          <Micro className="text-muted">OPENS PRE-FILLED WHATSAPP BRIEF</Micro>
        </div>
        <form onSubmit={submit} className="grid gap-6 p-4 md:grid-cols-2 md:p-6">
          <div>
            <label htmlFor="brief-name">
              <Micro className="text-muted">NAME</Micro>
            </label>
            <input
              id="brief-name"
              value={brief.name}
              onChange={(event) => update('name', event.target.value)}
              placeholder="Your name"
              autoComplete="name"
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="brief-type">
              <Micro className="text-muted">BUSINESS TYPE</Micro>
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
          </div>
          <div className="md:col-span-2">
            <label htmlFor="brief-bottleneck">
              <Micro className="text-muted">PRIMARY BOTTLENECK</Micro>
            </label>
            <textarea
              id="brief-bottleneck"
              value={brief.bottleneck}
              onChange={(event) => update('bottleneck', event.target.value)}
              placeholder="e.g. payments chased manually on WhatsApp, stock counted in a register"
              rows={2}
              className={fieldClass + ' resize-none'}
            />
          </div>
          <div className="border border-hairline bg-surface p-3 md:col-span-2">
            <Micro className="text-muted">BRIEF PREVIEW</Micro>
            <p className="mt-2 line-clamp-2 font-mono text-[0.62rem] leading-relaxed text-ink">
              {buildBrief(brief)}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 md:col-span-2">
            <Micro className="max-w-sm text-muted">
              NO LOGIN. NO FORM FATIGUE. YOUR BRIEF OPENS DIRECTLY IN WHATSAPP.
            </Micro>
            <Button type="submit" disabled={!canSubmit}>
              GENERATE WHATSAPP BRIEF <span aria-hidden="true">→</span>
            </Button>
          </div>
        </form>
      </div>
    </SectionShell>
  )
}
