import { business } from '@/config/business'
import { Button } from '@/components/ui/Button'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'

export function Services() {
  const headerRef = useReveal<HTMLDivElement>()

  if (!business.features.services) return null

  return (
    <section id="servicos" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div ref={headerRef} className="reveal mb-16 max-w-3xl md:mb-20">
          <p className="text-[11px] uppercase tracking-[0.32em] text-champagne">Serviços</p>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,5vw,4.4rem)] font-medium leading-[0.95] text-white">
            Muito além de uma lavagem.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted md:text-base">
            Soluções especializadas para preservar, proteger e valorizar cada detalhe do seu veículo.
          </p>
        </div>

        <div className="space-y-16 md:space-y-24">
          {business.services.map((service, index) => (
            <ServiceRow key={service.id} service={service} reverse={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceRow({
  service,
  reverse,
}: {
  service: (typeof business.services)[number]
  reverse: boolean
}) {
  const ref = useReveal<HTMLElement>() // article

  return (
    <article
      ref={ref}
      className={cn(
        'reveal grid items-center gap-8 md:grid-cols-12 md:gap-10',
        reverse && 'md:[&>*:first-child]:order-2',
      )}
    >
      <div className="group overflow-hidden bg-graphite md:col-span-7">
        <img
          src={service.image}
          alt={service.title}
          className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>
      <div className="md:col-span-5">
        <p className="text-xs tracking-[0.28em] text-champagne">{service.number}</p>
        <h3 className="mt-4 font-display text-3xl text-white md:text-4xl">{service.title}</h3>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted md:text-base">
          {service.description}
        </p>
        <Button href="#contato" variant="ghost" className="mt-8">
          Solicitar orçamento
        </Button>
      </div>
    </article>
  )
}
