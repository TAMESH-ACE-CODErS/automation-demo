import { Micro } from '../primitives/Micro'

export function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto max-w-[1440px] px-5 py-10 md:px-8 md:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Micro className="text-muted">RELAY // OPERATIONS &amp; PAYMENT ENGINE</Micro>
            <div className="mt-3 text-2xl tracking-tight md:text-3xl">
              Tamesh Bhave &amp; Pratham Telang
            </div>
            <div className="mt-2 font-mono text-[0.6rem] uppercase tracking-micro text-muted">
              Full-stack systems / payment automation / integrations
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Micro className="text-muted">VIT-AP / INDIA</Micro>
            <Micro className="text-muted">CONCEPT 2026</Micro>
            <a
              href="#top"
              className="font-mono text-[0.6rem] uppercase tracking-micro text-ink hover:underline"
            >
              BACK TO TOP ↑
            </a>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-2 border-t border-hairline pt-4">
          <Micro className="text-muted">© 2026 RELAY SYSTEMS</Micro>
          <Micro className="text-muted">BUILT IN INDIA / DEPLOYED ON VERCEL</Micro>
        </div>
      </div>
    </footer>
  )
}
