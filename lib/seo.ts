import type { Metadata } from "next"
import { localePath, type Lang } from "@/lib/i18n"

export const SITE = "https://www.node51.io"

type Entry = Record<Lang, [title: string, description: string]>

export const PAGES: Record<string, Entry> = {
  "/": {
    fr: ["NODE 51 | Sommet tech africain, Dakar, 6 avril 2027", "African Tech, Innovation & Sovereignty Day : IA, blockchain, greentech, IoT et Women in Tech. Le 6 avril 2027 à Dakar, Sénégal. Préinscriptions ouvertes."],
    en: ["NODE 51 | African tech summit, Dakar, 6 April 2027", "African Tech, Innovation & Sovereignty Day: AI, blockchain, greentech, IoT and Women in Tech. 6 April 2027 in Dakar, Senegal. Pre-registration is open."],
  },
  "/participer": {
    fr: ["Participer | NODE 51", "Préinscrivez-vous à NODE 51 : visiteur, startup, investisseur, exposant, speaker ou média. Dakar, 6 avril 2027."],
    en: ["Take part | NODE 51", "Pre-register for NODE 51 as a visitor, startup, investor, exhibitor, speaker or journalist. Dakar, 6 April 2027."],
  },
  "/programme": {
    fr: ["Programme | NODE 51", "Le programme prévisionnel de NODE 51 : keynotes, panels, pitchs, masterclasses et finale des hackathons."],
    en: ["Programme | NODE 51", "The provisional NODE 51 programme: keynotes, panels, pitches, masterclasses and the hackathon final."],
  },
  "/speakers": {
    fr: ["Speakers | NODE 51", "Intervenants de NODE 51 et appel à candidatures pour prendre la parole à Dakar le 6 avril 2027."],
    en: ["Speakers | NODE 51", "NODE 51 speakers and call for speakers for Dakar on 6 April 2027."],
  },
  "/presse": {
    fr: ["Espace presse | NODE 51", "Communiqués, kit média, contacts presse et accréditations pour NODE 51."],
    en: ["Press room | NODE 51", "Press releases, media kit, press contacts and accreditation for NODE 51."],
  },
  "/faq": {
    fr: ["FAQ | NODE 51", "Inscriptions, accès au CICAD, partenariats : les réponses aux questions fréquentes sur NODE 51."],
    en: ["FAQ | NODE 51", "Registration, getting to the CICAD, partnerships: answers to common questions about NODE 51."],
  },
  "/accessibilite": {
    fr: ["Accès et accessibilité | NODE 51", "Venir au CICAD de Diamniadio et dispositifs d'accessibilité prévus pour NODE 51."],
    en: ["Venue and accessibility | NODE 51", "Getting to the CICAD in Diamniadio and accessibility services planned for NODE 51."],
  },
  "/mentions-legales": {
    fr: ["Mentions légales | NODE 51", "Informations légales du site node51.io."],
    en: ["Legal notice | NODE 51", "Legal information about node51.io."],
  },
  "/confidentialite": {
    fr: ["Confidentialité | NODE 51", "Comment NODE 51 collecte, utilise et protège vos données personnelles."],
    en: ["Privacy policy | NODE 51", "How NODE 51 collects, uses and protects your personal data."],
  },
}

export function pageMeta(lang: Lang, path: string): Metadata {
  const [title, description] = PAGES[path][lang]
  const url = localePath(lang, path)
  const image = { url: `/og-${lang}.jpg`, width: 1200, height: 630, alt: "NODE 51 — Dakar 2027" }
  return {
    title,
    description,
    alternates: { canonical: url, languages: { fr: path, en: localePath("en", path), "x-default": path } },
    openGraph: { title, description, url, siteName: "NODE 51", type: "website", locale: lang === "en" ? "en_GB" : "fr_FR", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  }
}
