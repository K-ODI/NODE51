import type { MetadataRoute } from "next"
import { localePath } from "@/lib/i18n"
import { PAGES, SITE } from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(PAGES).flatMap((path) => {
    const languages = { fr: SITE + path, en: SITE + localePath("en", path) }
    return [languages.fr, languages.en].map((url) => ({ url, alternates: { languages } }))
  })
}
