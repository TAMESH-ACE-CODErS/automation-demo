import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { workflowStages } from '@/data/relayData'
import { FAST, EASE } from '@/lib/motion'
import { Section } from '../primitives/Section'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

function Readout({ label, body, accent }: { label: string; body: string; accent?: boolean }) {
  return (
    <div className="grid gap-1 px-4 py-4 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-4">
      <span className={accent ? 'text-sm text-accent' : 'text-sm text-foreground/60'}>{label}</span>
      <p className="max-w-2xl text-sm leading-relaxed text-foreground">{body}</p>
    </div>
  )
}

export function Workflow() {
  const [active, setActive] = useState(workflowStages[0].id)
  const reduceMotion = useReducedMotion()

  return (
    <Section id="workflow">
      <div className="max-w-3xl">
        <h2 className="text-3xl tracking-tight text-ink md:text-4xl">
          One order, four accountable steps.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-foreground/70 md:text-base">
          Each stage has an automatic path and a named moment where a person decides. That
          boundary is the product.
        </p>
      </div>

      <Tabs value={active} onValueChange={setActive} className="mt-9">
        <TabsList className="w-full justify-start overflow-x-auto md:justify-between">
          {workflowStages.map((stage) => (
            <TabsTrigger key={stage.id} value={stage.id} className="flex-1 justify-start md:justify-center">
              {stage.name}
              {active === stage.id ? (
                <motion.span
                  layoutId="workflow-underline"
                  className="absolute inset-x-0 -bottom-px h-px bg-accent"
                  transition={{ duration: FAST, ease: EASE }}
                  aria-hidden="true"
                />
              ) : null}
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {workflowStages.map((stage) => (
              <TabsContent key={stage.id} value={stage.id}>
                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: FAST, ease: EASE }}
                  className="border border-border"
                >
                  <div className="divide-y divide-border">
                    <Readout label="Automated" body={stage.automates} />
                    <Readout label="Needs review" body={stage.humanReview} accent />
                    <Readout label="Impact" body={stage.impact} />
                  </div>
                </motion.div>
              </TabsContent>
            ))}
          </div>

          <figure className="lg:col-span-5">
            <div className="border border-border bg-muted/30 p-2">
              <img
                src="/images/acquisition.png"
                width={1200}
                height={760}
                alt="Inquiry-to-payment flow: WhatsApp inquiry, order, invoice with UPI link, and settled payment receipt synced by Relay"
                decoding="async"
                className="block h-auto w-full border border-border bg-background"
              />
            </div>
          </figure>
        </div>
      </Tabs>
    </Section>
  )
}
