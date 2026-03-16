import { Star } from 'lucide-react'
import { Testimonial } from '@/types'

interface TestimonialCardProps {
  testimonial: Testimonial
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-ivory rounded-card p-7 shadow-card border border-blush-light/40 h-full flex flex-col">
      {/* Quote mark */}
      <div className="font-heading text-7xl text-gold/15 leading-none -mt-3 mb-2 select-none">&ldquo;</div>

      {/* Stars */}
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < testimonial.rating ? 'text-gold fill-gold' : 'text-text-muted'}
          />
        ))}
      </div>

      {/* Quote */}
      <p className="font-body text-sm text-text-secondary leading-relaxed flex-1 italic">
        {testimonial.quote}
      </p>

      {/* Author */}
      <div className="mt-6 pt-5 border-t border-beige flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blush-gradient flex items-center justify-center flex-shrink-0">
          <span className="font-heading font-bold text-white text-sm">
            {testimonial.initials}
          </span>
        </div>
        <div>
          <p className="font-body font-semibold text-sm text-text-primary">{testimonial.name}</p>
          <p className="font-body text-xs text-gold">{testimonial.treatment}</p>
          {testimonial.location && (
            <p className="font-body text-xs text-text-muted">{testimonial.location}</p>
          )}
        </div>
      </div>
    </div>
  )
}
