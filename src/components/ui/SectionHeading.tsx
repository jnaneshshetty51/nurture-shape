import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  tag?: string
  title: string
  subtitle?: string
  align?: 'center' | 'left'
  className?: string
}

export function SectionHeading({
  tag,
  title,
  subtitle,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'space-y-4',
        align === 'center' ? 'text-center' : 'text-left',
        className
      )}
    >
      {tag && (
        <div className={cn('flex items-center gap-3', align === 'center' ? 'justify-center' : 'justify-start')}>
          <span className="h-px w-8 bg-gold" />
          <span className="section-label">{tag}</span>
          <span className="h-px w-8 bg-gold" />
        </div>
      )}
      <h2 className="section-title">{title}</h2>
      {subtitle && (
        <p
          className={cn(
            'section-subtitle max-w-2xl',
            align === 'center' ? 'mx-auto' : ''
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
