"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Shield, Award, Globe } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section id="inicio" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/aerial-view-of-green-peanut-plantation-field-agric.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-[#1F4D2B]/75" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 py-24 md:px-6">
        <div className="mx-auto max-w-4xl text-center">

          <Badge variant="secondary" className="mb-6 bg-[#F2C66D]/20 text-[#F2C66D] border-[#F2C66D]/30">
            {t("Maní Argentino Premium", "Premium Argentine Peanuts")}
          </Badge>

          <h1 className="mb-6 font-heading text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl text-balance">
            {t("Maní Argentino Premium para el Mundo", "Premium Argentine Peanuts for the World")}
          </h1>

          <p className="mb-8 text-lg text-white/80 md:text-xl text-pretty max-w-2xl mx-auto">
            {t(
              "Trazabilidad completa, calidad certificada y acompañamiento integral desde el origen hasta el destino.",
              "Complete traceability, certified quality, and comprehensive support from origin to destination.",
            )}
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="w-full bg-[#F2C66D] text-[#1F4D2B] hover:bg-[#F2C66D]/90 font-semibold sm:w-auto"
            >
              <a href="#contacto">{t("Solicitar Cotización", "Request Quote")}</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full border-white/30 bg-transparent text-white hover:bg-white/10 sm:w-auto"
            >
              <a href="#nosotros">{t("Conocer Más", "Learn More")}</a>
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-6 md:gap-12">
            <div className="flex items-center gap-2 text-white/80">
              <Shield className="h-5 w-5 text-[#F2C66D]" />
              <span className="text-sm font-medium">{t("Producto de Argentina", "Product of Argentina")}</span>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <Award className="h-5 w-5 text-[#F2C66D]" />
              <span className="text-sm font-medium">{t("Calidad Certificada", "Certified Quality")}</span>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <Globe className="h-5 w-5 text-[#F2C66D]" />
              <span className="text-sm font-medium">{t("Exportación Global", "Global Export")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
