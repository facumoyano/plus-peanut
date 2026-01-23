"use client"

import type React from "react"
import { useState } from "react"
import { Phone, Mail, Globe, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useLanguage } from "@/contexts/language-context"

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { t } = useLanguage()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      alert(t("¡Mensaje enviado! Nos pondremos en contacto pronto.", "Message sent! We will contact you soon."))
    }, 1000)
  }

  return (
    <section id="contacto" className="py-20 md:py-28 bg-[#F8F6F3]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-heading text-3xl font-bold text-[#1F4D2B] md:text-4xl">
            {t("Contáctenos", "Contact Us")}
          </h2>
          <p className="mt-4 text-lg text-[#5a7d65]">
            {t(
              "Estamos listos para atender sus consultas y necesidades comerciales.",
              "We are ready to assist with your inquiries and commercial needs.",
            )}
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          {/* Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-xl border border-[#e5e2dd] bg-white p-6 md:p-8 shadow-sm"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="nombre" className="text-[#1F4D2B]">
                    {t("Nombre completo", "Full Name")} *
                  </Label>
                  <Input
                    id="nombre"
                    placeholder={t("Juan Pérez", "John Smith")}
                    required
                    className="bg-[#F8F6F3] border-[#e5e2dd]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[#1F4D2B]">
                    Email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@company.com"
                    required
                    className="bg-[#F8F6F3] border-[#e5e2dd]"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="telefono" className="text-[#1F4D2B]">
                    {t("Teléfono", "Phone")} *
                  </Label>
                  <Input
                    id="telefono"
                    type="tel"
                    placeholder="+1 XXX XXX XXXX"
                    required
                    className="bg-[#F8F6F3] border-[#e5e2dd]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pais" className="text-[#1F4D2B]">
                    {t("País", "Country")} *
                  </Label>
                  <Input
                    id="pais"
                    placeholder={t("Argentina", "United States")}
                    required
                    className="bg-[#F8F6F3] border-[#e5e2dd]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="empresa" className="text-[#1F4D2B]">
                  {t("Empresa", "Company")} *
                </Label>
                <Input
                  id="empresa"
                  placeholder={t("Nombre de su empresa", "Your company name")}
                  required
                  className="bg-[#F8F6F3] border-[#e5e2dd]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="mensaje" className="text-[#1F4D2B]">
                  {t("Mensaje", "Message")} *
                </Label>
                <Textarea
                  id="mensaje"
                  placeholder={t("Cuéntenos sobre sus necesidades...", "Tell us about your needs...")}
                  rows={4}
                  required
                  className="bg-[#F8F6F3] border-[#e5e2dd] resize-none"
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#5a7d65]">{t("Sus datos están protegidos", "Your data is protected")}</p>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#F2C66D] text-[#1F4D2B] hover:bg-[#F2C66D]/90 font-semibold"
                >
                  {isSubmitting ? t("Enviando...", "Sending...") : t("Enviar Consulta", "Send Inquiry")}
                </Button>
              </div>
            </form>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              <h3 className="font-heading text-xl font-semibold text-[#1F4D2B]">
                {t("Información de Contacto", "Contact Information")}
              </h3>

              <div className="space-y-4">
                <a
                  href="tel:+5493385441107"
                  className="flex items-center gap-3 text-[#5a7d65] transition-colors hover:text-[#1F4D2B]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1F4D2B]/10">
                    <Phone className="h-5 w-5 text-[#1F4D2B]" />
                  </div>
                  <span>+54 9 3385441107</span>
                </a>

                <a
                  href="mailto:comex@pluspeanut.com"
                  className="flex items-center gap-3 text-[#5a7d65] transition-colors hover:text-[#1F4D2B]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1F4D2B]/10">
                    <Mail className="h-5 w-5 text-[#1F4D2B]" />
                  </div>
                  <span>comex@pluspeanut.com</span>
                </a>

                <a
                  href="https://www.pluspeanut.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#5a7d65] transition-colors hover:text-[#1F4D2B]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1F4D2B]/10">
                    <Globe className="h-5 w-5 text-[#1F4D2B]" />
                  </div>
                  <span>www.pluspeanut.com</span>
                </a>

                <div className="flex items-center gap-3 text-[#5a7d65]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1F4D2B]/10">
                    <MapPin className="h-5 w-5 text-[#1F4D2B]" />
                  </div>
                  <span>Córdoba, Argentina</span>
                </div>
              </div>

              {/* Static map embed */}
              <div className="mt-8 aspect-[4/3] overflow-hidden rounded-xl border border-[#e5e2dd]">
                <iframe
                  title="Mapa de Córdoba, Argentina"
                  src="https://maps.google.com/maps?q=C%C3%B3rdoba%2C%20Argentina&t=&z=12&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 pointer-events-none"
                  tabIndex={-1}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
