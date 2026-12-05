import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { workflowStages } from '../../data/relayData'
import { cn } from '../../lib/cn'
import { Micro } from '../primitives/Micro'
import { Section } from '../primitives/Section'

function Readout({ label, body, accent }: { label: string; body: string; accent?: boolean }) {
  return (
    <div className="grid gap-1 px-4 py-4 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-4">
      <Micro className={accent ? 'text-accent' : 'text-graphite/50'}>{label}</Micro>
      <p className="text-sm leading-relaxed text-graphite">{body}</p>
    </div>
  )
}

export function Workflow() {
  const [activeIndex, setActiveIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const active = workflowStages[activeIndex]

  return (
    <Section id="flow" index="02" label="Workflow">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex items-center justify-between border-b border-rule pb-3">
            <Micro className="text-graphite/50">ORDER FLOW / 04 STAGES</Micro>
            <Micro className="text-graphite/50">RELAY</Micro>
          </div>

          {workflowStages.map((stage, index) => {
            const isActive = index === activeIndex
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={isActive}
                className={cn(
                  'flex w-full items-start gap-4 border-b border-l-2 border-rule px-3 py-4 text-left transition-colors',
                  isActive
                    ? 'border-l-accent bg-accent/5 text-ink'
                    : 'border-l-transparent text-graphite hover:bg-rule/40',
                )}
              >
                <span className="mt-0.5 font-mono text-[0.6rem] tracking-micro">{stage.index}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-base tracking-tight md:text-lg">{stage.name}</span>
                  <span className="mt-1 block font-mono text-[0.54rem] uppercase leading-relaxed tracking-micro text-graphite/50">
                    {stage.sublabel}
                  </span>
                </span>
                <span
                  className={cn('mt-2 h-1.5 w-1.5 shrink-0', isActive ? 'bg-accent' : 'bg-rule')}
                  aria-hidden="true"
                />
              </button>
            )
          })}

          <div className="mt-4 flex items-center justify-between">
            <Micro className="text-graphite/40">SELECT A STAGE TO INSPECT</Micro>
            <Micro className="text-graphite/40">{String(activeIndex + 1).padStart(2, '0')} / 04</Micro>
          </div>
        </div>

        <div className="lg:col-span-7">
          <h2 className="text-3xl tracking-tight text-ink md:text-4xl">
            One order, four accountable steps.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-graphite/80 md:text-base">
            Each stage has an automatic path and a named moment where a person decides. That
            boundary is the product.
          </p>

          <div className="mt-8 border border-rule">
            <div className="flex items-center justify-between border-b border-rule px-4 py-3">
              <Micro className="text-graphite/50">STAGE READOUT</Micro>
              <Micro className="flex items-center gap-2 text-accent">
                <span className="h-1 w-1 bg-accent" aria-hidden="true" />
                {active.name.toUpperCase()}
              </Micro>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="divide-y divide-rule"
              >
                <Readout label="AUTOMATES" body={active.automates} />
                <Readout label="NEEDS A HUMAN" body={active.humanReview} accent />
                <Readout label="CONVERSION & CASH FLOW" body={active.impact} />
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-1 border-t border-rule px-4 py-3">
              {workflowStages.map((stage, index) => (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Inspect stage ${stage.index}: ${stage.name}`}
                  className={cn(
                    'h-1 flex-1 transition-colors',
                    index === activeIndex ? 'bg-accent' : 'bg-rule hover:bg-graphite/30',
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
