import * as React from 'react'
import { cn } from '@/lib/utils'

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType
  children: React.ReactNode
}

const Container = React.forwardRef<HTMLDivElement, ContainerProps>(function Container(
  { as: Tag = 'div', className, children, ...props },
  ref
) {
  return (
    <Tag
      ref={ref}
      className={cn('mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8', className)}
      {...props}
    >
      {children}
    </Tag>
  )
})

Container.displayName = 'Container'

export { Container }
export type { ContainerProps }
