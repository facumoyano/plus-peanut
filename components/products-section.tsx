"use client"

import { ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"
import { cn } from "@/lib/utils"

const products = [
  {
    nameEN: "Plus Peanut Raw",
    nameES: "Maní Crudo",
    descriptionEN: "First-quality raw peanuts, unprocessed, ideal for industrial processing.",
    descriptionES: "Maní crudo de primera calidad, sin procesar, ideal para procesamientos industriales.",
    image: "/mani-crudo.jpg",
  },
  {
    nameEN: "Plus Peanut Blanched",
    nameES: "Maní Blancheado",
    descriptionEN: "Skinless blanched peanuts.",
    descriptionES: "Maní blancheado sin piel.",
    image: "/mani-blanched.jpg",
  },
  {
    nameEN: "Plus Peanut Roasted",
    nameES: "Maní Tostado",
    descriptionEN: "Roasted peanuts with characteristic flavor, ready for consumption or processing.",
    descriptionES: "Maní tostado con sabor característico, listo para consumo o procesamiento.",
    image: "/mani-tostado.webp",
  },
  {
    nameEN: "Plus Peanut Butter",
    nameES: "Pasta de Maní",
    descriptionEN: "Creamy and natural peanut butter, smooth and crunchy.",
    descriptionES: "Pasta de maní cremosa y natural, suave y crujiente.",
    image: "/mani-pasta.jpeg",
  },
  {
    nameEN: "Plus Peanut Oil",
    nameES: "Aceite de Maní",
    descriptionEN: "High-quality refined peanut oil for culinary and industrial use.",
    descriptionES: "Aceite de maní refinado de alta calidad para uso culinario e industrial.",
    image: "/peanut-oil-bottle-golden-clear-cooking.jpg",
  },
  {
    nameEN: "Plus Peanut Defatted Flour",
    nameES: "Harina Desgrasada",
    descriptionEN: "Defatted peanut flour, rich in protein and fiber for food applications.",
    descriptionES: "Harina de maní desgrasada, rica en proteínas y fibras para uso alimenticio.",
    image: "/peanut-flour-powder-protein-ingredient.jpg",
  },
]

export function ProductsSection() {
  const { t, lang } = useLanguage()

  return (
    <section id="productos" className="py-20 md:py-28 bg-[#F8F6F3]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-heading text-3xl font-bold text-[#1F4D2B] md:text-4xl">
            {t("Nuestros Productos", "Our Products")}
          </h2>
          <p className="mt-4 text-lg text-[#5a7d65]">
            {t(
              "Línea completa de productos de maní para satisfacer todas las necesidades industriales",
              "Complete line of peanut products to meet all industrial needs",
            )}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const useContain =
              product.nameEN === "Plus Peanut Raw" ||
              product.nameEN === "Plus Peanut Blanched"

            return (
              <Card
                key={product.nameEN}
                className="group overflow-hidden border-[#e5e2dd] bg-white p-0 pb-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={lang === "ES" ? product.nameES : product.nameEN}
                    fill
                    className={cn(
                      "transition-transform duration-500 group-hover:scale-105",
                      useContain ? "object-contain" : "object-cover",
                    )}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1F4D2B]/40 to-transparent" />
                </div>
                <CardContent className="p-5">
                  <h3 className="mb-2 font-heading text-lg font-semibold text-[#1F4D2B]">
                    {lang === "ES" ? product.nameES : product.nameEN}
                  </h3>
                  <p className="mb-4 text-sm text-[#5a7d65] leading-relaxed">
                    {lang === "ES" ? product.descriptionES : product.descriptionEN}
                  </p>
                  <a
                    href="#contacto"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#1F4D2B] transition-colors hover:text-[#2E6B3E]"
                  >
                    {t("Más información", "More Info")}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
