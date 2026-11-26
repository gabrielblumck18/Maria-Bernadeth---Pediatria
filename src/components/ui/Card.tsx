import * as React from 'react'
import { cn } from '@/lib/utils'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  hoverable?: boolean
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(function Card(
  { className, children, hoverable = false, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        'rounded-2xl bg-white shadow-sm border border-neutral-100 p-6',
        hoverable && [
          'transition-all duration-300 ease-out',
          'hover:-translate-y-1 hover:shadow-md hover:border-[var(--color-primary)]/20',
        ],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
})

Card.displayName = 'Card'

// ── Sub-components ──────────────────────────────────────────────────────────

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(function CardHeader(
  { className, children, ...props },
  ref
) {
  return (
    <div ref={ref} className={cn('mb-4', className)} {...props}>
      {children}
    </div>
  )
})
CardHeader.displayName = 'CardHeader'

interface CardBodyProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

const CardBody = React.forwardRef<HTMLDivElement, CardBodyProps>(function CardBody(
  { className, children, ...props },
  ref
) {
  return (
    <div ref={ref} className={cn('', className)} {...props}>
      {children}
    </div>
  )
})
CardBody.displayName = 'CardBody'

interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(function CardFooter(
  { className, children, ...props },
  ref
) {
  return (
    <div ref={ref} className={cn('mt-4 pt-4 border-t border-neutral-100', className)} {...props}>
      {children}
    </div>
  )
})
CardFooter.displayName = 'CardFooter'

export { Card, CardHeader, CardBody, CardFooter }
export type { CardProps }
