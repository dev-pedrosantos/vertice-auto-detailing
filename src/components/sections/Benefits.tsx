import { Crosshair, Gem, ShieldCheck, Sparkles } from 'lucide-react'
import { business } from '@/config/business'
import { useReveal } from '@/hooks/useReveal'

const icons = [Sparkles, ShieldCheck, Crosshair, Gem]

export function Benefits() {
  const ref = useReveal()

  if (!business.features.benefits) return null

  return (
    <section className="border-y border-white/5 bg-surface" aria-label="Diferenciais">
      <div
        ref={ref}
        className="reveal mx-auto grid max-w-7xl gap-0 px-5 md:grid-cols-4 md:px-8 lg:px-10"
      >
        {business.benefits.map((benefit, index) => {
          const Icon = icons[index] ?? Sparkles
          return (
            <div
              key={benefit.title}
              className="flex gap-4 border-b border-white/5 py-8 last:border-b-0 md:border-b-0 md:border-r md:border-white/5 md:px-6 md:py-10 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <Icon className="mt-1 shrink-0 text-champagne" size={18} strokeWidth={1.5} />
              <div>
                <p className="font-display text-lg text-white">{benefit.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{benefit.description}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
