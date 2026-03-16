'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Phone } from 'lucide-react'
import { useScrollY } from '@/hooks/useScrollY'
import { cn } from '@/lib/utils'
import { clinicInfo } from '@/data/clinicInfo'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Specialists', href: '#specialists' },
  { label: 'Results', href: '#results' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const scrolled = useScrollY(60)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-ivory/95 backdrop-blur-md shadow-luxury border-b border-gold/10'
            : 'bg-transparent'
        )}
      >
        <div className="container-base">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex flex-col leading-none group">
              <span className="font-heading font-bold text-lg md:text-xl text-text-primary tracking-wide group-hover:text-gold transition-colors duration-200">
                Nurture
              </span>
              <span className="text-[0.55rem] md:text-[0.6rem] font-body font-semibold tracking-[0.25em] uppercase text-gold">
                S · H · A · P · E
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-body text-sm font-medium text-text-secondary hover:text-gold transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href={`tel:${clinicInfo.phone}`}
                className="flex items-center gap-2 text-sm font-body font-medium text-text-secondary hover:text-gold transition-colors duration-200"
              >
                <Phone size={15} />
                <span className="hidden lg:block">{clinicInfo.phone}</span>
              </a>
              <a
                href="#book"
                className="btn-primary text-xs px-5 py-2.5"
              >
                Book Consultation
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden p-2 rounded-lg text-text-primary hover:text-gold transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          'fixed inset-0 z-40 md:hidden transition-all duration-300',
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
      >
        <div
          className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={cn(
            'absolute top-0 right-0 h-full w-72 bg-ivory shadow-2xl transition-transform duration-300 flex flex-col',
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          <div className="flex items-center justify-between p-6 border-b border-beige">
            <div>
              <span className="font-heading font-bold text-lg text-text-primary">Nurture</span>
              <span className="block text-[0.55rem] font-body font-semibold tracking-[0.25em] uppercase text-gold">
                S · H · A · P · E
              </span>
            </div>
            <button onClick={() => setMobileOpen(false)} className="p-1 text-text-secondary hover:text-gold">
              <X size={20} />
            </button>
          </div>

          <nav className="flex flex-col p-6 gap-1 flex-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-body font-medium text-base text-text-primary hover:text-gold py-3 border-b border-beige transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="p-6 space-y-3">
            <a href={`tel:${clinicInfo.phone}`} className="flex items-center gap-3 text-sm text-text-secondary">
              <Phone size={16} className="text-gold" />
              {clinicInfo.phone}
            </a>
            <a href="#book" onClick={() => setMobileOpen(false)} className="btn-primary w-full justify-center">
              Book Consultation
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
