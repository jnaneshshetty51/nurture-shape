import Image from 'next/image'
import { Specialist } from '@/types'
import { GraduationCap, Award } from 'lucide-react'

interface SpecialistCardProps {
  specialist: Specialist
}

export function SpecialistCard({ specialist }: SpecialistCardProps) {
  return (
    <div className="bg-ivory rounded-card p-6 shadow-card border border-transparent hover:border-gold/30 hover:shadow-card-hover transition-all duration-300 flex flex-col items-center text-center">
      {/* Photo with gold ring */}
      <div className="relative mb-5">
        <div className="w-28 h-28 rounded-full ring-2 ring-gold/40 ring-offset-4 ring-offset-ivory overflow-hidden">
          <Image
            src={specialist.image}
            alt={specialist.name}
            width={112}
            height={112}
            className="object-cover w-full h-full"
          />
        </div>
        {/* Gold dot accent */}
        <div className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-gold border-2 border-ivory" />
      </div>

      {/* Info */}
      <h3 className="font-heading font-semibold text-lg text-text-primary mb-1">
        {specialist.name}
      </h3>
      <p className="font-body text-sm font-medium text-gold mb-3">{specialist.title}</p>

      {/* Credentials */}
      <div className="flex items-center gap-2 mb-3">
        <GraduationCap size={14} className="text-text-muted" />
        <span className="font-body text-xs text-text-muted">
          {specialist.credentials.join(' · ')}
        </span>
      </div>

      {/* Experience */}
      <div className="inline-flex items-center gap-1.5 bg-gold/10 text-gold text-xs font-body font-semibold px-3 py-1 rounded-full mb-4">
        <Award size={12} />
        {specialist.experience}
      </div>

      {/* Specializations */}
      <div className="w-full pt-4 border-t border-beige">
        <p className="font-body text-xs text-text-muted mb-2 uppercase tracking-wider">Specializations</p>
        <div className="flex flex-wrap justify-center gap-1.5">
          {specialist.specializations.map((spec) => (
            <span
              key={spec}
              className="font-body text-xs text-text-secondary bg-beige px-2.5 py-1 rounded-full"
            >
              {spec}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
