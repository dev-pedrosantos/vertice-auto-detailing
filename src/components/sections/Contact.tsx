import { useMemo, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { business } from '@/config/business'
import { Button } from '@/components/ui/Button'
import { useReveal } from '@/hooks/useReveal'
import {
  buildQuoteMessage,
  getWhatsAppUrl,
  hasWhatsAppConfigured,
  type QuoteFormValues,
} from '@/utils/whatsapp'
import { cn } from '@/utils/cn'

const initial: QuoteFormValues = {
  name: '',
  vehicle: '',
  service: business.services[0]?.title ?? '',
  notes: '',
}

export function Contact() {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof QuoteFormValues, string>>>({})
  const [preview, setPreview] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const ref = useReveal()
  const whatsappReady = useMemo(() => hasWhatsAppConfigured(), [])

  if (!business.features.contactForm) return null

  const validate = () => {
    const next: Partial<Record<keyof QuoteFormValues, string>> = {}
    if (!values.name.trim()) next.name = 'Informe seu nome.'
    if (!values.vehicle.trim()) next.vehicle = 'Informe marca e modelo.'
    if (!values.service.trim()) next.service = 'Selecione um serviço.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!validate()) return
    const message = buildQuoteMessage(values)
    const url = getWhatsAppUrl(message)
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer')
      return
    }
    setPreview(message)
  }

  const copyPreview = async () => {
    if (!preview) return
    await navigator.clipboard.writeText(preview)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <section id="contato" className="relative overflow-hidden bg-surface py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,rgba(201,166,107,0.1),transparent_45%)]" />
      <div
        ref={ref}
        className="reveal relative mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-12 md:px-8 lg:px-10"
      >
        <div className="md:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.32em] text-champagne">Orçamento</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.8rem)] font-medium leading-[0.95] text-white">
            Seu carro merece esse cuidado.
          </h2>
          <p className="mt-4 max-w-md text-sm text-muted md:text-base">
            Solicite um orçamento personalizado e descubra o tratamento ideal para seu veículo.
          </p>
          <ul className="mt-8 space-y-2 text-sm text-muted">
            <li>{business.contact.email}</li>
            <li>{business.contact.hours}</li>
          </ul>
        </div>

        <form onSubmit={onSubmit} className="space-y-5 md:col-span-7" noValidate>
          <Field label="Nome" htmlFor="name" error={errors.name}>
            <input
              id="name"
              name="name"
              autoComplete="name"
              value={values.name}
              onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
              className={inputClass(Boolean(errors.name))}
            />
          </Field>

          <Field label="Marca e modelo do veículo" htmlFor="vehicle" error={errors.vehicle}>
            <input
              id="vehicle"
              name="vehicle"
              value={values.vehicle}
              onChange={(e) => setValues((v) => ({ ...v, vehicle: e.target.value }))}
              className={inputClass(Boolean(errors.vehicle))}
            />
          </Field>

          <Field label="Serviço desejado" htmlFor="service" error={errors.service}>
            <select
              id="service"
              name="service"
              value={values.service}
              onChange={(e) => setValues((v) => ({ ...v, service: e.target.value }))}
              className={inputClass(Boolean(errors.service))}
            >
              {business.services.map((service) => (
                <option key={service.id} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Observações (opcional)" htmlFor="notes">
            <textarea
              id="notes"
              name="notes"
              rows={4}
              value={values.notes}
              onChange={(e) => setValues((v) => ({ ...v, notes: e.target.value }))}
              className={inputClass(false)}
            />
          </Field>

          <Button type="submit" className="w-full sm:w-auto">
            {whatsappReady ? 'Enviar no WhatsApp' : 'Gerar mensagem de orçamento'}
          </Button>

          {!whatsappReady ? (
            <p className="text-xs text-muted">
              WhatsApp não configurado neste demo. A mensagem será exibida para cópia.
            </p>
          ) : null}

          {preview ? (
            <div className="border border-white/10 bg-graphite p-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-[11px] uppercase tracking-[0.2em] text-champagne">
                  Prévia da mensagem
                </p>
                <button
                  type="button"
                  onClick={copyPreview}
                  className="inline-flex items-center gap-2 text-[11px] text-white"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Copiado' : 'Copiar'}
                </button>
              </div>
              <pre className="whitespace-pre-wrap text-xs leading-relaxed text-muted">{preview}</pre>
            </div>
          ) : null}
        </form>
      </div>
    </section>
  )
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string
  htmlFor: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-[11px] tracking-[0.2em] text-muted">
        {label}
      </label>
      {children}
      {error ? <p className="mt-2 text-xs text-[#d4a373]">{error}</p> : null}
    </div>
  )
}

function inputClass(hasError: boolean) {
  return cn(
    'w-full border bg-transparent px-4 py-3 text-sm text-white outline-none transition focus:border-champagne/60',
    hasError ? 'border-[#d4a373]/70' : 'border-white/15',
  )
}
