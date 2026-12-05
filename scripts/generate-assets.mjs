import { readFile } from 'node:fs/promises'
import sharp from 'sharp'

const favicon = await readFile('public/favicon.svg')
await sharp(favicon, { density: 600 }).resize(512, 512).png().toFile('public/favicon.png')

const gridLines = []
for (let x = 60; x < 1200; x += 60) {
  gridLines.push(`<line x1="${x}" y1="0" x2="${x}" y2="630" />`)
}
for (let y = 60; y < 630; y += 60) {
  gridLines.push(`<line x1="0" y1="${y}" x2="1200" y2="${y}" />`)
}

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#050505" />
  <g stroke="#111111" stroke-width="1">${gridLines.join('')}</g>
  <rect x="24" y="24" width="1152" height="582" fill="none" stroke="#1A1A1A" />

  <g font-family="Consolas, monospace" font-size="15" letter-spacing="3" fill="#888888">
    <text x="64" y="72">RELAY // OPERATIONS &amp; PAYMENT ENGINE</text>
    <text x="1136" y="72" text-anchor="end" fill="#FFFFFF">CONCEPT 2026</text>
  </g>
  <line x1="64" y1="96" x2="1136" y2="96" stroke="#1A1A1A" />

  <g font-family="Arial, Helvetica, sans-serif">
    <text x="58" y="338" font-size="238" letter-spacing="-12" fill="#FFFFFF">Relay</text>
    <text x="64" y="404" font-size="27" fill="#888888">Operations &amp; payment reconciliation around actual cash flow.</text>
  </g>

  <g transform="translate(972, 150) scale(2.3)" fill="none" stroke="#FFFFFF">
    <circle cx="24" cy="40" r="13" stroke-opacity="0.35" stroke-width="1.25" />
    <circle cx="24" cy="40" r="7.5" stroke-opacity="0.7" stroke-width="1.25" />
    <circle cx="24" cy="40" r="2.5" fill="#FFFFFF" stroke="none" />
    <path d="M24 40L48 16" stroke-width="1.5" />
    <path d="M48 16H38M48 16V26" stroke-width="1.5" />
  </g>

  <line x1="64" y1="470" x2="1136" y2="470" stroke="#1A1A1A" />
  <g font-family="Consolas, monospace" font-size="14" letter-spacing="2" fill="#888888">
    <text x="64" y="512">ORDERS / STOCK</text>
    <text x="64" y="538" fill="#FFFFFF">ONE SOURCE OF TRUTH</text>
    <text x="470" y="512">INVOICES / UPI</text>
    <text x="470" y="538" fill="#FFFFFF">EXCEPTIONS, NOT DASHBOARDS</text>
    <text x="876" y="512">DISPATCH / SETTLEMENT</text>
    <text x="876" y="538" fill="#FFFFFF">RECONCILED BY DEFAULT</text>
  </g>

  <line x1="64" y1="566" x2="1136" y2="566" stroke="#1A1A1A" />
  <g font-family="Consolas, monospace" font-size="13" letter-spacing="2" fill="#888888">
    <text x="64" y="594">TAMESH BHAVE &amp; PRATHAM TELANG</text>
    <text x="1136" y="594" text-anchor="end">VIT-AP / INDIA</text>
  </g>
</svg>`

await sharp(Buffer.from(og)).png().toFile('public/og.png')
console.log('Generated public/favicon.png and public/og.png')
