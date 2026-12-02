import { cn } from '@/utils/cn'

type ButtonProps = {
  href?: string
  children: React.ReactNode
  variant?: 'primary' | 'ghost'
  className?: string
  type?: 'button' | 'submit'
  onClick?: () => void
}

export function Button({
  href,
  children,
  variant = 'primary',
  className,
  type = 'button',
  onClick,
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center px-5 py-3 font-display text-sm tracking-wide transition duration-300',
    variant === 'primary' && 'bg-champagne text-background hover:bg-[#d4b57d]',
    variant === 'ghost' &&
      'border border-white/20 text-white hover:border-champagne/60 hover:text-champagne',
    className,
  )

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  )
}
