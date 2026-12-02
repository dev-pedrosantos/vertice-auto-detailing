import { business } from '@/config/business'
import { Button } from '@/components/ui/Button'
import { useReveal } from '@/hooks/useReveal'

export function CallToAction() {
  const ref = useReveal()

  if (!business.features.impactCta) return null

  return (
    <section className="relative overflow-hidden py-28 md:py-36">
      <img
        src="/images/cta/impact.jpg"
        alt="Veículo esportivo preto em composição de alto impacto"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-background/75" />
      <div
        ref={ref}
        className="reveal relative z-10 mx-auto max-w-7xl px-5 text-center md:px-8 lg:px-10"
      >
        <h2 className="font-display text-[clamp(2.4rem,7vw,5.5rem)] font-medium leading-[0.92] text-white">
          Não é apenas estética.
          <br />
          <span className="text-champagne">É excelência.</span>
        </h2>
        <Button href="#contato" className="mt-10">
          Transforme seu veículo.
        </Button>
      </div>
    </section>
  )
}
