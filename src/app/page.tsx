import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Treatments from '@/components/sections/Treatments'
import BeforeAfter from '@/components/sections/BeforeAfter'
import Specialists from '@/components/sections/Specialists'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import Testimonials from '@/components/sections/Testimonials'
import InstagramGallery from '@/components/sections/InstagramGallery'
import BookAppointment from '@/components/sections/BookAppointment'
import LocationContact from '@/components/sections/LocationContact'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Treatments />
      <BeforeAfter />
      <Specialists />
      <WhyChooseUs />
      <Testimonials />
      <InstagramGallery />
      <BookAppointment />
      <LocationContact />
    </>
  )
}
