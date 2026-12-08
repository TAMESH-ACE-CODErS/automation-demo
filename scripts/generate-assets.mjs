import { mkdir, readFile } from 'node:fs/promises'
import sharp from 'sharp'

await mkdir('public/images', { recursive: true })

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
  <g stroke="#E8E5DE" stroke-width="1">${gridLines.join('')}</g>
  <rect x="24" y="24" width="1152" height="582" fill="none" stroke="#E8E5DE" />

  <g font-family="Consolas, monospace" font-size="15" letter-spacing="3">
    <text x="64" y="72" fill="#222426">RELAY // OPERATIONS &amp; PAYMENTS</text>
    <text x="1136" y="72" text-anchor="end" fill="#1E5A48">CONCEPT 2026</text>
  </g>
  <line x1="64" y1="96" x2="1136" y2="96" stroke="#E8E5DE" />

  <g font-family="Arial, Helvetica, sans-serif">
    <text x="58" y="338" font-size="238" letter-spacing="-12" fill="#191B1D">Relay</text>
    <text x="64" y="404" font-size="27" fill="#222426">One ledger from order to payment.</text>
  </g>

  <g transform="translate(972, 150) scale(2.3)" fill="none">
    <rect x="3" y="3" width="42" height="42" stroke="#1E5A48" stroke-width="1.5" />
    <circle cx="24" cy="24" r="14" stroke="#1E5A48" stroke-width="1.5" />
    <path d="M38 10L24 24" stroke="#1E5A48" stroke-width="1.5" />
    <circle cx="24" cy="24" r="4.5" fill="#222426" />
  </g>

  <line x1="64" y1="470" x2="1136" y2="470" stroke="#E8E5DE" />
  <g font-family="Consolas, monospace" font-size="14" letter-spacing="2" fill="#222426">
    <text x="64" y="512">ORDERS / STOCK</text>
    <text x="64" y="538" fill="#1E5A48">ONE SOURCE OF TRUTH</text>
    <text x="470" y="512">INVOICES / UPI</text>
    <text x="470" y="538" fill="#1E5A48">EXCEPTIONS, NOT DASHBOARDS</text>
    <text x="876" y="512">DISPATCH / SETTLEMENT</text>
    <text x="876" y="538" fill="#1E5A48">RECONCILED BY DEFAULT</text>
  </g>

  <line x1="64" y1="566" x2="1136" y2="566" stroke="#E8E5DE" />
  <g font-family="Consolas, monospace" font-size="13" letter-spacing="2" fill="#222426">
    <text x="64" y="594">RELAY · SYSTEMS &amp; WORKFLOW ENGINEERING</text>
    <text x="1136" y="594" text-anchor="end">CONCEPT / 2026</text>
  </g>
