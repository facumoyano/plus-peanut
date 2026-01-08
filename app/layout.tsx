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

const siteUrl = "https://plus-peanut.vercel.app"
const previewImage = `${siteUrl}/plus-peanut-logo.png`

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Plus Peanut Argentina | Premium Argentine Peanuts",
    template: "%s | Plus Peanut Argentina",
  },
  description:
    "Productores y exportadores de maní premium desde Córdoba, Argentina. Trazabilidad completa, calidad certificada y acompañamiento integral.",
  keywords: [
    "peanuts",
    "argentine peanuts",
    "maní",
    "exportador",
    "Córdoba",
    "Argentina",
    "premium peanuts",
    "industrial peanuts",
    "b2b",
  ],
  authors: [{ name: "Plus Peanut Argentina" }],
  creator: "Plus Peanut Argentina",
  publisher: "Plus Peanut Argentina",
  generator: "v0.app",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Plus Peanut Argentina | Premium Argentine Peanuts",
    description:
      "Productores y exportadores de maní premium desde Córdoba, Argentina. Soluciones B2B con trazabilidad completa y certificaciones internacionales.",
    url: siteUrl,
    siteName: "Plus Peanut Argentina",
    images: [
      {
        url: previewImage,
        alt: "Logo de Plus Peanut Argentina",
        width: 1200,
        height: 630,
        type: "image/png",
      },
    ],
    type: "website",
    locale: "es_AR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Plus Peanut Argentina | Premium Argentine Peanuts",
    description:
      "Exportamos maní premium desde Córdoba con calidad certificada y acompañamiento integral para clientes B2B.",
    images: [
      {
        url: previewImage,
        alt: "Logo de Plus Peanut Argentina",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/icon.svg" },
      { url: "/icon-light-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-dark-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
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
