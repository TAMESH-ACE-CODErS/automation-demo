import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { pipelineStages } from '../../data/pipeline'
import { cn } from '../../lib/cn'
import { Micro } from '../primitives/Micro'
import { SectionShell } from '../primitives/SectionShell'

export function Pipeline() {
  const [activeIndex, setActiveIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const active = pipelineStages[activeIndex]

  return (
    <SectionShell id="approach" index="02" label="Approach">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <Micro className="text-muted">ORDER FLOW / 04 STAGES</Micro>
            <Micro className="text-muted">CONCEPT — RELAY</Micro>
          </div>
          <div className="border-t border-hairline">
            {pipelineStages.map((stage, index) => {
              const isActive = index === activeIndex
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  className={cn(
                    'group flex w-full items-start gap-4 border-b border-hairline py-5 text-left transition-colors',
                    isActive ? 'text-ink' : 'text-muted hover:text-ink',
                  )}
                >
                  <span className="mt-1 font-mono text-[0.62rem] tracking-micro">{stage.index}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg tracking-tight md:text-xl">{stage.name}</span>
                    <span className="mt-1 block font-mono text-[0.56rem] uppercase leading-relaxed tracking-micro">
                      {stage.sublabel}
                    </span>
                  </span>
                  <span
                    className={cn(
                      'mt-2 h-1.5 w-1.5 shrink-0 rounded-full transition-colors',
                      isActive ? 'bg-ink' : 'bg-hairline group-hover:bg-muted',
                    )}
                  />
                </button>
              )
            })}
          </div>
          <div className="mt-4 flex items-center justify-between">
            <Micro className="text-muted">CLICK A STAGE TO INSPECT</Micro>
            <Micro className="text-muted">{String(activeIndex + 1).padStart(2, '0')} / 04</Micro>
          </div>
        </div>

        <div className="lg:col-span-7">
          <h2 className="text-3xl tracking-tight md:text-5xl">One source of truth</h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted md:text-base">
            Orders, stock, and invoices share one unified model. Every change automatically updates
            downstream balances and flags only what needs human sign-off.
          </p>

          <div className="mt-10 border border-hairline">
            <div className="flex items-center justify-between border-b border-hairline px-4 py-3">
              <Micro className="text-muted">STAGE READOUT</Micro>
              <Micro className="flex items-center gap-2 text-ink">
                <span className="h-1 w-1 rounded-full bg-ink" />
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
              >
                <p className="border-b border-hairline px-4 py-4 text-sm leading-relaxed text-muted">
                  {active.description}
                </p>
                <div className="divide-y divide-hairline">
                  {active.readout.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-3 sm:gap-4"
                    >
                      <Micro className="text-muted">{row.label}</Micro>
                      <span className="min-w-0 break-words font-mono text-[0.66rem] leading-relaxed text-ink sm:col-span-2">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="flex items-center gap-1 border-t border-hairline px-4 py-3">
              {pipelineStages.map((stage, index) => (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Inspect stage ${stage.index}: ${stage.name}`}
                  className={cn(
                    'h-1 flex-1 transition-colors',
                    index === activeIndex ? 'bg-ink' : 'bg-hairline hover:bg-muted',
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  )
}
