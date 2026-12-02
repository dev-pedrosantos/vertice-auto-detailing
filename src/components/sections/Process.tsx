import { business } from '@/config/business'
import { useReveal } from '@/hooks/useReveal'

export function Process() {
  const ref = useReveal()

  if (!business.features.process) return null

  return (
    <section className="bg-surface py-24 md:py-32">
      <div ref={ref} className="reveal mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="mb-14 max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.32em] text-champagne">Processo</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.8rem)] font-medium leading-[0.95] text-white">
            Seu veículo em boas mãos.
          </h2>
        </div>

        <ol className="grid gap-10 md:grid-cols-4">
          {business.process.map((step, index) => (
            <li key={step.number} className="relative border-t border-white/10 pt-6">
              <span className="font-display text-5xl text-champagne/80 md:text-6xl">
                {step.number}
              </span>
              <h3 className="mt-5 font-display text-2xl text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{step.description}</p>
              {index < business.process.length - 1 ? (
                <span className="absolute right-0 top-6 hidden h-px w-8 bg-champagne/40 md:block" />
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
