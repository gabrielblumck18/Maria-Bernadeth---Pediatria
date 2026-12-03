import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Credentials from '@/components/sections/Credentials'
import Consultation from '@/components/sections/Consultation'
import Insurance from '@/components/sections/Insurance'
import Location from '@/components/sections/Location'
import FAQ from '@/components/sections/FAQ'
import Contact from '@/components/sections/Contact'

export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <About />
      <Credentials />
      <Consultation />
      <Insurance />
      <Location />
      <FAQ />
      <Contact />
    </main>
  )
}
