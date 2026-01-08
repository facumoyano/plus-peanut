import type React from "react"
import type { Metadata, Viewport } from "next"
import { Montserrat, Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { LanguageProvider } from "@/contexts/language-context"
import "./globals.css"

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
})

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Plus Peanut Argentina | Premium Argentine Peanuts",
  description:
    "Productores y exportadores de maní premium desde Córdoba, Argentina. Trazabilidad completa, calidad certificada y acompañamiento integral.",
  keywords: ["peanuts", "argentine peanuts", "maní", "exportador", "Córdoba", "Argentina", "premium peanuts"],
  authors: [{ name: "Plus Peanut Argentina" }],
  openGraph: {
    title: "Plus Peanut Argentina | Premium Argentine Peanuts",
    description: "Productores y exportadores de maní premium desde Córdoba, Argentina.",
    type: "website",
    locale: "es_AR",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#1F4D2B",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${montserrat.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased">
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
