import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Marquee from '@/components/Marquee'
import Services from '@/components/Services'
import Work from '@/components/Work'
import Process from '@/components/Process'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Page() {
  return (
    <main className="w-full" style={{ backgroundColor: '#FAFAF7', color: '#1B1B1B' }}>
      <Nav />
      <Hero />
      <Marquee />
      <Services />
      <Work />
      <Process />
      <Contact />
      <Footer />
    </main>
  )
}
