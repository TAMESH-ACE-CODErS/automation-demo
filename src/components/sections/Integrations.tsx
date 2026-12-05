import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { integrationNodes } from '../../data/relayData'
import { cn } from '../../lib/cn'
import { Micro } from '../primitives/Micro'
import { Section } from '../primitives/Section'

const positions = [
  'col-start-1 row-start-1',
  'col-start-3 row-start-1',
  'col-start-1 row-start-3',
  'col-start-3 row-start-3',
]

const coordinates = [
  [16.66, 16.66],
  [83.33, 16.66],
  [16.66, 83.33],
  [83.33, 83.33],
]

export function Integrations() {
  const [activeId, setActiveId] = useState('ledger')
  const reduceMotion = useReducedMotion()
  const active = integrationNodes.find((node) => node.id === activeId) ?? integrationNodes[0]

  return (
    <Section id="integrations" index="03" label="Integrations">
      <div className="max-w-3xl">
        <h2 className="text-3xl tracking-tight text-ink md:text-4xl">Integrations as plumbing.</h2>
        <p className="mt-4 text-sm leading-relaxed text-graphite/80 md:text-base">
          Every external system talks to Relay through one typed contract. A failed webhook becomes
          a visible exception with a retry policy, not a silent loss.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="micro-grid relative aspect-square border border-rule p-3 sm:p-5 md:aspect-[1.12]">
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {integrationNodes.map((node, index) => {
                const [x, y] = coordinates[index]
                const isActive = node.id === activeId
                return (
                  <line
                    key={node.id}
                    x1="50"
                    y1="50"
                    x2={x}
                    y2={y}
                    stroke={isActive ? '#475BA1' : '#EDEEF3'}
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                  />
                )
              })}
            </svg>

            <div className="relative grid h-full grid-cols-3 grid-rows-3 gap-2">
              {integrationNodes.map((node, index) => {
                const isActive = node.id === activeId
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    aria-pressed={isActive}
                    className={cn(
                      positions[index],
                      'flex min-w-0 flex-col justify-between border bg-paper p-2 text-left transition-colors sm:p-3',
                      isActive ? 'border-accent' : 'border-rule hover:border-graphite/40',
                    )}
                  >
                    <span className="flex items-center justify-between gap-1">
                      <Micro
                        className={cn(
                          'min-w-0 break-words text-[0.5rem] leading-tight sm:text-[0.58rem]',
                          isActive ? 'text-accent' : 'text-graphite',
                        )}
                      >
                        {node.label}
                      </Micro>
                      <span
                        className={cn('h-1 w-1', isActive ? 'bg-accent' : 'bg-rule')}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-2 hidden font-mono text-[0.48rem] uppercase tracking-micro text-graphite/40 sm:block">
                      {node.endpoint}
                    </span>
                  </button>
                )
              })}

              <div className="col-start-2 row-start-2 flex flex-col items-center justify-center gap-2">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-rule sm:h-24 sm:w-24">
                  <div className="absolute h-10 w-10 rounded-full border border-accent sm:h-16 sm:w-16" />
                  <div className="flex h-6 w-6 items-center justify-center rounded-full border border-accent sm:h-10 sm:w-10">
                    <div className="h-1.5 w-1.5 rounded-full bg-graphite" />
                  </div>
                </div>
                <Micro className="text-[0.48rem] text-graphite sm:text-[0.58rem]">RELAY SYNC</Micro>
                <Micro className="hidden text-[0.44rem] text-graphite/40 sm:block">TYPED APIS / RETRIES</Micro>
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <Micro className="text-graphite/40">INTEGRATION MAP / 04 NODES</Micro>
            <Micro className="flex items-center gap-2 text-accent">
              <span className="h-1 w-1 bg-accent" aria-hidden="true" /> LIVE
            </Micro>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="border border-rule">
            <div className="flex items-center justify-between border-b border-rule px-4 py-3">
              <Micro className="text-graphite/50">SYNC LOG / {active.label.toUpperCase()}</Micro>
              <Micro className="flex items-center gap-2 text-accent">
                <span className="h-1 w-1 bg-accent" aria-hidden="true" /> LIVE
              </Micro>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="p-4 font-mono text-[0.64rem] leading-relaxed"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-graphite">{active.endpoint}</span>
                  <span className="border border-accent px-1.5 py-0.5 text-[0.52rem] text-accent">
                    {active.status}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-graphite/50">
                  <span className="tabular-nums text-graphite">{active.latency}ms</span>
                  <span>·</span>
                  <span>RETRY 0</span>
                  <span>·</span>
                  <span>{active.syncStatus}</span>
                </div>

                <div className="mt-4 border-t border-rule pt-3">
                  <Micro className="text-graphite/40">RETRY BEHAVIOR</Micro>
                  <div className="mt-1 text-graphite">{active.retry}</div>
                </div>

                <div className="mt-4 border-t border-rule pt-3">
                  <Micro className="text-graphite/40">SAMPLE EVENT LOG</Micro>
                  <div className="mt-2 space-y-1.5">
                    {active.eventLog.map((line) => (
                      <div key={line} className="flex gap-2 text-graphite/80">
                        <span className="select-none text-accent" aria-hidden="true">
                          ›
                        </span>
                        <span className="min-w-0 break-all">{line}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-rule pt-3 text-graphite/40">
                  <span>$</span>
                  <span className="h-3 w-1.5 animate-pulse bg-graphite/40" aria-hidden="true" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="mt-4 font-mono text-[0.54rem] uppercase leading-relaxed tracking-micro text-graphite/40">
            SELECT A NODE TO INSPECT ITS SYNC STATUS, RETRY POLICY AND EVENT LOG.
          </p>
        </div>
      </div>
    </Section>
  )
}
