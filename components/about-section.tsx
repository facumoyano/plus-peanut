"use client"

import { MapPin } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"

export function AboutSection() {
  const { t } = useLanguage()

  return (
    <section id="nosotros" className="py-20 md:py-28 bg-[#F8F6F3]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16 items-center">
          {/* Text Content - 60% */}
          <div className="lg:col-span-3 space-y-6">
            <h2 className="font-heading text-3xl font-bold text-[#1F4D2B] md:text-4xl">
              {t("Calidad desde el Origen", "Quality from the Source")}
            </h2>

            <p className="text-lg text-[#1F4D2B] leading-relaxed">
              {t(
                "Somos una empresa productora y exportadora de maní en Argentina, con foco en mercados internacionales. Nuestro diferencial principal es ofrecer un servicio integral, acompañando a nuestros clientes en cada etapa del proceso, desde el origen hasta el destino final.",
                "We are a peanut production and export company based in Argentina, focused on international markets. Our main differentiator is offering a comprehensive service, accompanying our clients at every stage of the process, from origin to final destination.",
              )}
            </p>

            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-[#F2C66D]" />
              <span className="font-medium text-[#1F4D2B]">
                {t(
                  "Córdoba, Argentina - Uno de los principales productores mundiales",
                  "Córdoba, Argentina - One of the world's top producers",
                )}
              </span>
            </div>
          </div>

          {/* Image - 40% */}
          <div className="lg:col-span-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-xl">
              <Image
                src="/modern-peanut-processing-facility-quality-control-.jpg"
                alt="Plus Peanut production facility"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F4D2B]/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
