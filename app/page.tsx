import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { BenefitsSection } from "@/components/benefits-section"
import { ProductsSection } from "@/components/products-section"
import { DifferentiatorsSection } from "@/components/differentiators-section"
import { GlobalReachSection } from "@/components/global-reach-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { GallerySection } from "@/components/gallery-section"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <AboutSection />
      <BenefitsSection />
      <ProductsSection />
      <DifferentiatorsSection />
      <GlobalReachSection />
      <GallerySection />
      <ContactSection />
      <Footer />
    </main>
  )
}
