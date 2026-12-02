import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { business } from '@/config/business'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const ref = useReveal()

  if (!business.features.faq) return null

  return (
    <section className="bg-background py-24 md:py-32">
      <div
        ref={ref}
        className="reveal mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-12 md:px-8 lg:px-10"
      >
        <div className="md:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.32em] text-champagne">Dúvidas</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[0.95] text-white">
            Perguntas frequentes.
          </h2>
          <p className="mt-4 max-w-sm text-sm text-muted">
            Respostas objetivas. O tratamento adequado depende da avaliação do veículo.
          </p>
        </div>

        <div className="md:col-span-7">
          <div className="divide-y divide-white/10 border-y border-white/10">
            {business.faq.map((item, index) => {
              const open = openIndex === index
              return (
                <div key={item.question}>
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                      aria-expanded={open}
                      onClick={() => setOpenIndex(open ? null : index)}
                    >
                      <span className="font-display text-lg text-white md:text-xl">
                        {item.question}
                      </span>
                      <span className="text-champagne">
                        {open ? <Minus size={18} /> : <Plus size={18} />}
                      </span>
                    </button>
                  </h3>
                  <div
                    className={cn(
                      'grid transition-all duration-300',
                      open ? 'grid-rows-[1fr] pb-5 opacity-100' : 'grid-rows-[0fr] opacity-0',
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl text-sm leading-relaxed text-muted">{item.answer}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