</svg>`

await sharp(Buffer.from(og)).png().toFile('public/og.png')

const boardGrid = []
for (let x = 0; x <= 1200; x += 40) {
  boardGrid.push(`<line x1="${x}" y1="0" x2="${x}" y2="760" />`)
}
for (let y = 0; y <= 760; y += 40) {
  boardGrid.push(`<line x1="0" y1="${y}" x2="1200" y2="${y}" />`)
}

const ledgerRows = [
  { id: 'ORD-1042', account: 'Kiln & Co.', amount: '₹1,24,000', status: 'SETTLED', kind: 'solid' },
  { id: 'ORD-1043', account: 'Atelier North', amount: '₹86,000', status: 'SETTLED', kind: 'solid' },
  { id: 'ORD-1044', account: 'Field Notes', amount: '₹2,18,000', status: 'NEEDS REVIEW', kind: 'review', active: true },
  { id: 'ORD-1046', account: 'Studio Nine', amount: '₹74,000', status: 'OVERDUE', kind: 'outline' },
  { id: 'ORD-1047', account: 'Copperline', amount: '₹96,500', status: 'NEEDS REVIEW', kind: 'review' },
]

const esc = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const rowMarkup = ledgerRows
  .map((row, index) => {
    const y = 306 + index * 62
    const chipWidth = row.kind === 'solid' ? 82 : 108
    const chipX = 680 - chipWidth
    const fill = row.kind === 'solid' ? '#222426' : '#FFFFFF'
    const chipText = row.kind === 'solid' ? '#FFFFFF' : '#222426'
    const chipStroke = row.kind === 'solid' ? '#33373B' : '#DCE0E8'
    return `
      ${row.active ? `<rect x="64" y="${y - 22}" width="680" height="62" fill="#E8E5DE" fill-opacity="0.6" />` : ''}
      ${row.active ? `<rect x="64" y="${y - 22}" width="3" height="62" fill="#1E5A48" />` : ''}
      <text x="84" y="${y}" font-family="Consolas, monospace" font-size="12" fill="#222426" opacity="0.55">${esc(row.id)}</text>
      <text x="210" y="${y}" font-family="Segoe UI, Arial, sans-serif" font-size="14" fill="#191B1D">${esc(row.account)}</text>
      <text x="520" y="${y}" text-anchor="end" font-family="Consolas, monospace" font-size="13" fill="#222426">${esc(row.amount)}</text>
      <rect x="${chipX}" y="${y - 13}" width="${chipWidth}" height="20" rx="2" fill="${fill}" stroke="${chipStroke}" />
      <text x="${chipX + chipWidth / 2}" y="${y + 1}" text-anchor="middle" font-family="Consolas, monospace" font-size="8.5" letter-spacing="1" fill="${chipText}">${esc(row.status)}</text>
      <line x1="84" y1="${y + 26}" x2="724" y2="${y + 26}" stroke="#E8E5DE" />`
  })
  .join('')

const ledgerBoard = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="760" viewBox="0 0 1200 760">
  <rect width="1200" height="760" fill="#FFFFFF" />
  <g stroke="#E8E5DE" stroke-width="1" opacity="0.7">${boardGrid.join('')}</g>
  <rect x="32" y="32" width="1136" height="696" fill="#FFFFFF" stroke="#E8E5DE" />

  <text x="64" y="80" font-family="Consolas, monospace" font-size="15" letter-spacing="3" fill="#222426">RELAY SYSTEMS</text>
  <text x="238" y="80" font-family="Consolas, monospace" font-size="13" letter-spacing="2" fill="#222426" opacity="0.45">/ OPERATIONS / WEEK 12</text>
  <circle cx="1076" cy="75" r="3.5" fill="#1E5A48" />
  <text x="1090" y="80" font-family="Consolas, monospace" font-size="12" letter-spacing="2" fill="#1E5A48">LIVE</text>
  <line x1="64" y1="100" x2="1136" y2="100" stroke="#E8E5DE" />

  <g>
    <rect x="64" y="124" width="256" height="88" fill="#FFFFFF" stroke="#E8E5DE" />
    <text x="84" y="152" font-family="Consolas, monospace" font-size="10.5" letter-spacing="1.5" fill="#222426" opacity="0.5">OPEN VALUE</text>
    <text x="84" y="188" font-family="Segoe UI, Arial, sans-serif" font-size="23" fill="#191B1D">₹3,88,500</text>
    <rect x="336" y="124" width="256" height="88" fill="#FFFFFF" stroke="#E8E5DE" />
    <text x="356" y="152" font-family="Consolas, monospace" font-size="10.5" letter-spacing="1.5" fill="#222426" opacity="0.5">NEEDS REVIEW</text>
    <text x="356" y="188" font-family="Segoe UI, Arial, sans-serif" font-size="23" fill="#191B1D">₹3,14,500</text>
    <rect x="608" y="124" width="256" height="88" fill="#FFFFFF" stroke="#E8E5DE" />
    <text x="628" y="152" font-family="Consolas, monospace" font-size="10.5" letter-spacing="1.5" fill="#222426" opacity="0.5">OVERDUE</text>
    <text x="628" y="188" font-family="Segoe UI, Arial, sans-serif" font-size="23" fill="#191B1D">₹74,000</text>
    <rect x="880" y="124" width="256" height="88" fill="#FFFFFF" stroke="#E8E5DE" />
    <text x="900" y="152" font-family="Consolas, monospace" font-size="10.5" letter-spacing="1.5" fill="#222426" opacity="0.5">SETTLED</text>
    <text x="900" y="188" font-family="Segoe UI, Arial, sans-serif" font-size="23" fill="#191B1D">₹5,58,000</text>
  </g>

  <rect x="64" y="244" width="680" height="404" fill="#FFFFFF" stroke="#E8E5DE" />
  <text x="84" y="274" font-family="Consolas, monospace" font-size="11" letter-spacing="2" fill="#222426" opacity="0.5">ORDERS &amp; INVOICES</text>
  <text x="724" y="274" text-anchor="end" font-family="Consolas, monospace" font-size="10" letter-spacing="1.5" fill="#222426" opacity="0.4">05 SHOWN</text>
  <line x1="84" y1="288" x2="724" y2="288" stroke="#E8E5DE" />
  ${rowMarkup}

  <rect x="776" y="244" width="360" height="404" fill="#FFFFFF" stroke="#E8E5DE" />
  <text x="796" y="274" font-family="Consolas, monospace" font-size="11" letter-spacing="2" fill="#222426" opacity="0.5">EXCEPTION &amp; ACTION</text>
  <text x="1116" y="274" text-anchor="end" font-family="Consolas, monospace" font-size="10" letter-spacing="1.5" fill="#222426" opacity="0.4">ORD-1044</text>
  <line x1="796" y1="288" x2="1116" y2="288" stroke="#E8E5DE" />

  <text x="796" y="318" font-family="Consolas, monospace" font-size="10" letter-spacing="1.5" fill="#222426" opacity="0.45">ORDER 1044</text>
  <text x="796" y="348" font-family="Segoe UI, Arial, sans-serif" font-size="22" fill="#191B1D">Field Notes</text>
  <text x="1116" y="348" text-anchor="end" font-family="Consolas, monospace" font-size="14" fill="#222426">₹2,18,000</text>

  <rect x="796" y="372" width="320" height="86" fill="#E8E5DE" fill-opacity="0.55" />
  <rect x="796" y="372" width="3" height="86" fill="#222426" />
  <text x="814" y="396" font-family="Consolas, monospace" font-size="9.5" letter-spacing="1.5" fill="#222426">NEEDS ATTENTION</text>
  <text x="814" y="418" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" fill="#222426">Invoice total does not match the</text>
  <text x="814" y="436" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" fill="#222426">revised quantity on the picking sheet.</text>

  <text x="796" y="492" font-family="Consolas, monospace" font-size="10" letter-spacing="1.5" fill="#222426" opacity="0.45">PAYMENT STATE</text>
  <text x="1116" y="492" text-anchor="end" font-family="Consolas, monospace" font-size="11.5" fill="#222426">UPI link staged · not sent</text>
  <line x1="796" y1="508" x2="1116" y2="508" stroke="#E8E5DE" />

  <rect x="796" y="560" width="320" height="38" rx="3" fill="#222426" stroke="#33373B" />
  <text x="956" y="584" text-anchor="middle" font-family="Consolas, monospace" font-size="11" letter-spacing="1.5" fill="#FFFFFF">APPROVE &amp; SETTLE →</text>

  <text x="64" y="700" font-family="Consolas, monospace" font-size="10" letter-spacing="1.5" fill="#222426" opacity="0.4">ONE LEDGER / ORDERS · STOCK · INVOICES · SETTLEMENT</text>
  <text x="1136" y="700" text-anchor="end" font-family="Consolas, monospace" font-size="10" letter-spacing="1.5" fill="#222426">RELAY.OPS</text>
</svg>`

