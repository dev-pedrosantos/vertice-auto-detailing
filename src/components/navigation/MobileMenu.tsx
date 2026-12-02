import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { business } from '@/config/business'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'

type MobileMenuProps = {
  open: boolean
  onClose: () => void
  activeId: string
}

export function MobileMenu({ open, onClose, activeId }: MobileMenuProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      previous?.focus()
    }
  }, [open, onClose])

  return (
    <div
      className={cn(
        'fixed inset-0 z-[70] bg-background transition duration-500 md:hidden',
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none invisible opacity-0',
      )}
      aria-hidden={!open}
      inert={!open ? true : undefined}
    >
      <div className="flex h-full flex-col px-6 pb-10 pt-6">
        <div className="flex items-center justify-between">
          <span className="font-display text-lg tracking-[0.28em]">{business.shortName}</span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="border border-white/15 p-2"
            aria-label="Fechar menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="mt-16 flex flex-1 flex-col gap-6" aria-label="Menu mobile">
          {business.navigation.map((item, index) => (
            <a
              key={item.id}
              href={item.href}
              onClick={onClose}
              className={cn(
                'font-display text-4xl tracking-tight transition',
                activeId === item.id ? 'text-champagne' : 'text-white',
              )}
            >
              <span className="mr-3 text-xs tracking-[0.22em] text-muted">
                {String(index + 1).padStart(2, '0')}
              </span>
              {item.label}
            </a>
          ))}
        </nav>

        <Button href="#contato" onClick={onClose} className="w-full">
          Solicitar orçamento
        </Button>
      </div>
    </div>
  )
}
