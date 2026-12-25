import type { T } from "@/lib/i18n"

/** done : terminé · open : inscriptions ouvertes · tbc : nouvelle date à venir · final : grande finale */
export type Stage = {
  id: string // photo : public/hackathons/<id>.jpg
  status: "done" | "open" | "tbc" | "final"
  date: string
  place: string
  venue?: string
  format: string
  themes: string
}

/** Libellé enregistré en base (avec les étapes en français). */
export const stageLabel = (s: Stage) => `${s.place} — ${s.date}`

export const getStages = (t: T): Stage[] => {
  const online = t("En ligne", "Online")
  const tbc = t("Nouvelle date à venir", "New date to be announced")
  return [
    { id: "dakar", status: "done", date: t("26 oct. 2026", "26 Oct. 2026"), place: t("Dakar, Sénégal", "Dakar, Senegal"), venue: "Africa Outsourcing — Cité Keur Gorgui", format: t("Présentiel", "On site"), themes: "AI for Africa · Blockchain for Africa · Tech for Good" },
    { id: "kaolack", status: "tbc", date: tbc, place: t("Kaolack, Sénégal", "Kaolack, Senegal"), venue: t("Mairie de Kaolack", "Kaolack City Hall"), format: t("Présentiel", "On site"), themes: t("IA & Agriculture · IA & Santé · Tech for Good", "AI & Agriculture · AI & Health · Tech for Good") },
    { id: "maroc", status: "tbc", date: tbc, place: t("Maroc", "Morocco"), format: online, themes: t("IA & Mobilité · Smart City africaine · GreenTech", "AI & Mobility · African Smart Cities · GreenTech") },
    { id: "benin", status: "tbc", date: tbc, place: t("Bénin", "Benin"), format: online, themes: t("IA & Éducation · Blockchain · Tech for Good", "AI & Education · Blockchain · Tech for Good") },
    { id: "cote-divoire", status: "tbc", date: tbc, place: "Côte d'Ivoire", format: online, themes: t("IA & Fintech · Inclusion financière · Women in Tech", "AI & Fintech · Financial inclusion · Women in Tech") },
    { id: "belgique", status: "tbc", date: tbc, place: t("Belgique", "Belgium"), format: online, themes: t("IA & Données · Éthique de l'IA · Souveraineté numérique", "AI & Data · AI ethics · Digital sovereignty") },
    { id: "suisse", status: "open", date: t("Janv. 2027", "Jan. 2027"), place: t("Suisse", "Switzerland"), format: online, themes: t("Blockchain & DeFi · IA & Finance · Smart contracts", "Blockchain & DeFi · AI & Finance · Smart contracts") },
    { id: "finale", status: "final", date: t("6 avril 2027", "6 April 2027"), place: t("Dakar, Sénégal", "Dakar, Senegal"), format: t("Grande finale", "Grand final"), themes: t("Toutes thématiques · Équipes qualifiées", "All themes · Qualified teams") },
  ]
}
