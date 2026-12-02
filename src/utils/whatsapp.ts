import { business } from '@/config/business'

export type QuoteFormValues = {
  name: string
  vehicle: string
  service: string
  notes: string
}

export function buildQuoteMessage(values: QuoteFormValues) {
  return [
    'Olá! Gostaria de solicitar um orçamento.',
    '',
    `Nome: ${values.name.trim()}`,
    `Veículo: ${values.vehicle.trim()}`,
    `Serviço desejado: ${values.service.trim()}`,
    `Observações: ${values.notes.trim() || 'Nenhuma'}`,
  ].join('\n')
}

export function hasWhatsAppConfigured() {
  return Boolean(business.contact.whatsapp.replace(/\D/g, ''))
}

export function getWhatsAppUrl(message: string) {
  const number = business.contact.whatsapp.replace(/\D/g, '')
  if (!number) return null
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
