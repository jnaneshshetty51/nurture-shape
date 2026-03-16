import { Treatment, TreatmentCategory } from '@/types'

export const treatments: Treatment[] = [
  // Skin Treatments
  {
    id: 'hydrafacial',
    name: 'HydraFacial',
    description: 'Deep cleanse, exfoliate, and hydrate in one luxurious, multi-step treatment session.',
    icon: 'Droplets',
    category: 'skin',
    tags: ['Hydration', 'Deep Cleanse', 'Anti-Aging'],
  },
  {
    id: 'acne',
    name: 'Acne Treatment',
    description: 'Targeted dermatology-led therapies that clear breakouts and prevent future scarring.',
    icon: 'Shield',
    category: 'skin',
    tags: ['Acne', 'Scar Reduction', 'Clear Skin'],
  },
  {
    id: 'chemical-peel',
    name: 'Chemical Peel',
    description: 'Reveal fresh, radiant skin with medically graded exfoliation peels tailored to your skin.',
    icon: 'Sparkles',
    category: 'skin',
    tags: ['Brightening', 'Exfoliation', 'Renewal'],
  },
  {
    id: 'pigmentation',
    name: 'Pigmentation Therapy',
    description: 'Fade dark spots and uneven skin tone with precision laser technology and targeted serums.',
    icon: 'Sun',
    category: 'skin',
    tags: ['Dark Spots', 'Even Tone', 'Laser'],
  },
  // Hair Treatments
  {
    id: 'prp',
    name: 'PRP Therapy',
    description: 'Platelet-Rich Plasma therapy to stimulate natural hair follicle regrowth and thickness.',
    icon: 'Zap',
    category: 'hair',
    tags: ['Hair Growth', 'Natural', 'Regrowth'],
  },
  {
    id: 'hairfall',
    name: 'Hair Fall Treatment',
    description: 'Diagnosis-led protocols targeting the root causes of hair loss for lasting results.',
    icon: 'Wind',
    category: 'hair',
    tags: ['Hair Loss', 'Strengthening', 'Root Cause'],
  },
  {
    id: 'gfc',
    name: 'GFC Therapy',
    description: 'Growth Factor Concentrate — next-generation hair restoration for superior density.',
    icon: 'TrendingUp',
    category: 'hair',
    tags: ['Advanced', 'Density', 'GFC'],
  },
  // Body Sculpting
  {
    id: 'coolsculpting',
    name: 'CoolSculpting',
    description: 'Freeze and permanently eliminate stubborn fat cells non-invasively without surgery.',
    icon: 'Snowflake',
    category: 'body',
    tags: ['Fat Reduction', 'Non-Surgical', 'Contouring'],
  },
  {
    id: 'weight-management',
    name: 'Weight Management',
    description: 'Medically supervised, personalised programs tailored to your unique body type and goals.',
    icon: 'Activity',
    category: 'body',
    tags: ['Weight Loss', 'Medical', 'Personalized'],
  },
  {
    id: 'body-contouring',
    name: 'Body Contouring',
    description: 'Sculpt and define with advanced radiofrequency and HIFU technologies for tightened skin.',
    icon: 'CircleDot',
    category: 'body',
    tags: ['HIFU', 'RF', 'Skin Tightening'],
  },
  // Beauty Services
  {
    id: 'facials',
    name: 'Luxury Facials',
    description: 'Signature facial rituals crafted to address your skin\'s unique needs and concerns.',
    icon: 'Heart',
    category: 'beauty',
    tags: ['Relaxing', 'Customized', 'Glowing'],
  },
  {
    id: 'waxing',
    name: 'Premium Waxing',
    description: 'Gentle, long-lasting hair removal using premium waxes with soothing post-care.',
    icon: 'Feather',
    category: 'beauty',
    tags: ['Smooth', 'Long-lasting', 'Gentle'],
  },
  {
    id: 'hair-styling',
    name: 'Hair Styling',
    description: 'Expert cuts, color, and styling by trained professionals for your best hair ever.',
    icon: 'Scissors',
    category: 'beauty',
    tags: ['Haircut', 'Colour', 'Styling'],
  },
]

export const treatmentCategories: TreatmentCategory[] = [
  { key: 'skin', label: 'Skin', description: 'Advanced dermatology for radiant, healthy skin' },
  { key: 'hair', label: 'Hair', description: 'Science-backed hair restoration and care' },
  { key: 'body', label: 'Body Sculpting', description: 'Non-invasive body transformation' },
  { key: 'beauty', label: 'Beauty', description: 'Luxurious beauty services and rituals' },
]
