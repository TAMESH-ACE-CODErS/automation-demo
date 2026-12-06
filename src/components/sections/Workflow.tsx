import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { workflowStages } from '@/data/relayData'
import { FAST, EASE } from '@/lib/motion'
import { Micro } from '../primitives/Micro'
import { Section } from '../primitives/Section'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

function Readout({ label, body, accent }: { label: string; body: string; accent?: boolean }) {
  return (
    <div className="grid gap-1 px-4 py-4 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-4">
      <Micro className={accent ? 'text-accent' : 'text-foreground/50'}>{label}</Micro>
      <p className="text-sm leading-relaxed text-foreground">{body}</p>
    </div>
  )
}

export function Workflow() {
  const [active, setActive] = useState(workflowStages[0].id)
  const reduceMotion = useReducedMotion()
  const activeStage = workflowStages.find((stage) => stage.id === active) ?? workflowStages[0]

  return (
    <Section id="workflow" index="02" label="Flow">
      <div className="max-w-3xl">
        <h2 className="text-3xl tracking-tight text-ink md:text-4xl">
          One order, four accountable steps.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-foreground/80 md:text-base">
          Each stage has an automatic path and a named moment where a person decides. That
          boundary is the product.
        </p>
      </div>

      <Tabs value={active} onValueChange={setActive} className="mt-9">
        <TabsList className="w-full justify-start overflow-x-auto md:justify-between">
          {workflowStages.map((stage) => (
            <TabsTrigger key={stage.id} value={stage.id} className="flex-1 justify-start md:justify-center">
              <span className="text-foreground/40">{stage.index}</span>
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
                  <div className="flex items-center justify-between border-b border-border px-4 py-3">
                    <Micro className="text-foreground/50">STAGE READOUT</Micro>
                    <Micro className="text-primary">{stage.sublabel.toUpperCase()}</Micro>
                  </div>
                  <div className="divide-y divide-border">
                    <Readout label="AUTOMATED" body={stage.automates} />
                    <Readout label="NEEDS REVIEW" body={stage.humanReview} accent />
                    <Readout label="IMPACT" body={stage.impact} />
                  </div>
                </motion.div>
              </TabsContent>
            ))}
          </div>

          <figure className="lg:col-span-5">
            <div className="border border-border bg-muted/30 p-2">
              <img
                src="/images/workflow-flow.png"
                width={1200}
                height={760}
                alt="Four-node workflow diagram connecting Order, Stock, Invoice, and Settlement through the Relay sync layer"
                decoding="async"
                className="block h-auto w-full border border-border bg-background"
              />
              <figcaption className="flex items-center justify-between gap-3 px-1 pt-2">
                <Micro className="text-foreground/50">ORDER FLOW / 04 NODES</Micro>
                <Micro className="text-accent">{activeStage.index} / 04</Micro>
              </figcaption>
            </div>
            <p className="mt-3 font-mono text-[0.54rem] uppercase leading-relaxed tracking-micro text-foreground/40">
              SELECT A STAGE TO INSPECT WHAT RUNS AUTOMATICALLY AND WHERE A PERSON SIGNS OFF.
            </p>
          </figure>
        </div>
      </Tabs>
    </Section>
  )
}
