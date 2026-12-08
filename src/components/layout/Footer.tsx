import { Separator } from '@/components/ui/separator'
import { Link } from '@/lib/router'
import { CONTACT_EMAIL, CONTACT_PHONE, DIRECT_EMAIL_URL, DIRECT_WHATSAPP_URL } from '@/lib/contact'
import { BrandMark } from '../primitives/BrandMark'

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'Live ledger', to: '/ledger' },
      { label: 'Profit simulator', to: '/calculator' },
      { label: 'Workflow', to: '/workflow' },
      { label: 'Scope', to: '/contact' },
    ],
  },
  {
    title: 'Workflows',
    links: [
      { label: 'Inquiry & order', to: '/workflow' },
      { label: 'Stock & slot check', to: '/workflow' },
      { label: 'Invoice & link', to: '/workflow' },
      { label: 'Payment & receipt', to: '/workflow' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Overview', to: '/' },
      { label: 'Why systems break', to: '/' },
      { label: 'Contact', to: '/contact' },
    ],
  },
]

const linkClass = 'text-sm text-foreground/70 transition-colors duration-150 hover:text-accent'

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[1280px] px-5 py-12 md:px-8 md:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_repeat(4,minmax(0,1fr))] lg:gap-8">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5">
              <BrandMark className="h-5 w-5 text-graphite" />
              <span className="font-display text-lg tracking-tight text-ink">Relay</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-foreground/60">
              One ledger from order to payment. Operations, invoices and settlement reconciled in
              one place.
            </p>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <span className="text-sm font-medium text-foreground/50">{column.title}</span>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <span className="text-sm font-medium text-foreground/50">Contact</span>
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

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-foreground/50">
          <span>© 2026 Relay</span>
          <span>Concept demo / deployed on Vercel</span>
        </div>
      </div>
    </footer>
  )
}
