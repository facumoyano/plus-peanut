"use client"

import { Truck, Users, ShieldCheck, Clock } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

const stats = [
  {
    value: "20+",
    labelEN: "Years of Experience",
    labelES: "Años de Experiencia",
    icon: Clock,
  },
  {
    value: "30+",
    labelEN: "Export Countries",
    labelES: "Países de Exportación",
    icon: Truck,
  },
  {
    value: "100%",
    labelEN: "Traceability",
    labelES: "Trazabilidad",
    icon: ShieldCheck,
  },
  {
    value: "24/7",
    labelEN: "Client Support",
    labelES: "Soporte al Cliente",
    icon: Users,
  },
]

const targetMarkets = [
  { nameEN: "Europe", nameES: "Europa", flag: "🇪🇺" },
  { nameEN: "Asia Pacific", nameES: "Asia Pacífico", flag: "🌏" },
  { nameEN: "Middle East", nameES: "Medio Oriente", flag: "🌍" },
  { nameEN: "Americas", nameES: "Américas", flag: "🌎" },
]

const services = [
  {
    titleEN: "Customized Logistics",
    titleES: "Logística Personalizada",
    descEN: "Complete door-to-door shipping solutions tailored to your needs",
    descES: "Soluciones de envío puerta a puerta adaptadas a sus necesidades",
  },
  {
    titleEN: "Flexible Packaging",
    titleES: "Empaque Flexible",
    descEN: "Custom packaging options from bulk to retail-ready formats",
    descES: "Opciones de empaque desde granel hasta formatos listos para retail",
  },
  {
    titleEN: "Quality Assurance",
    titleES: "Garantía de Calidad",
    descEN: "Complete documentation and certifications for every shipment",
    descES: "Documentación completa y certificaciones para cada envío",
  },
  {
    titleEN: "Dedicated Support",
    titleES: "Soporte Dedicado",
    descEN: "Personal account manager for seamless communication",
    descES: "Gerente de cuenta personal para comunicación fluida",
  },
]

export function GlobalReachSection() {
  const { t, lang } = useLanguage()

  return (
    <section className="py-20 md:py-28 bg-[#1F4D2B]">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">
            {t("Alcance Global y Servicios", "Global Reach & Services")}
          </h2>
          <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
            {t(
              "Conectamos la calidad argentina con mercados de todo el mundo",
              "Connecting Argentine quality with markets worldwide",
            )}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat) => (
            <div key={stat.labelEN} className="text-center p-6 rounded-xl bg-white/5 border border-white/10">
              <stat.icon className="h-8 w-8 text-[#F2C66D] mx-auto mb-3" />
              <div className="text-4xl md:text-5xl font-bold text-[#F2C66D]">{stat.value}</div>
              <div className="mt-2 text-sm font-medium text-white">{lang === "ES" ? stat.labelES : stat.labelEN}</div>
            </div>
          ))}
        </div>

        {/* Services Grid - Replacing certifications */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-16">
          {services.map((service) => (
            <div
              key={service.titleEN}
              className="p-6 rounded-xl bg-white/10 backdrop-blur border border-white/10 transition-all hover:bg-white/15"
            >
              <h3 className="font-heading text-lg font-bold text-white mb-2">
                {lang === "ES" ? service.titleES : service.titleEN}
              </h3>
              <p className="text-sm text-white/70">{lang === "ES" ? service.descES : service.descEN}</p>
            </div>
          ))}
        </div>

        {/* Target Markets */}
        <div className="text-center">
          <h3 className="font-heading text-xl font-semibold text-white mb-6">
            {t("Nuestros Mercados", "Our Markets")}
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {targetMarkets.map((market) => (
              <div
                key={market.nameEN}
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 border border-white/10"
              >
                <span className="text-2xl">{market.flag}</span>
                <span className="text-sm font-medium text-white">{lang === "ES" ? market.nameES : market.nameEN}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
