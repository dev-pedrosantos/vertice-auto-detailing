import { business } from '@/config/business'

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:px-8 lg:px-10">
        <div className="md:col-span-5">
          <p className="font-display text-2xl tracking-[0.28em] text-white">{business.shortName}</p>
          <p className="mt-4 max-w-sm text-sm text-muted">{business.slogan}</p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
            Estética automotiva premium com foco em precisão, proteção e valorização do seu veículo.
          </p>
        </div>

        <div className="md:col-span-2">
          <p className="text-[11px] uppercase tracking-[0.22em] text-muted">Navegação</p>
          <ul className="mt-4 space-y-2">
            {business.navigation.map((item) => (
              <li key={item.id}>
                <a href={item.href} className="text-sm text-white/80 hover:text-champagne">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="text-[11px] uppercase tracking-[0.22em] text-muted">Serviços</p>
          <ul className="mt-4 space-y-2">
            {business.services.slice(0, 4).map((service) => (
              <li key={service.id} className="text-sm text-white/80">
                {service.title}
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="text-[11px] uppercase tracking-[0.22em] text-muted">Contato</p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>{business.contact.email}</li>
            <li>{business.contact.hours}</li>
            {business.contact.instagram ? (
              <li>
                <a href={business.contact.instagram} className="hover:text-champagne">
                  Instagram
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-xs text-muted md:flex-row md:items-center md:justify-between md:px-8 lg:px-10">
          <p>
            {business.demoMode
              ? `Projeto demonstrativo da ${business.agency.name}. Domínio previsto: ${business.domain}`
              : business.name}
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#privacidade" className="hover:text-champagne">
              Política de privacidade
            </a>
            <a
              href={business.agency.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-champagne"
            >
              {business.agency.signature}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
