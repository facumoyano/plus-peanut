"use client"

import { Award, CheckCircle, Headphones, Handshake, Globe, Route } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/contexts/language-context"

const benefits = [
  {
    icon: Award,
    titleEN: "Maximum Quality",
    titleES: "Máxima Calidad",
    descriptionEN: "Strict controls from production to export, meeting the most demanding international standards.",
    descriptionES:
      "Estrictos controles desde la producción hasta la exportación, cumpliendo con estándares internacionales más exigentes.",
  },
  {
    icon: CheckCircle,
    titleEN: "Comprehensive Service",
    titleES: "Servicio Integral",
    descriptionEN: "Complete solutions tailored to each client's needs - we don't just sell peanuts.",
    descriptionES: "Soluciones completas adaptadas a las necesidades de cada cliente, no solo vendemos maní.",
  },
  {
    icon: Headphones,
    titleEN: "Constant Support",
    titleES: "Acompañamiento Permanente",
    descriptionEN: "Commercial, technical and logistical support at every stage of the process.",
    descriptionES: "Soporte comercial, técnico y logístico en todo momento del proceso.",
  },
  {
    icon: Handshake,
    titleEN: "Trust & Long-term",
    titleES: "Confianza y Largo Plazo",
    descriptionEN: "Solid, lasting commercial relationships based on transparency and commitment.",
    descriptionES: "Relaciones comerciales sólidas y duraderas basadas en transparencia y compromiso.",
  },
  {
    icon: Globe,
    titleEN: "Origin & Experience",
    titleES: "Origen y Experiencia",
    descriptionEN: "We produce in Argentina with deep knowledge of the product and international market.",
    descriptionES: "Producimos en Argentina con conocimiento profundo del producto y del mercado internacional.",
  },
  {
    icon: Route,
    titleEN: "Total Traceability",
    titleES: "Trazabilidad Total",
    descriptionEN: "Complete tracking from origin to final destination with certified documentation.",
    descriptionES: "Seguimiento completo desde origen hasta destino final con documentación certificada.",
  },
]

export function BenefitsSection() {
  const { t, lang } = useLanguage()

  return (
    <section id="calidad" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-heading text-3xl font-bold text-[#1F4D2B] md:text-4xl">
            {t("¿Por qué elegirnos?", "Why Choose Us?")}
          </h2>
          <p className="mt-4 text-lg text-[#5a7d65]">
            {t(
              "Nos diferenciamos por nuestro compromiso con la excelencia en cada etapa",
              "We differentiate ourselves through our commitment to excellence at every stage",
            )}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <Card
              key={benefit.titleEN}
              className="group border-[#e5e2dd] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#1F4D2B]/10">
                  <benefit.icon className="h-6 w-6 text-[#1F4D2B]" />
                </div>
                <h3 className="mb-2 font-heading text-lg font-semibold text-[#1F4D2B]">
                  {lang === "ES" ? benefit.titleES : benefit.titleEN}
                </h3>
                <p className="text-sm text-[#5a7d65] leading-relaxed">
                  {lang === "ES" ? benefit.descriptionES : benefit.descriptionEN}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
