import type { ReactNode, HTMLAttributes } from 'react'

type ContainerProps = {
  children: ReactNode
  className?: string
} & HTMLAttributes<HTMLDivElement>

export default function Container({ children, className = '', ...props }: ContainerProps) {
  const classes = [
    'w-full max-w-[1580px] mx-auto px-4 md:px-10 lg:px-16',
    className
  ]
    .filter(Boolean)
    .join(' ')
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}
