import Link from 'next/link'
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react'
import { clinicInfo } from '@/data/clinicInfo'

const treatmentLinks = [
  { label: 'HydraFacial', href: '#treatments' },
  { label: 'PRP Therapy', href: '#treatments' },
  { label: 'CoolSculpting', href: '#treatments' },
  { label: 'Acne Treatment', href: '#treatments' },
  { label: 'GFC Therapy', href: '#treatments' },
  { label: 'Body Contouring', href: '#treatments' },
]

const quickLinks = [
  { label: 'About Clinic', href: '#about' },
  { label: 'Our Specialists', href: '#specialists' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Book Appointment', href: '#book' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white/70">
      {/* Main Footer */}
      <div className="container-base py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <span className="font-heading font-bold text-2xl text-white">Nurture</span>
              <div className="text-[0.6rem] font-body font-semibold tracking-[0.25em] uppercase text-gold mt-0.5">
                S · H · A · P · E
              </div>
            </div>
            <p className="font-body text-sm leading-relaxed text-white/60 mb-6">
              Bangalore&apos;s premier aesthetic clinic for advanced skin, hair, and body sculpting treatments.
              Where medical expertise meets luxury care.
            </p>
            <div className="flex items-center gap-4">
              <a
                href={clinicInfo.social.instagram}
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href={clinicInfo.social.facebook}
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-200"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-white text-base mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-white/60 hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="font-heading font-semibold text-white text-base mb-5">Treatments</h4>
            <ul className="space-y-2.5">
              {treatmentLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-white/60 hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-white text-base mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-gold mt-0.5 flex-shrink-0" />
                <span className="font-body text-sm text-white/60 leading-relaxed">
                  {clinicInfo.address.line1}, {clinicInfo.address.line2},<br />
                  {clinicInfo.address.city}, {clinicInfo.address.state} — {clinicInfo.address.pincode}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-gold flex-shrink-0" />
                <a href={`tel:${clinicInfo.phone}`} className="font-body text-sm text-white/60 hover:text-gold transition-colors">
                  {clinicInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-gold flex-shrink-0" />
                <a href={`mailto:${clinicInfo.email}`} className="font-body text-sm text-white/60 hover:text-gold transition-colors">
                  {clinicInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-base py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-white/40">
            © 2026 Nurture S.H.A.P.E. All rights reserved.
          </p>
          <p className="font-body text-xs text-white/40">
            Premium Aesthetic Clinic · Bangalore, India
          </p>
        </div>
      </div>
    </footer>
  )
}
