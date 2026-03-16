import { BadgeCheck, Microscope, UserCheck, ShieldCheck, LucideIcon } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { whyChooseUs } from '@/data/clinicInfo'

const iconMap: Record<string, LucideIcon> = {
  BadgeCheck,
  Microscope,
  UserCheck,
  ShieldCheck,
}

export default function WhyChooseUs() {
  return (
    <section className="section-pad bg-beige relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-gold/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-56 h-56 rounded-full bg-blush-light/20 blur-3xl pointer-events-none" />

      <div className="container-base relative">
        <AnimatedSection className="mb-14">
          <SectionHeading
            tag="Why Nurture S.H.A.P.E"
            title="The Nurture Difference"
            subtitle="We combine medical excellence with a luxury experience — because you deserve both."
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUs.map((item, index) => {
            const Icon = iconMap[item.icon] || BadgeCheck
            return (
              <AnimatedSection key={item.id} delay={index * 0.1}>
                <div className="group bg-ivory rounded-card p-7 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-colors duration-300">
                    <Icon size={26} className="text-gold" />
                  </div>

                  {/* Content */}
                  <h3 className="font-heading font-semibold text-lg text-text-primary mb-3">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-text-secondary leading-relaxed flex-1">
                    {item.description}
                  </p>

                  {/* Gold accent line */}
                  <div className="mt-5 h-0.5 w-8 bg-gold rounded-full group-hover:w-14 transition-all duration-300" />
                </div>
              </AnimatedSection>
            )
          })}
        </div>

        {/* Bottom stats bar */}
        <AnimatedSection delay={0.4} className="mt-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-gold/20 rounded-2xl overflow-hidden shadow-luxury">
            {[
              { value: '5,000+', label: 'Happy Patients' },
              { value: '15+', label: 'Treatments Offered' },
              { value: '3', label: 'Certified Specialists' },
              { value: '98%', label: 'Patient Satisfaction' },
            ].map((stat, i) => (
              <div key={i} className="bg-ivory p-6 text-center">
                <p className="font-heading font-bold text-3xl text-gold mb-1">{stat.value}</p>
                <p className="font-body text-xs text-text-muted uppercase tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
