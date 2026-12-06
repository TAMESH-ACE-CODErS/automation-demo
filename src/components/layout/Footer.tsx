import { CONTACT_EMAIL, CONTACT_PHONE, DIRECT_EMAIL_URL, DIRECT_WHATSAPP_URL } from '@/lib/contact'
import { BrandMark } from '../primitives/BrandMark'
import { Micro } from '../primitives/Micro'

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[1280px] px-5 py-10 md:px-8 md:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <BrandMark className="h-5 w-5 text-graphite" />
              <span className="text-lg tracking-tight text-ink">Relay</span>
            </div>
            <Micro className="mt-3 text-foreground/60">Systems &amp; Workflow Engineering</Micro>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={DIRECT_WHATSAPP_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="font-mono text-[0.58rem] uppercase tracking-micro text-foreground transition-colors hover:text-accent"
            >
              WhatsApp · {CONTACT_PHONE}
            </a>
            <a
              href={DIRECT_EMAIL_URL}
              className="font-mono text-[0.58rem] tracking-micro text-foreground transition-colors hover:text-accent"
            >
              {CONTACT_EMAIL}
            </a>
            <a
              href="#top"
              className="font-mono text-[0.58rem] uppercase tracking-micro text-foreground transition-colors hover:text-accent"
            >
              Back to top ↑
            </a>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-2 border-t border-border pt-4">
          <Micro className="text-foreground/50">© 2026 RELAY</Micro>
          <Micro className="text-foreground/50">CONCEPT DEMO / DEPLOYED ON VERCEL</Micro>
        </div>
      </div>
    </footer>
  )
}
