'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import Image from 'next/image'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { SectionHeading } from '@/components/ui/SectionHeading'

const slides = [
  {
    id: 'ba1',
    treatment: 'Pigmentation Therapy',
    before: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600&h=450&fit=crop',
    after: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&h=450&fit=crop',
    description: 'Visible reduction in dark spots after 3 sessions',
  },
  {
    id: 'ba2',
    treatment: 'HydraFacial',
    before: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&h=450&fit=crop',
    after: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=450&fit=crop',
    description: 'Remarkable skin hydration and glow after one session',
  },
  {
    id: 'ba3',
    treatment: 'Body Contouring',
    before: 'https://images.unsplash.com/photo-1573655349936-de6bed86f839?w=600&h=450&fit=crop',
    after: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&h=450&fit=crop',
    description: 'Defined contours and reduced measurements after 4 sessions',
  },
]

function CompareSlider({
  before,
  after,
  treatment,
  description,
}: {
  before: string
  after: string
  treatment: string
  description: string
}) {
  const [sliderPos, setSliderPos] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const pos = ((clientX - rect.left) / rect.width) * 100
    setSliderPos(Math.min(95, Math.max(5, pos)))
  }, [])

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true
    updatePosition(e.clientX)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    isDragging.current = true
    updatePosition(e.touches[0].clientX)
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging.current) updatePosition(e.clientX)
    }
    const handleTouchMove = (e: TouchEvent) => {
      if (isDragging.current) updatePosition(e.touches[0].clientX)
    }
    const handleEnd = () => { isDragging.current = false }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleEnd)
    document.addEventListener('touchmove', handleTouchMove)
    document.addEventListener('touchend', handleEnd)
    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleEnd)
      document.removeEventListener('touchmove', handleTouchMove)
      document.removeEventListener('touchend', handleEnd)
    }
  }, [updatePosition])

  return (
    <div className="bg-ivory rounded-card shadow-card overflow-hidden">
      {/* Treatment label */}
      <div className="px-6 py-4 border-b border-beige flex items-center justify-between">
        <h3 className="font-heading font-semibold text-lg text-text-primary">{treatment}</h3>
        <span className="font-body text-xs text-text-muted">{description}</span>
      </div>

      {/* Compare area */}
      <div
        ref={containerRef}
        className="relative aspect-[4/3] select-none cursor-col-resize overflow-hidden"
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        {/* After image (full) */}
        <Image
          src={after}
          alt={`After ${treatment}`}
          fill
          className="object-cover"
        />

        {/* Before image (clipped) */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <Image
            src={before}
            alt={`Before ${treatment}`}
            fill
            className="object-cover"
          />
        </div>

        {/* Labels */}
        <div className="absolute top-4 left-4 bg-charcoal/70 backdrop-blur-sm text-white text-xs font-body font-semibold px-3 py-1.5 rounded-full tracking-wide">
          BEFORE
        </div>
        <div className="absolute top-4 right-4 bg-gold/90 backdrop-blur-sm text-white text-xs font-body font-semibold px-3 py-1.5 rounded-full tracking-wide">
          AFTER
        </div>

        {/* Slider handle */}
        <div
          className="absolute top-0 bottom-0 z-10 flex flex-col items-center"
          style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
        >
          {/* Line */}
          <div className="w-0.5 h-full bg-white/80 shadow-lg" />
          {/* Handle */}
          <div className="absolute top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-gold shadow-gold-glow flex items-center justify-center cursor-grab active:cursor-grabbing">
            <div className="flex items-center gap-0.5">
              <ChevronLeft size={12} className="text-white" />
              <ChevronRight size={12} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Hint text */}
      <div className="px-6 py-3 bg-beige/50 text-center">
        <p className="font-body text-xs text-text-muted">Drag the slider to compare results</p>
      </div>
    </div>
  )
}

export default function BeforeAfter() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' })
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(true)

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setCanScrollPrev(emblaApi.canScrollPrev())
    setCanScrollNext(emblaApi.canScrollNext())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on('select', onSelect)
    onSelect()
  }, [emblaApi, onSelect])

  return (
    <section id="results" className="section-pad bg-beige">
      <div className="container-base">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <AnimatedSection>
            <SectionHeading
              tag="Real Results"
              title="Before & After Transformations"
              subtitle="See the real impact of our treatments — authentic results from real patients."
              align="left"
            />
          </AnimatedSection>

          {/* Nav buttons */}
          <AnimatedSection direction="left" className="flex items-center gap-3 flex-shrink-0">
            <button
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              className="w-11 h-11 rounded-full border-2 border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={scrollNext}
              disabled={!canScrollNext}
              className="w-11 h-11 rounded-full border-2 border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
            >
              <ChevronRight size={18} />
            </button>
          </AnimatedSection>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {slides.map((slide) => (
              <div key={slide.id} className="flex-none w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
                <CompareSlider
                  before={slide.before}
                  after={slide.after}
                  treatment={slide.treatment}
                  description={slide.description}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <AnimatedSection delay={0.2} className="text-center mt-8">
          <p className="font-body text-xs text-text-muted">
            * Results may vary. All treatments are performed by certified medical professionals.
          </p>
        </AnimatedSection>
      </div>
    </section>
  )
}
