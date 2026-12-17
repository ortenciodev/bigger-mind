'use client'

import { LoadingScreen } from '@/components/LoadingScreen'
import { AboutSection } from '@/sections/AboutSection'
import { AiSection } from '@/sections/AiSection'
import { Aperture } from '@/components/Aperture'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { HeroSection } from '@/sections/HeroSection'
import { ScrollProgress } from '@/components/ScrollProgress'
import { TechMarquee } from '@/sections/TechMarquee'
import { ServicesSection } from '@/sections/ServicesSection'
import { WorkSection } from '@/sections/WorkSection'
import { ProcessSection } from '@/sections/ProcessSection'
import { FaqSection } from '@/sections/FaqSection'
import { CTASection } from '@/sections/CTASection'

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <Navbar />
      <main className="overflow-clip">
        <HeroSection />
        <TechMarquee />
        <AiSection />
        <Aperture><ServicesSection /></Aperture>
        <Aperture><WorkSection /></Aperture>
        <Aperture><AboutSection /></Aperture>
        <Aperture><ProcessSection /></Aperture>
        <Aperture><CTASection /></Aperture>
        <Aperture><FaqSection /></Aperture>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
