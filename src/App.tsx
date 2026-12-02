import { Header } from '@/components/navigation/Header'
import { Footer } from '@/components/layout/Footer'
import { About } from '@/components/sections/About'
import { Benefits } from '@/components/sections/Benefits'
import { CallToAction } from '@/components/sections/CallToAction'
import { Contact } from '@/components/sections/Contact'
import { FAQ } from '@/components/sections/FAQ'
import { Hero } from '@/components/sections/Hero'
import { Portfolio } from '@/components/sections/Portfolio'
import { Privacy } from '@/components/sections/Privacy'
import { Process } from '@/components/sections/Process'
import { Services } from '@/components/sections/Services'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'

export default function App() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Benefits />
        <Services />
        <About />
        <Portfolio />
        <Process />
        <CallToAction />
        <FAQ />
        <Contact />
        <Privacy />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
