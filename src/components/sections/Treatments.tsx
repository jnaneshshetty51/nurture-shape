'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { TreatmentCard } from '@/components/ui/TreatmentCard'
import { treatments, treatmentCategories } from '@/data/treatments'
import { cn } from '@/lib/utils'

export default function Treatments() {
  const [activeCategory, setActiveCategory] = useState<'skin' | 'hair' | 'body' | 'beauty'>('skin')

  const filtered = treatments.filter((t) => t.category === activeCategory)

  return (
    <section id="treatments" className="section-pad bg-ivory-to-beige">
      <div className="container-base">
        <AnimatedSection className="mb-12">
          <SectionHeading
            tag="Our Services"
            title="Treatments Tailored to You"
            subtitle="Explore our comprehensive range of medically advanced treatments across skin, hair, and body — each personalized to your unique needs."
          />
        </AnimatedSection>

        {/* Tab Bar */}
        <AnimatedSection delay={0.1} className="mb-10">
          <div className="flex items-center justify-center">
            <div className="flex items-center gap-1 p-1.5 bg-beige rounded-pill shadow-inner">
              {treatmentCategories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={cn(
                    'relative px-5 py-2.5 rounded-pill font-body font-medium text-sm transition-all duration-300 cursor-pointer',
                    activeCategory === cat.key
                      ? 'text-white'
                      : 'text-text-secondary hover:text-gold'
                  )}
                >
                  {activeCategory === cat.key && (
                    <motion.div
                      layoutId="tab-indicator"
                      className="absolute inset-0 bg-blush-gradient rounded-pill"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Category description */}
          <p className="text-center font-body text-sm text-text-muted mt-3">
            {treatmentCategories.find((c) => c.key === activeCategory)?.description}
          </p>
        </AnimatedSection>

        {/* Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {filtered.map((treatment, index) => (
              <TreatmentCard key={treatment.id} treatment={treatment} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <AnimatedSection delay={0.2} className="text-center mt-12">
          <p className="font-body text-text-muted text-sm mb-5">
            Not sure which treatment is right for you?
          </p>
          <a href="#book" className="btn-primary">
            Book a Free Consultation
          </a>
        </AnimatedSection>
      </div>
    </section>
  )
}
