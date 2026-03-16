export interface Treatment {
  id: string
  name: string
  description: string
  icon: string
  category: 'skin' | 'hair' | 'body' | 'beauty'
  tags?: string[]
}

export interface TreatmentCategory {
  key: 'skin' | 'hair' | 'body' | 'beauty'
  label: string
  description: string
}

export interface Specialist {
  id: string
  name: string
  title: string
  credentials: string[]
  specializations: string[]
  image: string
  experience: string
  education: string
}

export interface Testimonial {
  id: string
  name: string
  initials: string
  treatment: string
  rating: number
  quote: string
  date?: string
  location?: string
}

export interface BeforeAfterSlide {
  id: string
  treatment: string
  beforeImage: string
  afterImage: string
  description?: string
}

export interface ClinicHours {
  day: string
  hours: string
  closed?: boolean
}

export interface WhyChooseItem {
  id: string
  icon: string
  title: string
  description: string
}
