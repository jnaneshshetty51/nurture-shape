'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, CalendarCheck, CheckCircle, Loader2 } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { treatments } from '@/data/treatments'
import { clinicInfo } from '@/data/clinicInfo'
import { cn } from '@/lib/utils'

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  email: z.string().email('Enter a valid email address').optional().or(z.literal('')),
  treatment: z.string().min(1, 'Please select a treatment'),
  date: z.string().optional(),
  message: z.string().optional(),
})

type FormData = z.infer<typeof schema>

export default function BookAppointment() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const selectedTreatment = watch('treatment')

  const waMessage = encodeURIComponent(
    `Hi Nurture S.H.A.P.E! I'd like to book a consultation${selectedTreatment ? ` for ${selectedTreatment}` : ''}. Please let me know the available slots.`
  )
  const waUrl = `https://wa.me/${clinicInfo.whatsapp}?text=${waMessage}`

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      setSubmitted(true)
    } catch {
      // Handle gracefully
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="book" className="section-pad bg-beige relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-beige via-ivory to-blush-light/20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div className="container-base relative">
        <AnimatedSection className="mb-12">
          <SectionHeading
            tag="Get In Touch"
            title="Book Your Consultation"
            subtitle="Take the first step towards your transformation. Book a consultation with our specialists."
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-16 items-start">
          {/* Form */}
          <AnimatedSection direction="left">
            <div className="bg-ivory rounded-card shadow-card p-7 md:p-10 relative overflow-hidden">
              {/* Gold corner accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-bl-[3rem] pointer-events-none" />

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center text-center py-10"
                  >
                    <div className="w-20 h-20 rounded-full bg-gold/15 flex items-center justify-center mb-5">
                      <CheckCircle size={40} className="text-gold" />
                    </div>
                    <h3 className="font-heading font-semibold text-2xl text-text-primary mb-3">
                      We&apos;ll Be in Touch!
                    </h3>
                    <p className="font-body text-text-secondary text-sm max-w-xs">
                      Thank you for reaching out. Our team will call you within 24 hours to confirm your appointment.
                    </p>
                    <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 text-xs">
                      <MessageCircle size={16} />
                      Chat on WhatsApp
                    </a>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                  >
                    <h3 className="font-heading font-semibold text-xl text-text-primary mb-6">
                      Book an Appointment
                    </h3>

                    {/* Name & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="font-body text-xs font-medium text-text-secondary uppercase tracking-wider block mb-1.5">
                          Full Name *
                        </label>
                        <input
                          {...register('name')}
                          placeholder="Your full name"
                          className={cn('input-field', errors.name && 'border-red-400 focus:ring-red-300/30')}
                        />
                        {errors.name && (
                          <p className="font-body text-xs text-red-500 mt-1">{errors.name.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="font-body text-xs font-medium text-text-secondary uppercase tracking-wider block mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          {...register('phone')}
                          placeholder="10-digit mobile"
                          maxLength={10}
                          className={cn('input-field', errors.phone && 'border-red-400 focus:ring-red-300/30')}
                        />
                        {errors.phone && (
                          <p className="font-body text-xs text-red-500 mt-1">{errors.phone.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="font-body text-xs font-medium text-text-secondary uppercase tracking-wider block mb-1.5">
                        Email Address
                      </label>
                      <input
                        {...register('email')}
                        placeholder="your@email.com (optional)"
                        className="input-field"
                      />
                    </div>

                    {/* Treatment & Date */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="font-body text-xs font-medium text-text-secondary uppercase tracking-wider block mb-1.5">
                          Treatment *
                        </label>
                        <select
                          {...register('treatment')}
                          className={cn('input-field', errors.treatment && 'border-red-400')}
                        >
                          <option value="">Select treatment</option>
                          {treatments.map((t) => (
                            <option key={t.id} value={t.name}>{t.name}</option>
                          ))}
                        </select>
                        {errors.treatment && (
                          <p className="font-body text-xs text-red-500 mt-1">{errors.treatment.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="font-body text-xs font-medium text-text-secondary uppercase tracking-wider block mb-1.5">
                          Preferred Date
                        </label>
                        <input
                          type="date"
                          {...register('date')}
                          className="input-field"
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="font-body text-xs font-medium text-text-secondary uppercase tracking-wider block mb-1.5">
                        Message (Optional)
                      </label>
                      <textarea
                        {...register('message')}
                        rows={3}
                        placeholder="Any specific concerns or questions?"
                        className="input-field resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full justify-center"
                    >
                      {loading ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Booking...
                        </>
                      ) : (
                        <>
                          <CalendarCheck size={16} />
                          Book Consultation
                        </>
                      )}
                    </button>

                    <p className="font-body text-[11px] text-text-muted text-center">
                      Our team will contact you within 24 hours to confirm your appointment.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </AnimatedSection>

          {/* WhatsApp Card + Info */}
          <AnimatedSection direction="right" className="space-y-6">
            {/* WhatsApp Card */}
            <div className="bg-[#1A1A2E] rounded-card p-7 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-bl-full bg-[#25D366]/10 pointer-events-none" />
              <div className="w-14 h-14 rounded-2xl bg-[#25D366]/20 flex items-center justify-center mb-5">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#25D366" className="w-7 h-7">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-xl text-white mb-2">
                Prefer WhatsApp?
              </h3>
              <p className="font-body text-sm text-white/60 leading-relaxed mb-6">
                Get instant responses by chatting with our team directly. We&apos;re available 7 days a week for appointment bookings and queries.
              </p>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#25D366] text-white font-body font-semibold text-sm px-6 py-3.5 rounded-pill hover:bg-[#128C7E] transition-colors duration-200"
              >
                <MessageCircle size={16} />
                Chat on WhatsApp
              </a>
              <p className="font-body text-xs text-white/40 mt-4">{clinicInfo.phone}</p>
            </div>

            {/* Quick Info */}
            <div className="bg-ivory rounded-card p-7 shadow-card space-y-4">
              <h4 className="font-heading font-semibold text-lg text-text-primary">Consultation Details</h4>
              <div className="space-y-3">
                {[
                  { label: 'Duration', value: '30–45 minutes' },
                  { label: 'Format', value: 'In-clinic with specialist' },
                  { label: 'Cost', value: 'Complimentary for first visit' },
                  { label: 'Follow-up', value: 'Personalized treatment plan' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-2 border-b border-beige last:border-0">
                    <span className="font-body text-xs text-text-muted uppercase tracking-wide">{item.label}</span>
                    <span className="font-body text-sm font-medium text-text-primary">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
