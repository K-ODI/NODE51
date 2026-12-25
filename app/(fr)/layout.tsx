import type { ReactNode } from "react"
import { SiteHtml, siteMetadata } from "@/app/_site/html"

export const metadata = siteMetadata

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteHtml lang="fr">{children}</SiteHtml>
}