// The payments visual was retired in favour of the dynamic leak map in the workbench.

const nodes = [
  { x: 80, y: 150, label: 'INQUIRY', endpoint: 'POST /v1/inquiries', latency: '21ms', active: false },
  { x: 860, y: 150, label: 'ORDER', endpoint: 'POST /v1/orders', latency: '38ms', active: false },
  { x: 80, y: 530, label: 'INVOICE &amp; UPI LINK', endpoint: 'POST /v1/payment-links', latency: '42ms', active: true },
  { x: 860, y: 530, label: 'PAYMENT &amp; RECEIPT', endpoint: 'POST /v1/upi/reconcile', latency: '18ms', active: false },
]

const nodeMarkup = nodes
  .map((node) => {
    const centerX = node.x + 130
    const centerY = node.y + 60
    return `
      <line x1="600" y1="400" x2="${centerX}" y2="${centerY}" stroke="${node.active ? '#1E5A48' : '#E8E5DE'}" stroke-width="${node.active ? 1.5 : 1}" />
      <rect x="${node.x}" y="${node.y}" width="260" height="120" fill="#FFFFFF" stroke="${node.active ? '#1E5A48' : '#E8E5DE'}" />
      <text x="${node.x + 20}" y="${node.y + 34}" font-family="Consolas, monospace" font-size="13" letter-spacing="2" fill="${node.active ? '#1E5A48' : '#222426'}">${node.label}</text>
      <text x="${node.x + 20}" y="${node.y + 58}" font-family="Consolas, monospace" font-size="10" letter-spacing="1" fill="#222426" opacity="0.45">${esc(node.endpoint)}</text>
      <circle cx="${node.x + 24}" cy="${node.y + 86}" r="3" fill="${node.active ? '#1E5A48' : '#222426'}" />
      <text x="${node.x + 36}" y="${node.y + 90}" font-family="Consolas, monospace" font-size="10" letter-spacing="1.5" fill="#222426" opacity="0.6">200 OK · ${node.latency}</text>`
  })
  .join('')

