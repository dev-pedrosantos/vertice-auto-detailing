import { MessageCircle } from 'lucide-react'
import { business } from '@/config/business'
import { getWhatsAppUrl, hasWhatsAppConfigured } from '@/utils/whatsapp'

export function WhatsAppButton() {
  const configured = hasWhatsAppConfigured()
  const href = configured
    ? getWhatsAppUrl('Olá! Gostaria de solicitar um orçamento.')
    : '#contato'

  return (
    <a
      href={href || '#contato'}
      target={configured ? '_blank' : undefined}
      rel={configured ? 'noopener noreferrer' : undefined}
      className="fixed bottom-5 right-4 z-50 inline-flex items-center gap-2 border border-champagne/40 bg-background/90 px-3 py-3 text-champagne backdrop-blur-sm transition hover:border-champagne hover:bg-background md:bottom-8 md:right-8"
      aria-label={
        configured
          ? `Abrir WhatsApp de ${business.shortName}`
          : 'Ir para o formulário de orçamento'
      }
    >
      <MessageCircle size={18} />
      <span className="hidden text-[10px] uppercase tracking-[0.2em] sm:inline">Orçamento</span>
    </a>
  )
}
