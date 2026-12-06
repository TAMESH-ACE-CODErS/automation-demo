import { Separator } from '@/components/ui/separator'
import { CONTACT_EMAIL, CONTACT_PHONE, DIRECT_EMAIL_URL, DIRECT_WHATSAPP_URL } from '@/lib/contact'
import { BrandMark } from '../primitives/BrandMark'
import { Micro } from '../primitives/Micro'

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'Live ledger', href: '#workbench' },
      { label: 'Profit simulator', href: '#roi' },
      { label: 'Workflow', href: '#workflow' },
      { label: 'Scope', href: '#scope' },
    ],
  },
  {
    title: 'Workflows',
    links: [
      { label: 'Order intake', href: '#workflow' },
      { label: 'Stock reserve', href: '#workflow' },
      { label: 'Invoice & UPI', href: '#workflow' },
      { label: 'Settlement', href: '#workflow' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Overview', href: '#top' },
      { label: 'Why systems break', href: '#context' },
      { label: 'Back to top', href: '#top' },
    ],
  },
]

const linkClass =
  'text-xs text-foreground/70 transition-colors duration-150 hover:text-accent'

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[1280px] px-5 py-12 md:px-8 md:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_repeat(4,minmax(0,1fr))] lg:gap-8">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5">
              <BrandMark className="h-5 w-5 text-graphite" />
              <span className="text-lg tracking-tight text-ink">Relay</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-foreground/60">
              One ledger from order to payment. Operations, invoices and settlement reconciled in
              one place.
            </p>
            <Micro className="mt-4 flex items-center gap-2 text-foreground/60">
              <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              ALL WORKFLOWS OPERATIONAL
            </Micro>
            <Micro className="mt-1.5 text-foreground/40">LIGHT MODE ONLY</Micro>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <Micro className="text-foreground/40">{column.title}</Micro>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className={linkClass}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <Micro className="text-foreground/40">Contact</Micro>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href={DIRECT_EMAIL_URL} className={linkClass}>
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={DIRECT_WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={linkClass}
                >
                  WhatsApp · {CONTACT_PHONE}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="mt-10" />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <Micro className="text-foreground/50">© 2026 RELAY</Micro>
          <Micro className="text-foreground/50">CONCEPT DEMO / DEPLOYED ON VERCEL</Micro>
        </div>
      </div>
    </footer>
  )
}
