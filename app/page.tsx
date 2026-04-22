import Hero from '@/components/Hero'
import ServicesRow from '@/components/ServicesRow'
import Manifeste from '@/components/Manifeste'
import Mariages from '@/components/Mariages'
import Testimonials from '@/components/Testimonials'
import InstagramSection from '@/components/InstagramSection'
import BlogSection from '@/components/BlogSection'
import ContactSection from '@/components/ContactSection'
import FaqSection from '@/components/FaqSection'

export default function Home() {
  return (
    <main>
      <Hero />
      <ServicesRow />
      <Manifeste />
      <Mariages />
      <Testimonials />
      <InstagramSection />
      <BlogSection />
      <FaqSection />
      <ContactSection />
    </main>
  )
}
