import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SpecialistCard } from '@/components/ui/SpecialistCard'
import { specialists } from '@/data/specialists'

export default function Specialists() {
  return (
    <section id="specialists" className="section-pad bg-ivory">
      <div className="container-base">
        <AnimatedSection className="mb-14">
          <SectionHeading
            tag="Our Experts"
            title="Meet Our Specialists"
            subtitle="Our team of board-certified dermatologists and aesthetic specialists brings world-class expertise to every consultation and treatment."
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specialists.map((specialist, index) => (
            <AnimatedSection key={specialist.id} delay={index * 0.12}>
              <SpecialistCard specialist={specialist} />
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection delay={0.3} className="text-center mt-12">
          <p className="font-body text-text-muted mb-4 text-sm">
            Ready to consult with our experts?
          </p>
          <a href="#book" className="btn-outline">
            Schedule a Consultation
          </a>
        </AnimatedSection>
      </div>
    </section>
  )
}
