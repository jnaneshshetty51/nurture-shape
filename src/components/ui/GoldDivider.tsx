import { cn } from '@/lib/utils'

interface GoldDividerProps {
  className?: string
  width?: 'sm' | 'md' | 'lg'
}

export function GoldDivider({ className, width = 'md' }: GoldDividerProps) {
  const widths = { sm: 'w-12', md: 'w-20', lg: 'w-32' }

  return (
    <div className={cn('flex items-center justify-center', className)}>
      <div className={cn('h-px bg-gradient-to-r from-transparent via-gold to-transparent', widths[width])} />
    </div>
  )
}
