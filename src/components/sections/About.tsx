import { business } from '@/config/business'
import { Button } from '@/components/ui/Button'
import { useReveal } from '@/hooks/useReveal'

export function About() {
  const ref = useReveal()

  if (!business.features.about) return null

  return (
    <section id="sobre" className="bg-surface py-24 md:py-32">
      <div
        ref={ref}
        className="reveal mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-12 md:gap-14 md:px-8 lg:px-10"
      >
        <div className="overflow-hidden bg-graphite md:col-span-6">
          <img
            src={business.about.image}
            alt="Profissional realizando detalhamento em veículo premium"
            className="aspect-[4/5] w-full object-cover"
            loading="lazy"
          />
        </div>

        <div className="flex flex-col justify-center md:col-span-6">
          <p className="text-[11px] uppercase tracking-[0.32em] text-champagne">A marca</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.8rem)] font-medium leading-[0.95] text-white">
            {business.about.title}
          </h2>
          {business.about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-sm leading-relaxed text-muted md:text-base">
              {paragraph}
            </p>
          ))}

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {business.about.principles.map((principle) => (
              <div key={principle.title} className="border-t border-white/10 pt-4">
                <h3 className="font-display text-xl text-white">{principle.title}</h3>
                <p className="mt-2 text-sm text-muted">{principle.description}</p>
              </div>
            ))}
          </div>

          <Button href="#contato" className="mt-10 w-fit">
            Solicitar orçamento
          </Button>
        </div>
      </div>
    </section>
  )
}
