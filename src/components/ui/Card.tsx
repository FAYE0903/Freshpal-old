import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  padding?: 'sm' | 'md' | 'lg'
}

const paddingMap = {
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-5',
}

export default function Card({ children, className = '', onClick, padding = 'md' }: CardProps) {
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag
      className={[
        'rounded-2xl bg-white shadow-card',
        paddingMap[padding],
        onClick ? 'text-left w-full active:scale-[0.98] transition-transform' : '',
        className,
      ].join(' ')}
      onClick={onClick}
      type={onClick ? 'button' : undefined}
    >
      {children}
    </Tag>
  )
}
