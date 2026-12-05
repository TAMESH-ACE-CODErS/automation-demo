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
  <rect width="1200" height="630" fill="#FFFFFF" />
  <g stroke="#EDEEF3" stroke-width="1">${gridLines.join('')}</g>
  <rect x="24" y="24" width="1152" height="582" fill="none" stroke="#EDEEF3" />

  <g font-family="Consolas, monospace" font-size="15" letter-spacing="3">
    <text x="64" y="72" fill="#44494D">RELAY // OPERATIONS &amp; PAYMENT LEDGER</text>
    <text x="1136" y="72" text-anchor="end" fill="#475BA1">CONCEPT 2026</text>
  </g>
  <line x1="64" y1="96" x2="1136" y2="96" stroke="#EDEEF3" />

  <g font-family="Arial, Helvetica, sans-serif">
    <text x="58" y="338" font-size="238" letter-spacing="-12" fill="#191B1D">Relay</text>
    <text x="64" y="404" font-size="27" fill="#44494D">One ledger from order to payment.</text>
  </g>

  <g transform="translate(972, 150) scale(2.3)" fill="none">
    <rect x="3" y="3" width="42" height="42" stroke="#475BA1" stroke-width="1.5" />
    <circle cx="24" cy="24" r="14" stroke="#475BA1" stroke-width="1.5" />
    <path d="M38 10L24 24" stroke="#475BA1" stroke-width="1.5" />
    <circle cx="24" cy="24" r="4.5" fill="#44494D" />
  </g>

  <line x1="64" y1="470" x2="1136" y2="470" stroke="#EDEEF3" />
  <g font-family="Consolas, monospace" font-size="14" letter-spacing="2" fill="#44494D">
    <text x="64" y="512">ORDERS / STOCK</text>
    <text x="64" y="538" fill="#475BA1">ONE SOURCE OF TRUTH</text>
    <text x="470" y="512">INVOICES / UPI</text>
    <text x="470" y="538" fill="#475BA1">EXCEPTIONS, NOT DASHBOARDS</text>
    <text x="876" y="512">DISPATCH / SETTLEMENT</text>
    <text x="876" y="538" fill="#475BA1">RECONCILED BY DEFAULT</text>
  </g>

  <line x1="64" y1="566" x2="1136" y2="566" stroke="#EDEEF3" />
  <g font-family="Consolas, monospace" font-size="13" letter-spacing="2" fill="#44494D">
    <text x="64" y="594">RELAY · SYSTEMS &amp; WORKFLOW ENGINEERING</text>
    <text x="1136" y="594" text-anchor="end">INDIA / CONCEPT</text>
  </g>
</svg>`

await sharp(Buffer.from(og)).png().toFile('public/og.png')
console.log('Generated public/favicon.png and public/og.png')
