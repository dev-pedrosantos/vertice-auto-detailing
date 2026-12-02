import { useEffect, useState } from 'react'
import { Menu } from 'lucide-react'
import { business } from '@/config/business'
import { MobileMenu } from '@/components/navigation/MobileMenu'
import { useActiveSection } from '@/hooks/useActiveSection'
import { cn } from '@/utils/cn'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useActiveSection()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[90] focus:bg-champagne focus:px-3 focus:py-2 focus:text-background"
      >
        Ir para o conteúdo
      </a>

      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled ? 'border-b border-white/5 bg-background/90 backdrop-blur-md' : 'bg-transparent',
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-[4.5rem] md:px-8 lg:px-10">
          <a
            href="#inicio"
            className="font-display text-sm tracking-[0.32em] text-white md:text-base"
            aria-label={`${business.name} — início`}
          >
            {business.shortName}
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
            {business.navigation.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={cn(
                  'relative text-[11px] uppercase tracking-[0.22em] transition',
                  activeId === item.id ? 'text-champagne' : 'text-muted hover:text-white',
                )}
              >
                {item.label}
                <span
                  className={cn(
                    'absolute -bottom-2 left-0 h-px bg-champagne transition-all duration-300',
                    activeId === item.id ? 'w-full' : 'w-0',
                  )}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contato"
              className="hidden bg-champagne px-4 py-2 font-display text-xs tracking-wide text-background transition hover:bg-[#d4b57d] md:inline-flex"
            >
              Solicitar orçamento
            </a>
            <button
              type="button"
              className="border border-white/15 p-2 text-white lg:hidden"
              aria-label="Abrir menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} activeId={activeId} />
    </>
  )
}
