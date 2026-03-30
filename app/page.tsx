import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { MenuSection } from "@/components/menu-section"
import { ExperienceSection } from "@/components/experience-section"
import { ReviewsSection } from "@/components/reviews-section"
import { LocationSection } from "@/components/location-section"
import { FinalCTA } from "@/components/final-cta"
import { Header } from "@/components/header"
import { MobileCallButton } from "@/components/mobile-call-button"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <AboutSection />
      <MenuSection />
      <ExperienceSection />
      <ReviewsSection />
      <LocationSection />
      <FinalCTA />
      <MobileCallButton />
    </main>
  )
}