const flowNodes = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="760" viewBox="0 0 1200 760">
  <rect width="1200" height="760" fill="#FFFFFF" />
  <g stroke="#E8E5DE" stroke-width="1" opacity="0.7">${boardGrid.join('')}</g>
  <rect x="32" y="32" width="1136" height="696" fill="none" stroke="#E8E5DE" />

  <text x="64" y="80" font-family="Consolas, monospace" font-size="15" letter-spacing="3" fill="#222426">AUTOMATION / RELAY ENGINE</text>
  <text x="1136" y="80" text-anchor="end" font-family="Consolas, monospace" font-size="12" letter-spacing="2" fill="#222426">WHATSAPP / UPI / RECEIPTS</text>
  <line x1="64" y1="100" x2="1136" y2="100" stroke="#E8E5DE" />

  ${nodeMarkup}

  <circle cx="600" cy="400" r="92" fill="#FFFFFF" />
  <circle cx="600" cy="400" r="88" fill="none" stroke="#E8E5DE" />
  <circle cx="600" cy="400" r="56" fill="none" stroke="#1E5A48" />
  <circle cx="600" cy="400" r="10" fill="#222426" />
  <text x="600" y="520" text-anchor="middle" font-family="Consolas, monospace" font-size="13" letter-spacing="2" fill="#222426">RELAY SYNC</text>
  <text x="600" y="540" text-anchor="middle" font-family="Consolas, monospace" font-size="9.5" letter-spacing="1.5" fill="#222426" opacity="0.45">ONE SOURCE OF TRUTH</text>

  <text x="64" y="700" font-family="Consolas, monospace" font-size="10" letter-spacing="1.5" fill="#222426" opacity="0.4">INQUIRY → ORDER → INVOICE → PAYMENT</text>
  <text x="1136" y="700" text-anchor="end" font-family="Consolas, monospace" font-size="10" letter-spacing="1.5" fill="#222426">RELAY.OPS</text>
