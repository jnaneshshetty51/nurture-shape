'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight, MessageCircle, ChevronDown } from 'lucide-react'
import { clinicInfo } from '@/data/clinicInfo'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
}

const stats = [
  { value: '5,000+', label: 'Patients Treated' },
  { value: '14+', label: 'Years of Excellence' },
  { value: '98%', label: 'Satisfaction Rate' },
]

export default function Hero() {
  const waUrl = `https://wa.me/${clinicInfo.whatsapp}?text=${encodeURIComponent(
    "Hi! I'd like to book a consultation at Nurture S.H.A.P.E."
  )}`

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-hero-gradient">
      {/* Decorative blobs */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-blush-light/30 blur-[80px] -translate-y-1/4 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-gold/10 blur-[60px] translate-y-1/4 -translate-x-1/4 pointer-events-none" />

      {/* Gold corner accent */}
      <div className="absolute top-24 left-8 w-20 h-20 opacity-30 pointer-events-none hidden md:block">
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 40 L40 0" stroke="#C9A84C" strokeWidth="1.5" />
          <path d="M0 70 L70 0" stroke="#C9A84C" strokeWidth="1" />
          <circle cx="0" cy="0" r="3" fill="#C9A84C" />
        </svg>
      </div>

      <div className="container-base w-full pt-24 pb-12 md:pt-28 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">
          {/* LEFT: Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="order-2 lg:order-1"
          >
            {/* Tag */}
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-gold" />
              <span className="section-label">Bangalore&apos;s Premier Aesthetic Clinic</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-heading font-bold text-display-xl text-text-primary mb-6 leading-[1.08]"
            >
              Advanced Skin, Hair{' '}
              <span className="relative">
                <span className="text-gold">&amp; Body</span>
              </span>{' '}
              Sculpting Clinic in Bangalore
            </motion.h1>

            {/* Subtext */}
            <motion.p
              variants={itemVariants}
              className="font-body text-base md:text-lg text-text-secondary leading-relaxed mb-8 max-w-lg"
            >
              Dermatology-driven treatments for radiant skin, healthy hair, and confident body transformation. Personalized care by certified specialists.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-8">
              <a href="#book" className="btn-primary">
                Book Consultation
                <ArrowRight size={16} />
              </a>
              <a href="#treatments" className="btn-outline">
                View Treatments
              </a>
            </motion.div>

            {/* WhatsApp */}
            <motion.div variants={itemVariants}>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-sm font-body font-medium text-text-secondary hover:text-[#25D366] transition-colors duration-200"
              >
                <div className="w-8 h-8 rounded-full bg-[#25D366]/15 flex items-center justify-center">
                  <MessageCircle size={16} className="text-[#25D366]" />
                </div>
                WhatsApp Appointment
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div variants={itemVariants} className="mt-12 pt-8 border-t border-beige flex items-center gap-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading font-bold text-2xl text-text-primary">{stat.value}</p>
                  <p className="font-body text-xs text-text-muted mt-0.5">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Gold frame accent */}
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-gold/25 rounded-3xl pointer-events-none" />

              {/* Main image */}
              <div className="relative w-full max-w-sm md:max-w-md lg:max-w-lg rounded-3xl overflow-hidden shadow-card-hover">
                <Image
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=1000&fit=crop&crop=top"
                  alt="Nurture S.H.A.P.E Clinic - Advanced Skin, Hair & Body Treatments"
                  width={520}
                  height={640}
                  priority
                  className="w-full h-auto object-cover"
                />
                {/* Gradient overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-blush-light/30 via-transparent to-transparent" />
              </div>

              {/* Floating card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute -bottom-5 -left-6 bg-ivory rounded-2xl p-4 shadow-luxury border border-gold/15 hidden sm:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blush-gradient flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-lg">✦</span>
                  </div>
                  <div>
                    <p className="font-body font-semibold text-xs text-text-primary">Certified Specialists</p>
                    <p className="font-body text-xs text-gold">Board-certified Dermatologists</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="font-body text-[10px] text-text-muted uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={18} className="text-gold/60" />
        </motion.div>
      </motion.div>
    </section>
  )
}
