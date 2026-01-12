'use client'

import { useLanguage } from "@/contexts/language-context"
import { Shield, Award, Leaf, FileCheck } from "lucide-react"

const certifications = [
  {
    icon: Shield,
    name: "HACCP",
    description: "Hazard Analysis Critical Control Points",
  },
  {
    icon: Award,
    name: "ISO 9001",
    description: "Quality Management System",
  },
  {
    icon: Leaf,
    name: "Global G.A.P.",
    description: "Good Agricultural Practices",
  },
  {
    icon: FileCheck,
    name: "BRC",
    description: "British Retail Consortium",
  },
]

const stats = [
  { value: "20+", labelEN: "Years of Experience", labelES: "Años de Experiencia" },
  { value: "30+", labelEN: "Export Countries", labelES: "Países de Exportación" },
  { value: "100%", labelEN: "Traceability", labelES: "Trazabilidad" },
  { value: "24/7", labelEN: "Client Support", labelES: "Soporte al Cliente" },
]

const targetMarkets = [
  { nameEN: "Europe", nameES: "Europa", flag: "🇪🇺" },
  { nameEN: "Asia Pacific", nameES: "Asia Pacífico", flag: "🌏" },
  { nameEN: "Middle East", nameES: "Medio Oriente", flag: "🌍" },
  { nameEN: "Americas", nameES: "Américas", flag: "🌎" },
]

export function GlobalReachSection() {
  const { t, lang } = useLanguage()

  return (
    <section className="py-20 md:py-28 bg-[#1F4D2B]">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">
            {t("Certificaciones y Alcance Global", "Certifications & Global Reach")}
          </h2>
          <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
            {t("Cumpliendo con los más altos estándares internacionales para servir a clientes en todo el mundo.", "Meeting the highest international standards to serve clients worldwide.")}
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-16">
          {certifications.map((cert) => (
            <div
              key={cert.name}
              className="flex flex-col items-center p-6 rounded-xl bg-white/10 backdrop-blur border border-white/10 transition-all hover:bg-white/15"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F2C66D]/20 mb-4">
                <cert.icon className="h-7 w-7 text-[#F2C66D]" />
              </div>
              <h3 className="font-heading text-lg font-bold text-white">{cert.name}</h3>
              <p className="mt-1 text-sm text-white/60 text-center">{cert.description}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat) => (
            <div key={stat.labelEN} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#F2C66D]">{stat.value}</div>
              <div className="mt-2 text-sm font-medium text-white">{t(stat.labelES, stat.labelEN)}</div>
            </div>
          ))}
        </div>

        {/* Target Markets */}
        <div className="text-center">
          <h3 className="font-heading text-xl font-semibold text-white mb-6">
            {t("Nuestros mercados", "Our Markets")}
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {targetMarkets.map((market) => (
              <div
                key={market.nameEN}
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 border border-white/10"
              >
                <span className="text-2xl">{market.flag}</span>
                <span className="text-sm font-medium text-white">{t(market.nameES, market.nameEN)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