</svg>`

await sharp(Buffer.from(flowNodes)).png().toFile('public/images/automation.png')

const curveValues = [18, 26, 35, 43, 56, 62, 74, 86]
const volumeValues = [24, 30, 36, 44, 52, 58, 68, 78]
const chart = { x: 120, y: 180, w: 960, h: 400 }
const stepX = chart.w / (curveValues.length - 1)
const point = (value, index) => [
  chart.x + index * stepX,
  chart.y + chart.h - (value / 100) * chart.h,
]

const curvePoints = curveValues.map((value, index) => point(value, index).join(',')).join(' ')
const volumeBars = volumeValues
  .map((value, index) => {
    const [x] = point(value, index)
    const height = (value / 100) * chart.h
    return `<rect x="${x - 26}" y="${chart.y + chart.h - height}" width="52" height="${height}" fill="#E8E5DE" />`
  })
  .join('')
const curveDots = curveValues
  .map((value, index) => {
    const [x, y] = point(value, index)
    return `<circle cx="${x}" cy="${y}" r="4" fill="#FFFFFF" stroke="#1E5A48" stroke-width="2" />`
  })
  .join('')
const chartGrid = [0, 25, 50, 75, 100]
  .map((tick) => {
    const y = chart.y + chart.h - (tick / 100) * chart.h
    return `<line x1="${chart.x}" y1="${y}" x2="${chart.x + chart.w}" y2="${y}" stroke="#E8E5DE" />
      <text x="${chart.x - 16}" y="${y + 4}" text-anchor="end" font-family="Consolas, monospace" font-size="10" fill="#222426" opacity="0.45">${tick}</text>`
  })
  .join('')
const monthLabels = curveValues
  .map((_, index) => {
    const [x] = point(0, index)
    return `<text x="${x}" y="${chart.y + chart.h + 24}" text-anchor="middle" font-family="Consolas, monospace" font-size="10" letter-spacing="1.5" fill="#222426" opacity="0.45">M${index + 1}</text>`
  })
  .join('')

const profitCurve = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="760" viewBox="0 0 1200 760">
  <rect width="1200" height="760" fill="#FFFFFF" />
  <g stroke="#E8E5DE" stroke-width="1" opacity="0.7">${boardGrid.join('')}</g>
  <rect x="32" y="32" width="1136" height="696" fill="none" stroke="#E8E5DE" />

  <text x="64" y="80" font-family="Consolas, monospace" font-size="15" letter-spacing="3" fill="#222426">PROFIT &amp; CONVERSION / MODEL</text>
  <text x="1136" y="80" text-anchor="end" font-family="Consolas, monospace" font-size="12" letter-spacing="2" fill="#1E5A48">CASH SURFACED / 65% RECOVERY</text>
  <line x1="64" y1="100" x2="1136" y2="100" stroke="#E8E5DE" />

  <text x="120" y="146" font-family="Consolas, monospace" font-size="11" letter-spacing="2" fill="#222426" opacity="0.5">MONTHLY CASH SURFACED (₹)</text>
  <text x="1080" y="146" text-anchor="end" font-family="Consolas, monospace" font-size="11" letter-spacing="2" fill="#1E5A48">RECOVERY CURVE</text>

  ${chartGrid}
  <line x1="${chart.x}" y1="${chart.y + chart.h}" x2="${chart.x + chart.w}" y2="${chart.y + chart.h}" stroke="#222426" opacity="0.25" />
  ${volumeBars}
  <polyline points="${curvePoints}" fill="none" stroke="#1E5A48" stroke-width="2.5" />
  ${curveDots}
  ${monthLabels}

  <g transform="translate(120, 660)">
    <rect x="0" y="-9" width="10" height="10" fill="#E8E5DE" />
    <text x="18" y="0" font-family="Consolas, monospace" font-size="10" letter-spacing="1.5" fill="#222426" opacity="0.6">ORDER VOLUME</text>
    <line x1="170" y1="-4" x2="196" y2="-4" stroke="#1E5A48" stroke-width="2.5" />
    <text x="206" y="0" font-family="Consolas, monospace" font-size="10" letter-spacing="1.5" fill="#222426" opacity="0.6">CASH SURFACED</text>
    <text x="420" y="0" font-family="Consolas, monospace" font-size="10" letter-spacing="1.5" fill="#222426" opacity="0.6">LEAK / DELAY INPUT → RECOVERY OUTPUT</text>
  </g>

  <text x="64" y="700" font-family="Consolas, monospace" font-size="10" letter-spacing="1.5" fill="#222426" opacity="0.4">INDICATIVE MODEL / NOT A GUARANTEE</text>
  <text x="1136" y="700" text-anchor="end" font-family="Consolas, monospace" font-size="10" letter-spacing="1.5" fill="#222426">RELAY.OPS</text>
</svg>`

// The profits visual was retired in favour of the reactive calculator chart.

const acquisitionStages = [
  { x: 72, title: 'INQUIRY', note: 'WhatsApp / web / shop', glyph: 'chat' },
  { x: 352, title: 'QUOTE', note: 'lines, tax, terms', glyph: 'doc' },
  { x: 632, title: 'PAYMENT LINK', note: 'UPI intent generated', glyph: 'link' },
  { x: 912, title: 'CONFIRMED', note: 'stock reserved', glyph: 'check' },
]

