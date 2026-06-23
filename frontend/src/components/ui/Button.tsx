import type { ButtonHTMLAttributes } from 'react'
import { twMerge } from 'tailwind-merge'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary'
}

export function Button({ className, variant = 'primary', ...props }: ButtonProps) {
  return (
    <button
      className={twMerge(
        'inline-flex min-h-11 items-center justify-center rounded-md px-4 text-sm font-bold transition',
        variant === 'primary' ? 'bg-ink text-white hover:bg-ink/85' : 'border border-ink/15 bg-white text-ink hover:bg-ink/5',
        className,
      )}
      {...props}
    />
  )
}
