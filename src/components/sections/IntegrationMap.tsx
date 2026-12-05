import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { integrationNodes } from '../../data/integrations'
import { cn } from '../../lib/cn'
import { Micro } from '../primitives/Micro'
import { SectionShell } from '../primitives/SectionShell'

const positions = [
  'col-start-1 row-start-1',
  'col-start-3 row-start-1',
  'col-start-1 row-start-3',
  'col-start-3 row-start-3',
]

const coordinates = [
  [16.6, 16.6],
  [83.3, 16.6],
  [16.6, 83.3],
  [83.3, 83.3],
]

export function IntegrationMap() {
  const [activeId, setActiveId] = useState('ledger')
  const reduceMotion = useReducedMotion()
  const active = integrationNodes.find((node) => node.id === activeId) ?? integrationNodes[0]

  return (
    <SectionShell id="integrations" index="03" label="Integration Map">
      <div className="max-w-3xl">
        <h2 className="text-3xl tracking-tight md:text-5xl">Integrations as plumbing</h2>
        <p className="mt-5 text-sm leading-relaxed text-muted md:text-base">
          Typed APIs, retries and a visible log. Every external system talks to Relay through one
          contract—so a failed webhook becomes an exception, not a silent loss.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="micro-grid relative aspect-square border border-hairline p-3 sm:p-5 md:aspect-[1.12]">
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
                    stroke={isActive ? '#FFFFFF' : '#1A1A1A'}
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
                      'flex min-w-0 flex-col justify-between border p-2 text-left transition-colors sm:p-3',
                      isActive
                        ? 'border-ink bg-obsidian'
                        : 'border-hairline bg-obsidian/85 hover:border-muted',
                    )}
                  >
                    <span className="flex items-center justify-between gap-1">
                      <Micro className="text-[0.55rem] text-ink sm:text-[0.62rem]">{node.label}</Micro>
                      <span
                        className={cn(
                          'h-1 w-1 rounded-full',
                          isActive ? 'animate-pulse-dot bg-ink' : 'bg-muted',
                        )}
                      />
                    </span>
                    <span className="mt-2 hidden font-mono text-[0.5rem] uppercase tracking-micro text-muted sm:block">
                      {node.sublabel}
                    </span>
                    <span className="mt-1 font-mono text-[0.45rem] uppercase tracking-micro text-dim sm:text-[0.5rem]">
                      {node.method} · {node.status}
                    </span>
                  </button>
                )
              })}

              <div className="col-start-2 row-start-2 flex flex-col items-center justify-center gap-2">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-hairline sm:h-24 sm:w-24">
                  <div className="absolute h-10 w-10 rounded-full border border-hairline sm:h-16 sm:w-16" />
                  <div className="flex h-6 w-6 items-center justify-center rounded-full border border-ink sm:h-10 sm:w-10">
                    <div className="h-1.5 w-1.5 rounded-full bg-ink" />
                  </div>
                </div>
                <Micro className="text-[0.5rem] text-ink sm:text-[0.62rem]">RELAY CORE</Micro>
                <Micro className="hidden text-[0.45rem] text-muted sm:block">
                  TYPED APIS / RETRIES
                </Micro>
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <Micro className="text-muted">INTEGRATION MAP / 04 NODES</Micro>
            <Micro className="flex items-center gap-2 text-ink">
              <span className="h-1 w-1 animate-pulse-dot rounded-full bg-ink" /> LIVE
            </Micro>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="border border-hairline">
            <div className="flex items-center justify-between border-b border-hairline px-4 py-3">
              <Micro className="text-muted">INTEGRATION LOG / {active.label}</Micro>
              <Micro className="flex items-center gap-2 text-ink">
                <span className="h-1 w-1 animate-pulse-dot rounded-full bg-ink" /> LIVE
              </Micro>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="p-4 font-mono text-[0.66rem] leading-relaxed"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="border border-ink px-1.5 py-0.5 text-[0.55rem] text-ink">
                    {active.method}
                  </span>
                  <span className="text-ink">{active.endpoint}</span>
                </div>
                <div className="mt-2 flex items-center gap-3 text-muted">
                  <span className="text-ink">{active.status} OK</span>
                  <span>·</span>
                  <span>{active.latency}ms</span>
                  <span>·</span>
                  <span>RETRY 0</span>
                </div>
                <div className="mt-4 border-t border-hairline pt-3">
                  <Micro className="text-muted">EVENT</Micro>
                  <div className="mt-1 text-ink">{active.event}</div>
                </div>
                <div className="mt-4 space-y-2 border-t border-hairline pt-3">
                  {active.lines.map((line) => (
                    <div key={line.label} className="flex gap-3">
                      <span className="w-16 shrink-0 text-[0.55rem] uppercase tracking-micro text-muted">
                        {line.label}
                      </span>
                      <span className="min-w-0 break-all text-ink">{line.value}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 border-t border-hairline pt-3 text-muted">
                  $ <span className="animate-pulse text-ink">▌</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="mt-4 font-mono text-[0.56rem] uppercase leading-relaxed tracking-micro text-muted">
            CLICK ANY NODE TO INSPECT ITS PAYLOAD. EVERY CALL IS TYPED, RETRIED AND LOGGED.
          </p>
        </div>
      </div>
    </SectionShell>
  )
}