const acquisitionGlyphs = {
  chat: `<rect x="0" y="0" width="52" height="36" rx="6" fill="none" stroke="#222426" stroke-width="1.5" />
    <circle cx="16" cy="18" r="2" fill="#1E5A48" />
    <circle cx="26" cy="18" r="2" fill="#1E5A48" />
    <circle cx="36" cy="18" r="2" fill="#1E5A48" />
    <path d="M12 36L8 46L24 36" fill="none" stroke="#222426" stroke-width="1.5" />`,
  doc: `<rect x="0" y="0" width="44" height="52" fill="none" stroke="#222426" stroke-width="1.5" />
    <path d="M10 14H34M10 24H34M10 34H26" stroke="#222426" stroke-width="1.5" />
    <path d="M33 41L43 51" stroke="#1E5A48" stroke-width="1.5" />`,
  link: `<rect x="0" y="8" width="34" height="22" rx="11" fill="none" stroke="#222426" stroke-width="1.5" />
    <rect x="18" y="20" width="34" height="22" rx="11" fill="none" stroke="#1E5A48" stroke-width="1.5" />`,
  check: `<circle cx="26" cy="26" r="24" fill="none" stroke="#1E5A48" stroke-width="1.5" />
    <path d="M14 27L23 36L39 18" fill="none" stroke="#1E5A48" stroke-width="2" />`,
}

const acquisitionNodes = acquisitionStages
  .map((stage, index) => {
    const centerY = 360
    return `
      <rect x="${stage.x}" y="280" width="220" height="160" fill="#FFFFFF" stroke="#E8E5DE" />
      <g transform="translate(${stage.x + 84}, 318)">${acquisitionGlyphs[stage.glyph]}</g>
      <text x="${stage.x + 20}" y="408" font-family="Consolas, monospace" font-size="12" letter-spacing="2" fill="#222426">${stage.title}</text>
      <text x="${stage.x + 20}" y="426" font-family="Consolas, monospace" font-size="9.5" letter-spacing="1" fill="#222426" opacity="0.45">${esc(stage.note)}</text>
      ${
        index < acquisitionStages.length - 1
          ? `<line x1="${stage.x + 220}" y1="${centerY}" x2="${stage.x + 280}" y2="${centerY}" stroke="#E8E5DE" /><circle cx="${stage.x + 250}" cy="${centerY}" r="3" fill="#1E5A48" />`
          : ''
      }`
  })
  .join('')

const acquisition = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="760" viewBox="0 0 1200 760">
  <rect width="1200" height="760" fill="#FFFFFF" />
  <g stroke="#E8E5DE" stroke-width="1" opacity="0.7">${boardGrid.join('')}</g>
  <rect x="32" y="32" width="1136" height="696" fill="none" stroke="#E8E5DE" />

  <text x="64" y="80" font-family="Consolas, monospace" font-size="15" letter-spacing="3" fill="#222426">ACQUISITION / INQUIRY TO ORDER</text>
  <text x="1136" y="80" text-anchor="end" font-family="Consolas, monospace" font-size="12" letter-spacing="2" fill="#1E5A48">RESPONSE SPEED</text>
  <line x1="64" y1="100" x2="1136" y2="100" stroke="#E8E5DE" />

  <text x="64" y="180" font-family="Segoe UI, Arial, sans-serif" font-size="28" fill="#191B1D">Every inquiry gets an answer, a quote and a payment link.</text>
  <text x="64" y="212" font-family="Consolas, monospace" font-size="11" letter-spacing="2" fill="#222426" opacity="0.5">MANUAL HANDOFFS REMOVED FROM THE CONVERSION PATH</text>

  ${acquisitionNodes}

  <text x="64" y="700" font-family="Consolas, monospace" font-size="10" letter-spacing="1.5" fill="#222426" opacity="0.4">INQUIRY → QUOTE → PAYMENT LINK → CONFIRMED ORDER</text>
  <text x="1136" y="700" text-anchor="end" font-family="Consolas, monospace" font-size="10" letter-spacing="1.5" fill="#222426">RELAY.OPS</text>
</svg>`

await sharp(Buffer.from(acquisition)).png().toFile('public/images/acquisition.png')

console.log('Generated favicon, OG image, automation and acquisition visuals')
