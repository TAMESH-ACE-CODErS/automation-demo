import type { LeadBrief } from '../types/relay'

export const WHATSAPP_NUMBER = '918000000000'
export const CONTACT_PHONE = '+91 80000 00000'
export const CONTACT_EMAIL = 'hello@relay-ops-demo.example'

const DIRECT_MESSAGE =
  'Hi Relay, I saw the operations & payments demo and want to discuss our workflow.'

export const DIRECT_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DIRECT_MESSAGE)}`

export const DIRECT_EMAIL_URL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Relay workflow discussion')}`

export function buildBrief(brief: LeadBrief): string {
  const name = brief.name.trim() || 'a business owner'
  const type = brief.businessType.trim() || 'business'
  const bottleneck = brief.bottleneck.trim() || 'manual order, stock and payment reconciliation'

  return `Hi Relay, I'm ${name} from a ${type} business. Main bottleneck: ${bottleneck}. I saw the operations & payments demo and would like to discuss our workflow.`
}

export function whatsappBriefUrl(brief: LeadBrief): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildBrief(brief))}`
}
