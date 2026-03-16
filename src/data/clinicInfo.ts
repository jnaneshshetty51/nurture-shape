import { ClinicHours, WhyChooseItem } from '@/types'

export const clinicInfo = {
  name: 'Nurture S.H.A.P.E',
  tagline: 'Skin · Hair · Advanced Professional Expertise',
  phone: '+91 98765 43210',
  whatsapp: '919876543210',
  email: 'hello@nurtureshape.in',
  address: {
    line1: '2nd Floor, Prestige Meridian',
    line2: 'MG Road, Near Trinity Circle',
    city: 'Bangalore',
    state: 'Karnataka',
    pincode: '560001',
  },
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9432699577474!2d77.60421041482287!3d12.97194169085586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae167d7d0cd3e3%3A0x49d4fffafc31d0b5!2sMG%20Road%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin',
  instagram: 'https://instagram.com/nurtureshape',
  social: {
    instagram: 'https://instagram.com/nurtureshape',
    facebook: 'https://facebook.com/nurtureshape',
  },
}

export const clinicHours: ClinicHours[] = [
  { day: 'Monday – Friday', hours: '10:00 AM – 8:00 PM' },
  { day: 'Saturday', hours: '10:00 AM – 6:00 PM' },
  { day: 'Sunday', hours: '11:00 AM – 4:00 PM' },
]

export const whyChooseUs: WhyChooseItem[] = [
  {
    id: 'certified',
    icon: 'BadgeCheck',
    title: 'Certified Specialists',
    description: 'Our doctors are board-certified dermatologists with advanced training in aesthetic medicine from premier institutions.',
  },
  {
    id: 'technology',
    icon: 'Microscope',
    title: 'Advanced Technology',
    description: 'We invest in the latest FDA-approved dermatology equipment — from HIFU to CoolSculpting — for superior outcomes.',
  },
  {
    id: 'personalized',
    icon: 'UserCheck',
    title: 'Personalized Plans',
    description: 'Every treatment begins with a thorough consultation. Your skin, hair, and body goals are uniquely yours — so is our plan.',
  },
  {
    id: 'safe',
    icon: 'ShieldCheck',
    title: 'Clinically Approved',
    description: 'All procedures follow the highest clinical standards. Patient safety and comfort are our foremost priorities.',
  },
]

export const galleryImages = [
  {
    id: 'g1',
    src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=600&fit=crop',
    alt: 'Clinic treatment room',
  },
  {
    id: 'g2',
    src: 'https://images.unsplash.com/photo-1612528443702-f6741f70a049?w=600&h=600&fit=crop',
    alt: 'Skin care treatment',
  },
  {
    id: 'g3',
    src: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=600&fit=crop',
    alt: 'Facial treatment',
  },
  {
    id: 'g4',
    src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&h=600&fit=crop',
    alt: 'Luxury spa experience',
  },
  {
    id: 'g5',
    src: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=600&fit=crop',
    alt: 'Dermatology consultation',
  },
  {
    id: 'g6',
    src: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=600&h=600&fit=crop',
    alt: 'Beauty services',
  },
  {
    id: 'g7',
    src: 'https://images.unsplash.com/photo-1591062207790-cd1a657df08d?w=600&h=600&fit=crop',
    alt: 'Hair care treatment',
  },
  {
    id: 'g8',
    src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&h=600&fit=crop',
    alt: 'Body treatment',
  },
  {
    id: 'g9',
    src: 'https://images.unsplash.com/photo-1601758003122-53c40e686a19?w=600&h=600&fit=crop',
    alt: 'Wellness and beauty',
  },
]
