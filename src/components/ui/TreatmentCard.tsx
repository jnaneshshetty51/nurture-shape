'use client'

import { motion } from 'framer-motion'
import {
  Droplets, Shield, Sparkles, Sun, Zap, Wind, TrendingUp,
  Snowflake, Activity, CircleDot, Heart, Feather, Scissors,
  LucideIcon,
} from 'lucide-react'
import { Treatment } from '@/types'
import { cn } from '@/lib/utils'

const iconMap: Record<string, LucideIcon> = {
  Droplets, Shield, Sparkles, Sun, Zap, Wind, TrendingUp,
  Snowflake, Activity, CircleDot, Heart, Feather, Scissors,
}

interface TreatmentCardProps {
  treatment: Treatment
  index?: number
}

export function TreatmentCard({ treatment, index = 0 }: TreatmentCardProps) {
  const Icon = iconMap[treatment.icon] || Sparkles

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'treatment-card group flex flex-col h-full cursor-pointer'
      )}
    >
      {/* Icon */}
      <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors duration-300">
        <Icon size={22} className="text-gold" />
      </div>

      {/* Content */}
      <h3 className="font-heading font-semibold text-lg text-text-primary mb-2 group-hover:text-gold transition-colors duration-200">
        {treatment.name}
      </h3>
      <p className="font-body text-sm text-text-secondary leading-relaxed flex-1">
        {treatment.description}
      </p>

      {/* Tags */}
      {treatment.tags && treatment.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-4">
          {treatment.tags.map((tag) => (
            <span
              key={tag}
              className="text-[0.65rem] font-body font-medium uppercase tracking-wide text-gold/80 bg-gold/8 border border-gold/20 px-2 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Learn More */}
      <div className="mt-5 pt-4 border-t border-beige">
        <span className="font-body text-xs font-semibold uppercase tracking-widest text-gold flex items-center gap-1.5 group-hover:gap-3 transition-all duration-200">
          Learn More
          <span className="text-base">→</span>
        </span>
      </div>
    </motion.div>
  )
}
