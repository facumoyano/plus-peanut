"use client"

import { Linkedin, Instagram, Facebook } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"

export function Footer() {
  const { t, lang } = useLanguage()

  const companyLinks = [
    { labelES: "Nosotros", labelEN: "About Us", href: "#nosotros" },
    { labelES: "Productos", labelEN: "Products", href: "#productos" },
    { labelES: "Calidad", labelEN: "Quality", href: "#calidad" },
    { labelES: "Contacto", labelEN: "Contact", href: "#contacto" },
  ]

  const productLinks = [
    { labelES: "Maní Crudo", labelEN: "Raw Peanuts", href: "#productos" },
    { labelES: "Maní Blancheado", labelEN: "Blanched", href: "#productos" },
    { labelES: "Maní Tostado", labelEN: "Roasted", href: "#productos" },
    { labelES: "Manteca de Maní", labelEN: "Peanut Butter", href: "#productos" },
  ]

  return (
    <footer className="bg-[#1F4D2B] text-white">
      <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/plus-peanut-logo.png"
                alt="Plus Peanut Argentina"
                width={50}
                height={50}
                className="h-12 w-12 object-contain bg-white rounded-full p-1"
              />
              <span className="font-heading text-lg font-bold">Plus Peanut</span>
            </div>
            <p className="text-sm text-white/70">{t("Maní Argentino Premium", "Premium Argentine Peanuts")}</p>
            <p className="text-sm text-white/60 leading-relaxed">
              {t(
                "Productores y exportadores de maní de la más alta calidad desde Córdoba, Argentina.",
                "Producers and exporters of the highest quality peanuts from Córdoba, Argentina.",
              )}
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="mb-4 font-heading font-semibold">{t("Empresa", "Company")}</h4>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.labelEN}>
                  <a href={link.href} className="text-sm text-white/70 transition-colors hover:text-white">
                    {lang === "ES" ? link.labelES : link.labelEN}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products Links */}
          <div>
            <h4 className="mb-4 font-heading font-semibold">{t("Productos", "Products")}</h4>
            <ul className="space-y-2">
              {productLinks.map((link) => (
                <li key={link.labelEN}>
                  <a href={link.href} className="text-sm text-white/70 transition-colors hover:text-white">
                    {lang === "ES" ? link.labelES : link.labelEN}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="mb-4 font-heading font-semibold">{t("Contacto", "Contact")}</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="mailto:comex@pluspeanut.com" className="hover:text-white transition-colors">
                  comex@pluspeanut.com
                </a>
              </li>
              <li>
                <a href="tel:+5493385441107" className="hover:text-white transition-colors">
                  +54 9 3385441107
                </a>
              </li>
              <li>Córdoba, Argentina</li>
            </ul>

            {/* Social Links */}
            <div className="mt-4 flex gap-3">
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-center gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-white/60 text-center">
            © 2026 Plus Peanut. {t("Todos los derechos reservados.", "All rights reserved.")}
          </p>
        </div>
      </div>
    </footer>
  )
}
