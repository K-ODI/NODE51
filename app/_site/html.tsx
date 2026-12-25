import type React from "react"
import type { Metadata } from "next"
import { Big_Shoulders, Sora, Inter } from "next/font/google"
import localFont from "next/font/local"
import { Analytics } from "@vercel/analytics/next"
import { MotionProvider } from "@/components/motion-provider"
import { SITE } from "@/lib/seo"
import type { Lang } from "@/lib/i18n"
import "../globals.css"

// Display / headings
const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
})
// Body
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})
// Titres du hero animé
const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  variable: "--font-big-shoulders",
  display: "swap",
})
// Monospace labels — self-hosted (Fontsource Space Mono, subset latin)
const spaceMono = localFont({
  src: [
    { path: "../fonts/space-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/space-mono-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/space-mono-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/space-mono-latin-700-italic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-space-mono",
  display: "swap",
})

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE),
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", type: "image/png", sizes: "48x48" },
    ],
    apple: "/apple-icon.png",
  },
}

export function SiteHtml({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${sora.variable} ${inter.variable} ${spaceMono.variable} ${bigShoulders.variable}`}>
      <body className="font-sans antialiased">
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
      </body>
    </html>
  )
}
