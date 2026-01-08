"use client"

import { CheckCircle2 } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"

const differentiators = [
  { en: "Superior certified quality", es: "Calidad superior certificada" },
  { en: "Complete documented traceability", es: "Trazabilidad completa documentada" },
  { en: "Comprehensive support", es: "Acompañamiento integral" },
  { en: "Specialized technical assistance", es: "Soporte técnico especializado" },
]

const processSteps = [
  {
    step: "01",
    titleEN: "Production",
    titleES: "Producción",
    descEN: "Controlled cultivation in Córdoba",
    descES: "Cultivo controlado en Córdoba",
  },
  {
    step: "02",
    titleEN: "Processing",
    titleES: "Procesamiento",
    descEN: "Certified facilities",
    descES: "Instalaciones certificadas",
  },
  {
    step: "03",
    titleEN: "Quality Control",
    titleES: "Control de Calidad",
    descEN: "International standards",
    descES: "Estándares internacionales",
  },
  {
    step: "04",
    titleEN: "Export",
    titleES: "Exportación",
    descEN: "Integrated global logistics",
    descES: "Logística global integrada",
  },
]

export function DifferentiatorsSection() {
  const { t, lang } = useLanguage()

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left - Image */}
          <div className="order-2 lg:order-1">
            <div className="relative aspect-square overflow-hidden rounded-xl shadow-xl">
              <Image
                src="/cargo-ship-container-port-international-shipping-l.jpg"
                alt="Plus Peanut global export operations"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F4D2B]/30 to-transparent" />
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-8 order-1 lg:order-2">
            <div>
              <h2 className="font-heading text-3xl font-bold text-[#1F4D2B] md:text-4xl">
                {t("Del Campo al Mundo", "From Field to World")}
              </h2>
              <p className="mt-4 text-lg text-[#5a7d65]">
                {t(
                  "Nuestro proceso garantiza la máxima calidad en cada etapa, desde la producción hasta la entrega internacional.",
                  "Our process guarantees maximum quality at every stage, from production to international delivery.",
                )}
              </p>
            </div>

            {/* Differentiators List */}
            <div className="space-y-3">
              {differentiators.map((item) => (
                <div key={item.en} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#F2C66D] flex-shrink-0" />
                  <span className="text-[#1F4D2B] font-medium">{lang === "ES" ? item.es : item.en}</span>
                </div>
              ))}
            </div>

            {/* Process Timeline */}
            <div className="grid grid-cols-2 gap-4">
              {processSteps.map((step) => (
                <div
                  key={step.step}
                  className="rounded-lg border border-[#e5e2dd] bg-[#F8F6F3] p-4 transition-colors hover:border-[#1F4D2B]/30"
                >
                  <span className="text-2xl font-bold text-[#F2C66D]">{step.step}</span>
                  <h4 className="mt-1 font-heading font-semibold text-[#1F4D2B]">
                    {lang === "ES" ? step.titleES : step.titleEN}
                  </h4>
                  <p className="mt-1 text-xs text-[#5a7d65]">{lang === "ES" ? step.descES : step.descEN}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
