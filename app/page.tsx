import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { StatsBar } from "@/components/stats-bar"
import { AIHubSection } from "@/components/ai-hub-section"
import { FeaturesGrid } from "@/components/features-grid"
import { TechStack } from "@/components/tech-stack"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background">
      <div className="gradient-mesh fixed inset-0 -z-10" />
      <Navbar />
      <HeroSection />
      <StatsBar />
      <AIHubSection />
      <FeaturesGrid />
      <TechStack />
      <Footer />
    </main>
  )
}
