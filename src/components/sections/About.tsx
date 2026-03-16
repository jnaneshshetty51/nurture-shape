import Image from 'next/image'
import { UserCheck, FlaskConical, Heart } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { SectionHeading } from '@/components/ui/SectionHeading'

const pillars = [
  {
    icon: UserCheck,
    title: 'Personalized Care',
    description: 'Every treatment starts with a thorough consultation. Your skin, hair, and goals are uniquely yours.',
  },
  {
    icon: FlaskConical,
    title: 'Advanced Technology',
    description: 'We deploy the latest FDA-approved devices and clinically proven protocols for superior results.',
  },
  {
    icon: Heart,
    title: 'Expert Specialists',
    description: 'Our board-certified dermatologists bring decades of combined expertise to every procedure.',
  },
]

export default function About() {
  return (
    <section id="about" className="section-pad bg-ivory overflow-hidden">
      <div className="container-base">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 xl:gap-24 items-center">
          {/* LEFT: Image */}
          <AnimatedSection direction="left" className="relative">
            <div className="relative">
              {/* Gold border offset frame */}
              <div className="absolute top-5 left-5 w-full h-full border border-gold/30 rounded-3xl pointer-events-none z-0" />

              <div className="relative z-10 rounded-3xl overflow-hidden shadow-card-hover">
                <Image
                  src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=720&h=860&fit=crop"
                  alt="Nurture S.H.A.P.E Clinic Interior"
                  width={560}
                  height={680}
                  className="w-full h-auto object-cover"
                />
                {/* Blush overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blush-light/20 to-transparent" />
              </div>

              {/* Floating badge */}
              <div className="absolute -right-5 top-12 bg-charcoal text-white rounded-2xl px-5 py-4 shadow-xl hidden lg:block z-20">
                <p className="font-heading font-bold text-3xl text-gold">14+</p>
                <p className="font-body text-xs text-white/70 mt-0.5">Years of Excellence</p>
              </div>
            </div>
          </AnimatedSection>

          {/* RIGHT: Content */}
          <AnimatedSection direction="right">
            <SectionHeading
              tag="About Nurture S.H.A.P.E"
              title="Where Science Meets Luxury Skin Care"
              align="left"
              className="mb-8"
            />

            <p className="font-body text-base text-text-secondary leading-relaxed mb-4">
              At Nurture S.H.A.P.E, we believe that exceptional skin, hair, and body care deserves more than a one-size-fits-all approach. Founded by passionate dermatologists, our clinic brings together cutting-edge medical science and the warmth of personalized attention.
            </p>

            <p className="font-body text-base text-text-secondary leading-relaxed mb-10">
              Located in the heart of Bangalore, we offer a curated spectrum of aesthetic treatments — from advanced skin therapies and hair restoration to non-surgical body sculpting — all under one roof, administered by certified specialists with a genuine commitment to your transformation.
            </p>

            {/* Three Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex flex-col items-start gap-3 p-4 rounded-2xl bg-beige/60 hover:bg-gold/8 transition-colors duration-200"
                >
                  <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center">
                    <pillar.icon size={20} className="text-gold" />
                  </div>
                  <div>
                    <h4 className="font-body font-semibold text-sm text-text-primary mb-1">
                      {pillar.title}
                    </h4>
                    <p className="font-body text-xs text-text-secondary leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a href="#book" className="btn-primary inline-flex">
                Begin Your Transformation
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
