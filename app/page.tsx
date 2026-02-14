import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/sections/hero-section"
import { VisionSection } from "@/components/sections/vision-section"
import { ProductShowcase } from "@/components/sections/product-showcase"
import { LearningJourney } from "@/components/sections/learning-journey"
import { WorkshopsSection } from "@/components/sections/workshops-section"
import { TrustSection } from "@/components/sections/trust-section"
import { CTASection } from "@/components/sections/cta-section"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <VisionSection />
        <ProductShowcase />
        <LearningJourney />
        <WorkshopsSection />
        <TrustSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
