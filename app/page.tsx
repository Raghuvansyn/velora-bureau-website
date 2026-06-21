import Hero from '@/components/Hero'
import Capabilities from '@/components/Capabilities'
import Portfolio from '@/components/Portfolio'
import Process from '@/components/Process'
import Footer from '@/components/Footer'

export default function Page() {
  return (
    <main className="w-full bg-background">
      <Hero />
      <Capabilities />
      <Portfolio />
      <Process />
      <Footer />
    </main>
  )
}
