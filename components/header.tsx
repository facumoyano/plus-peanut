"use client"

import { useState } from "react"
import { Menu, X, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { lang, setLang, t } = useLanguage()

  const navItems = [
    { labelES: "Inicio", labelEN: "Home", href: "#inicio" },
    { labelES: "Nosotros", labelEN: "About", href: "#nosotros" },
    { labelES: "Calidad", labelEN: "Quality", href: "#calidad" },
    { labelES: "Productos", labelEN: "Products", href: "#productos" },
    { labelES: "Galería", labelEN: "Gallery", href: "#galeria" },
    { labelES: "Contacto", labelEN: "Contact", href: "#contacto" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#1F4D2B]/10 bg-[#F8F6F3]/95 backdrop-blur supports-[backdrop-filter]:bg-[#F8F6F3]/80">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <a href="#inicio" className="flex items-center gap-3">
          <Image
            src="/plus-peanut-logo.png"
            alt="Plus Peanut Argentina"
            width={60}
            height={60}
            className="h-14 w-14 object-contain"
          />
          <span className="hidden font-heading text-lg font-bold text-[#1F4D2B] sm:inline-block">Plus Peanut</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#5a7d65] transition-colors hover:text-[#1F4D2B]"
            >
              {lang === "ES" ? item.labelES : item.labelEN}
            </a>
          ))}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLang(lang === "ES" ? "EN" : "ES")}
            className="hidden items-center gap-1.5 rounded-full border border-[#1F4D2B]/20 px-3 py-1.5 text-sm font-medium text-[#1F4D2B] transition-colors hover:bg-[#1F4D2B]/5 sm:flex"
          >
            <Globe className="h-4 w-4" />
            {lang === "ES" ? "EN" : "ES"}
          </button>

          {/* CTA Button */}
          <Button
            asChild
            className="hidden bg-[#F2C66D] text-[#1F4D2B] hover:bg-[#F2C66D]/90 font-semibold sm:inline-flex"
          >
            <a href="#contacto">{t("Contacto", "Contact")}</a>
          </Button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#1F4D2B] md:hidden"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-300 ease-in-out md:hidden",
          isOpen ? "max-h-96" : "max-h-0",
        )}
      >
        <nav className="flex flex-col gap-4 border-t border-[#1F4D2B]/10 bg-[#F8F6F3] px-4 py-6">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-sm font-medium text-[#5a7d65] transition-colors hover:text-[#1F4D2B]"
            >
              {lang === "ES" ? item.labelES : item.labelEN}
            </a>
          ))}
          <div className="flex items-center gap-4 pt-4 border-t border-[#1F4D2B]/10">
            <button
              onClick={() => setLang(lang === "ES" ? "EN" : "ES")}
              className="flex items-center gap-1.5 rounded-full border border-[#1F4D2B]/20 px-3 py-1.5 text-sm font-medium text-[#1F4D2B]"
            >
              <Globe className="h-4 w-4" />
              {lang === "ES" ? "English" : "Español"}
            </button>
            <Button asChild className="flex-1 bg-[#F2C66D] text-[#1F4D2B] hover:bg-[#F2C66D]/90 font-semibold">
              <a href="#contacto">{t("Contacto", "Contact")}</a>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}
