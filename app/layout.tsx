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
    "Producers and exporters of premium peanuts from Cordoba, Argentina. Full traceability, certified quality, and end-to-end support.",
  keywords: [
    "peanuts",
    "argentine peanuts",
    "peanut exporter",
    "Cordoba",
    "Argentina",
    "premium peanuts",
    "industrial peanuts",
    "b2b",
    "traceability",
    "certified quality",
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
      "Producers and exporters of premium peanuts from Cordoba, Argentina. B2B solutions with full traceability and international certifications.",
    url: siteUrl,
    siteName: "Plus Peanut Argentina",
    images: [
      {
        url: previewImage,
        alt: "Plus Peanut Argentina logo",
        width: 1200,
        height: 630,
        type: "image/png",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Plus Peanut Argentina | Premium Argentine Peanuts",
    description:
      "We export premium peanuts from Cordoba with certified quality and end-to-end support for B2B clients.",
    images: [
      {
        url: previewImage,
        alt: "Plus Peanut Argentina logo",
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
    <html lang="en" className={`${montserrat.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased">
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
