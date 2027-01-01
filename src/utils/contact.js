import { siteConfig } from '../data/siteConfig'

export function getWhatsAppUrl(message) {
  const text = encodeURIComponent(message)
  return `https://wa.me/${siteConfig.phones.whatsappDigits}?text=${text}`
}

export function getPropertyWhatsAppUrl(propertyTitle) {
  return getWhatsAppUrl(
    `Hello N.S. Enterprises, I would like to enquire about "${propertyTitle}". Please share details and site visit availability.`
  )
}

export function validateIndianPhone(value) {
  const digits = value.replace(/\D/g, '')
  const normalized = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits
  return /^[6-9]\d{9}$/.test(normalized)
}

export function formatEnquiryWhatsAppMessage({ name, phone, interest, message }) {
  const lines = [
    'Hello N.S. Enterprises,',
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    `Property / Interest: ${interest || 'General Enquiry'}`,
  ]
  if (message && message.trim()) {
    lines.push(`Message: ${message.trim()}`)
  }
  return lines.join('\n')
}
