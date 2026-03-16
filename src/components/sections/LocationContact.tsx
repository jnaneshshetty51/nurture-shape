import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { clinicInfo, clinicHours } from '@/data/clinicInfo'

export default function LocationContact() {
  return (
    <section id="contact" className="section-pad bg-ivory">
      <div className="container-base">
        <AnimatedSection className="mb-12">
          <SectionHeading
            tag="Find Us"
            title="Location & Contact"
            subtitle="Visit us at our Bangalore clinic or reach out through any of our contact channels."
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map */}
          <AnimatedSection direction="left">
            <div className="rounded-card overflow-hidden shadow-card h-[420px] lg:h-full min-h-[300px]">
              <iframe
                src={clinicInfo.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '300px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Nurture S.H.A.P.E Location Map"
              />
            </div>
          </AnimatedSection>

          {/* Contact Details */}
          <AnimatedSection direction="right" className="space-y-5">
            {/* Address */}
            <div className="bg-beige rounded-card p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="text-gold" />
                </div>
                <div>
                  <h4 className="font-body font-semibold text-sm text-text-primary mb-1 uppercase tracking-wide">
                    Our Address
                  </h4>
                  <p className="font-body text-sm text-text-secondary leading-relaxed">
                    {clinicInfo.address.line1}<br />
                    {clinicInfo.address.line2}<br />
                    {clinicInfo.address.city}, {clinicInfo.address.state} — {clinicInfo.address.pincode}
                  </p>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(
                      `${clinicInfo.address.line1}, ${clinicInfo.address.line2}, ${clinicInfo.address.city}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-xs text-gold hover:text-gold-dark mt-2 inline-flex items-center gap-1 transition-colors"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
            </div>

            {/* Phone & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={`tel:${clinicInfo.phone}`}
                className="bg-beige rounded-2xl p-5 hover:bg-gold/10 transition-colors duration-200 group"
              >
                <div className="w-9 h-9 rounded-xl bg-gold/15 flex items-center justify-center mb-3 group-hover:bg-gold/25 transition-colors">
                  <Phone size={18} className="text-gold" />
                </div>
                <p className="font-body text-xs text-text-muted uppercase tracking-wide mb-1">Phone</p>
                <p className="font-body font-semibold text-sm text-text-primary">{clinicInfo.phone}</p>
              </a>
              <a
                href={`mailto:${clinicInfo.email}`}
                className="bg-beige rounded-2xl p-5 hover:bg-gold/10 transition-colors duration-200 group"
              >
                <div className="w-9 h-9 rounded-xl bg-gold/15 flex items-center justify-center mb-3 group-hover:bg-gold/25 transition-colors">
                  <Mail size={18} className="text-gold" />
                </div>
                <p className="font-body text-xs text-text-muted uppercase tracking-wide mb-1">Email</p>
                <p className="font-body font-semibold text-sm text-text-primary">{clinicInfo.email}</p>
              </a>
            </div>

            {/* Working Hours */}
            <div className="bg-beige rounded-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-gold/15 flex items-center justify-center flex-shrink-0">
                  <Clock size={18} className="text-gold" />
                </div>
                <h4 className="font-body font-semibold text-sm text-text-primary uppercase tracking-wide">
                  Working Hours
                </h4>
              </div>
              <div className="space-y-2.5">
                {clinicHours.map((item) => (
                  <div key={item.day} className="flex items-center justify-between py-2 border-b border-beige/80 last:border-0">
                    <span className="font-body text-sm text-text-secondary">{item.day}</span>
                    <span className="font-body text-sm font-medium text-text-primary">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href={clinicInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-body text-sm text-text-secondary hover:text-gold transition-colors duration-200"
              >
                <Instagram size={18} className="text-gold" />
                @nurtureshape
              </a>
              <a
                href={clinicInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-body text-sm text-text-secondary hover:text-gold transition-colors duration-200"
              >
                <Facebook size={18} className="text-gold" />
                Nurture S.H.A.P.E
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
