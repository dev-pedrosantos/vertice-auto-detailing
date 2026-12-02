import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

type LightboxItem = {
  title: string
  category: string
  image: string
  alt: string
}

type LightboxProps = {
  items: readonly LightboxItem[]
  index: number | null
  onClose: () => void
  onChange: (index: number) => void
}

export function Lightbox({ items, index, onClose, onChange }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const open = index !== null
  const item = index !== null ? items[index] : null

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (index === null) return
      if (event.key === 'ArrowRight') onChange((index + 1) % items.length)
      if (event.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length)
    }

    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
      previous?.focus()
    }
  }, [open, index, items.length, onClose, onChange])

  if (!open || !item) return null

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/92 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        className="absolute right-4 top-4 border border-white/20 p-2 text-white"
        aria-label="Fechar galeria"
        onClick={onClose}
      >
        <X size={18} />
      </button>

      <button
        type="button"
        className="absolute left-3 top-1/2 -translate-y-1/2 border border-white/20 p-2 text-white md:left-6"
        aria-label="Imagem anterior"
        onClick={(event) => {
          event.stopPropagation()
          if (index !== null) onChange((index - 1 + items.length) % items.length)
        }}
      >
        <ChevronLeft size={18} />
      </button>

      <figure className="max-h-[85svh] max-w-5xl" onClick={(event) => event.stopPropagation()}>
        <img src={item.image} alt={item.alt} className="max-h-[75svh] w-full object-contain" />
        <figcaption className="mt-4 text-center">
          <p className="font-display text-xl text-white">{item.title}</p>
          <p className="text-xs uppercase tracking-[0.22em] text-muted">{item.category}</p>
        </figcaption>
      </figure>

      <button
        type="button"
        className="absolute right-3 top-1/2 -translate-y-1/2 border border-white/20 p-2 text-white md:right-6"
        aria-label="Próxima imagem"
        onClick={(event) => {
          event.stopPropagation()
          if (index !== null) onChange((index + 1) % items.length)
        }}
      >
        <ChevronRight size={18} />
      </button>
    </div>
  )
}
