import Image from 'next/image'
import { Instagram } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { galleryImages, clinicInfo } from '@/data/clinicInfo'

export default function InstagramGallery() {
  return (
    <section className="section-pad bg-ivory">
      <div className="container-base">
        <AnimatedSection className="mb-12">
          <SectionHeading
            tag="Follow Our Journey"
            title="Clinic & Transformation Gallery"
            subtitle="A glimpse into our world of transformations, care, and beauty. Follow us on Instagram for daily inspiration."
          />
        </AnimatedSection>

        {/* Grid */}
        <AnimatedSection delay={0.15}>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
            {galleryImages.map((image, index) => (
              <a
                key={image.id}
                href={clinicInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-2xl shadow-card"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  loading={index < 3 ? 'eager' : 'lazy'}
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-blush/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Instagram size={22} className="text-white" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </AnimatedSection>

        {/* Instagram CTA */}
        <AnimatedSection delay={0.2} className="text-center mt-10">
          <a
            href={clinicInfo.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-[#f09433] via-[#e6683c] via-[#dc2743] via-[#cc2366] to-[#bc1888] text-white font-body font-semibold text-sm px-7 py-3.5 rounded-pill shadow-luxury hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            <Instagram size={18} />
            Follow @nurtureshape
          </a>
        </AnimatedSection>
      </div>
    </section>
  )
}
