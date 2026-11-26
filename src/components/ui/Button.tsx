'use client'

import * as React from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonBaseProps {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  disabled?: boolean
  'aria-label'?: string
  children: React.ReactNode
}

interface ButtonAsButtonProps extends ButtonBaseProps {
  href?: undefined
  onClick?: React.MouseEventHandler<HTMLButtonElement>
}

interface ButtonAsLinkProps extends ButtonBaseProps {
  href: string
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
}

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    'bg-[var(--color-accent)] text-white',
    'hover:bg-[#b3742e] active:bg-[#9e6428]',
    'focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed',
  ].join(' '),
  secondary: [
    'border-2 border-[var(--color-primary)] text-[var(--color-primary)] bg-transparent',
    'hover:bg-[var(--color-primary)] hover:text-white active:bg-[#4a6a5b]',
    'focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed',
  ].join(' '),
  ghost: [
    'bg-transparent text-[var(--color-primary)]',
    'hover:bg-[var(--color-primary)]/10 active:bg-[var(--color-primary)]/20',
    'focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed',
  ].join(' '),
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm rounded-lg gap-1.5',
  md: 'px-6 py-3 text-base rounded-xl gap-2',
  lg: 'px-8 py-4 text-lg rounded-xl gap-2.5',
}

const baseStyles =
  'inline-flex items-center justify-center font-medium transition-all duration-200 select-none outline-none'

const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button(props, ref) {
    const { variant = 'primary', size = 'md', className, disabled, children, ...rest } = props

    const classes = cn(baseStyles, variantStyles[variant], sizeStyles[size], className)

    if ('href' in props && props.href !== undefined) {
      const { href, onClick, 'aria-label': ariaLabel } = props as ButtonAsLinkProps
      return (
        <Link
          href={href}
          ref={ref as React.ForwardedRef<HTMLAnchorElement>}
          onClick={onClick}
          aria-label={ariaLabel}
          aria-disabled={disabled}
          className={cn(classes, disabled && 'pointer-events-none opacity-50')}
        >
          {children}
        </Link>
      )
    }

    const { onClick, 'aria-label': ariaLabel } = rest as ButtonAsButtonProps
    return (
      <button
        ref={ref as React.ForwardedRef<HTMLButtonElement>}
        type="button"
        disabled={disabled}
        onClick={onClick}
        aria-label={ariaLabel}
        className={classes}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export { Button }
export type { ButtonProps, ButtonVariant, ButtonSize }
