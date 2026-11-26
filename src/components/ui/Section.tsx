import * as React from 'react'
import { cn } from '@/lib/utils'

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string
  className?: string
  'aria-label'?: string
  children: React.ReactNode
}

const Section = React.forwardRef<HTMLElement, SectionProps>(function Section(
  { id, className, 'aria-label': ariaLabel, children, ...props },
  ref
) {
  return (
    <section
      ref={ref}
      id={id}
      aria-label={ariaLabel}
      className={cn('py-16 sm:py-20 lg:py-24', className)}
      {...props}
    >
      {children}
    </section>
  )
})

Section.displayName = 'Section'

export { Section }
export type { SectionProps }
