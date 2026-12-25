"use client"

import { usePathname } from "next/navigation"
import { localePath, tr, type Lang } from "@/lib/i18n"

/** La langue vient de l'URL : tout ce qui est sous /en est en anglais. */
export function useLang() {
  const pathname = usePathname() ?? "/"
  const lang: Lang = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr"
  const other = lang === "en" ? pathname.slice(3) || "/" : localePath("en", pathname)
  return { lang, t: tr(lang), href: (path: string) => localePath(lang, path), other }
}
