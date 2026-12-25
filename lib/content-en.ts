/**
 * Traductions anglaises du contenu saisi dans l'admin (clé = texte français exact).
 * ponytail: dictionnaire en dur ; un texte absent s'affiche en français sur /en. Ajouter des colonnes *_en si l'équipe publie souvent.
 */
const EN: Record<string, string> = {
  "Accueil & Enregistrement": "Welcome & Registration",
  "Accès aux stands et informations": "Access to stands and information",
  "Cérémonie d'ouverture officielle": "Official opening ceremony",
  "Discours des invités d'honneur": "Addresses by guests of honour",
  "Keynote d'ouverture": "Opening keynote",
  "Intervenants annoncés prochainement": "Speakers to be announced",
  "Panels thématiques": "Thematic panels",
  "Débats sur les enjeux technologiques africains": "Debates on Africa's technology challenges",
  "Masterclasses & Sessions parallèles": "Masterclasses & Parallel sessions",
  "Formations intensives certifiantes": "Intensive certified training",
  "Déjeuner & Job Fair": "Lunch & Job Fair",
  "Rencontres entre entreprises et talents": "Companies meet talent",
  "Pitch Battle Startups": "Startup Pitch Battle",
  "50 startups africaines pitchent devant un jury d'investisseurs": "50 African startups pitch to a jury of investors",
  "Finale Hackathons & Remise des Prix": "Hackathon Final & Prize-giving",
  "Résultats et récompenses des hackathons du NODE51 Tour": "Results and awards from the NODE51 Tour hackathons",
  "Keynote de clôture": "Closing keynote",
  "Message final et perspectives": "Closing message and outlook",
  "Gala VIP & NODE51 Awards": "VIP Gala & NODE51 Awards",
  "Soirée prestigieuse, NODE51 Awards en 10 catégories d'excellence": "Gala evening, NODE51 Awards in 10 categories",
  Accueil: "Welcome",
  Cérémonie: "Ceremony",
  Finale: "Final",
  "Relations Presse Internationale": "International press relations",
  "Relations Presse Francophone": "French-language press relations",
  "Accréditations Médias": "Media accreditation",
  "IA & DATA": "AI & DATA",
  "Lancement officiel de NODE 51": "NODE 51 officially launched",
  "Dakar accueillera NODE 51, journée dédiée à la tech, à l'innovation et à la souveraineté numérique africaines, le 6 avril 2027.":
    "Dakar will host NODE 51, a day dedicated to African tech, innovation and digital sovereignty, on 6 April 2027.",
}

export const dbText = (lang: string, fr: string | null) =>
  (lang === "en" && fr && EN[fr.replaceAll("’", "'")]) || fr
