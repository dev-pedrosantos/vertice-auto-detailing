import { useState } from 'react'
import { business } from '@/config/business'
import { portfolioItems } from '@/config/portfolio'
import { Lightbox } from '@/components/ui/Lightbox'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'

export function Portfolio() {
  const [index, setIndex] = useState<number | null>(null)
  const ref = useReveal<HTMLDivElement>()

  if (!business.features.portfolio) return null

  const [hero, side, a, b, c, d, e, full] = portfolioItems

  return (
    <section id="portfolio" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div ref={ref} className="reveal mb-12 max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.32em] text-champagne">
            {business.demoMode ? 'Galeria ilustrativa' : 'Portfólio'}
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.8vw,4rem)] font-medium leading-[0.95] text-white">
            Resultados que falam por si.
          </h2>
          {business.demoMode ? (
            <p className="mt-4 max-w-xl text-sm text-muted">
              Seleção fotográfica demonstrativa para direção de arte. Não representa trabalhos de
              clientes reais.
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-4">
          <div className="grid gap-4 md:grid-cols-12 md:h-[420px]">
            <PortfolioCard item={hero} index={0} onOpen={setIndex} className="h-[240px] md:col-span-8 md:h-full" />
            <PortfolioCard item={side} index={1} onOpen={setIndex} className="h-[320px] md:col-span-4 md:h-full" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <PortfolioCard item={a} index={2} onOpen={setIndex} className="aspect-[4/3]" />
            <PortfolioCard item={b} index={3} onOpen={setIndex} className="aspect-[4/3]" />
            <PortfolioCard item={c} index={4} onOpen={setIndex} className="aspect-[4/3] sm:col-span-2 lg:col-span-1" />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <PortfolioCard item={d} index={5} onOpen={setIndex} className="aspect-[16/10]" />
            <PortfolioCard item={e} index={6} onOpen={setIndex} className="aspect-[16/10]" />
          </div>

          <PortfolioCard item={full} index={7} onOpen={setIndex} className="aspect-[21/9] min-h-[200px]" />
        </div>
      </div>

      <Lightbox
        items={portfolioItems}
        index={index}
        onClose={() => setIndex(null)}
        onChange={setIndex}
      />
    </section>
  )
}

function PortfolioCard({
  item,
  index,
  onOpen,
  className,
}: {
  item: (typeof portfolioItems)[number]
  index: number
  onOpen: (index: number) => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      className={cn(
        'group relative isolate overflow-hidden bg-graphite text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne',
        className,
      )}
    >
      <img
        src={item.image}
        alt={item.alt}
        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
      <div className="absolute inset-x-0 bottom-0 z-10 p-4 md:p-5">
        <p className="text-[10px] uppercase tracking-[0.22em] text-champagne">{item.category}</p>
        <p className="font-display text-lg text-white md:text-xl">{item.title}</p>
      </div>
    </button>
  )
}
