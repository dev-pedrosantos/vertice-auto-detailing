import { business } from '@/config/business'
import { Button } from '@/components/ui/Button'

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-[100svh] overflow-hidden bg-background">
      <div className="absolute inset-0">
        <img
          src="/images/hero/hero-main.jpg"
          alt="Carro esportivo preto premium em composição cinematográfica"
          className="h-full w-full object-cover object-[62%_center] md:object-center"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/75 to-background/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-24 pt-28 md:px-8 md:pb-24 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.32em] text-champagne">
            Estética automotiva premium
          </p>
          <div className="mt-4 h-px w-16 bg-champagne/70 md:mt-5" />
          <h1 className="mt-5 font-display text-[clamp(2.4rem,8.5vw,6.5rem)] font-medium leading-[0.92] tracking-tight text-white md:mt-6">
            A perfeição
            <br />
            está nos{' '}
            <span className="text-champagne">detalhes</span>.
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted md:mt-6 md:text-base">
            {business.tagline}
          </p>
          <div className="mt-7 flex flex-wrap gap-3 md:mt-8">
            <Button href="#contato">Solicitar orçamento</Button>
            <Button href="#servicos" variant="ghost">
              Explorar serviços
            </Button>
          </div>
        </div>

        <div className="mt-10 flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-muted md:mt-14">
          <span className="h-8 w-px bg-champagne/70 md:h-10" />
          Role para descobrir
        </div>
      </div>
    </section>
  )
}
