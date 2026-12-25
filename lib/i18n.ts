export type Lang = "fr" | "en"

/** Les deux langues côte à côte : t("Bonjour", "Hello"). */
export type T = <V>(fr: V, en: V) => V
export const tr = (lang: Lang): T => (fr, en) => (lang === "en" ? en : fr)

/** "/faq" -> "/en/faq", "/#contact" -> "/en#contact" (inchangé en français). */
export const localePath = (lang: Lang, path: string) =>
  lang === "en" ? `/en${path}`.replace(/^\/en\/(?=[#?]|$)/, "/en") : path
