import type { LeadBrief } from '../types/ledger'

export const WHATSAPP_NUMBER = '917020536632'
export const CONTACT_EMAIL = 'tameshbhave1@gmail.com'
export const CONTACT_PHONE_DISPLAY = '+91 70205 36632'

export const DIRECT_WHATSAPP_URL =
  'https://wa.me/917020536632?text=Hi%20Tamesh%20%26%20Pratham%2C%20I%20saw%20the%20Relay%20automation%20%26%20payment%20demo%20and%20want%20to%20discuss%20our%20workflow.'

export const DIRECT_EMAIL_URL = `mailto:${CONTACT_EMAIL}?subject=Relay%20workflow%20discussion`

export function buildBrief(brief: LeadBrief): string {
  const name = brief.name.trim() || 'a business owner'
  const type = brief.businessType.trim() || 'business'
  const bottleneck = brief.bottleneck.trim() || 'manual order, stock and payment reconciliation'

  return `Hi Tamesh & Pratham, I'm ${name} from a ${type} business. Primary bottleneck: ${bottleneck}. I saw the Relay automation & payment demo and want to discuss our workflow.`
}

export function whatsappBriefUrl(brief: LeadBrief): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildBrief(brief))}`
}
