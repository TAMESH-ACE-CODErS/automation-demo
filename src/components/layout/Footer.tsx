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
      { label: 'Automations', to: '/automations' },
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
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1280px] px-5 pt-12 md:px-8 md:pt-14">
        <div className="grid gap-10 pb-12 md:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_repeat(4,minmax(0,1fr))] lg:gap-8">
          <div className="max-w-xs">
            <Link to="/" className="group flex items-center gap-2.5">
              <BrandMark className="h-5 w-5 text-graphite" />
              <span className="font-display text-lg tracking-tight text-ink">Relay</span>
            </Link>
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

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border py-5 text-sm text-foreground/60">
          <div className="flex items-center gap-2">
            <BrandMark className="h-4 w-4 text-graphite" />
            <span>© 2026 Relay</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span>All systems operational</span>
          </div>
          <Link to="/" className="transition-colors duration-150 hover:text-accent">
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  )
}
