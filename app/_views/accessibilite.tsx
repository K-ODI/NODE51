import { localePath, tr, type Lang } from "@/lib/i18n"
import { Navigation } from "@/components/navigation"
import { PageHeader } from "@/components/page-header"
import { Footer } from "@/components/footer"
import Link from "next/link"

export function AccessibiliteView({ lang }: { lang: Lang }) {
  const t = tr(lang)
  const href = (path: string) => localePath(lang, path)
  const accessFeatures = [
    {
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="16" cy="8" r="4" />
          <path d="M16 14v6M12 28l4-8 4 8M8 20h16" />
        </svg>
      ),
      title: t("MOBILITÉ RÉDUITE", "REDUCED MOBILITY"),
      features: [
        t("Rampes d'accès à toutes les entrées", "Ramps at all entrances"),
        t("Ascenseurs panoramiques", "Panoramic lifts"),
        t("Places PMR réservées en salle plénière", "Reserved wheelchair spaces in the plenary hall"),
        t("Toilettes adaptées à chaque niveau", "Accessible toilets on every level"),
        t("Parking PMR proche des entrées", "Accessible parking near the entrances"),
      ],
    },
    {
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="16" cy="16" r="10" />
          <circle cx="16" cy="16" r="4" />
          <path d="M16 2v4M16 26v4M2 16h4M26 16h4" />
        </svg>
      ),
      title: t("DÉFICIENCE VISUELLE", "VISUAL IMPAIRMENT"),
      features: [
        t("Signalétique en braille", "Braille signage"),
        t("Bandes podotactiles", "Tactile paving"),
        t("Application audio-description", "Audio description app"),
        t("Accompagnateurs sur demande", "Guides on request"),
        t("Documents en gros caractères", "Large-print documents"),
      ],
    },
    {
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6 12c0-5.5 4.5-10 10-10s10 4.5 10 10v2c0 2-1 4-3 5l-3 2v3H12v-3l-3-2c-2-1-3-3-3-5v-2z" />
          <path d="M12 26h8v4H12z" />
          <path d="M10 14h2M20 14h2" />
        </svg>
      ),
      title: t("DÉFICIENCE AUDITIVE", "HEARING IMPAIRMENT"),
      features: [
        t("Boucles magnétiques en salles", "Induction loops in the rooms"),
        t("Interprètes en langue des signes sur les keynotes", "Sign language interpreters for keynotes"),
        t("Sous-titrage en temps réel", "Live captioning"),
        t("Alertes visuelles", "Visual alerts"),
        t("Personnel formé", "Trained staff"),
      ],
    },
    {
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="16" cy="16" r="12" />
          <path d="M16 8v4M12 20h8M10 14l2 2M20 14l-2 2" />
          <circle cx="16" cy="16" r="2" />
        </svg>
      ),
      title: t("NEURODIVERSITÉ", "NEURODIVERSITY"),
      features: [
        t("Espaces calmes dédiés", "Dedicated quiet spaces"),
        t("Programme en format simplifié", "Simplified programme"),
        t("Signalétique claire et pictogrammes", "Clear signage and pictograms"),
        t("Casques anti-bruit disponibles", "Noise-cancelling headsets available"),
        t("Parcours balisés", "Marked routes"),
      ],
    },
  ]

  const transportModes = [
    {
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="4" y="8" width="24" height="16" rx="2" />
          <path d="M4 14h24M10 20v4M22 20v4M8 12h4M20 12h4" />
        </svg>
      ),
      title: t("TER", "TER TRAIN"),
      description: t("Train Express Régional depuis Dakar, arrêt Diamniadio.", "Regional Express Train from Dakar, Diamniadio stop."),
    },
    {
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M16 4l12 8-4 14H8L4 12l12-8z" />
          <circle cx="16" cy="14" r="3" />
          <path d="M14 20h4v4h-4z" />
        </svg>
      ),
      title: t("AÉROPORT", "AIRPORT"),
      description: t("AIBD à environ 20 min. Taxis disponibles, informations navettes à venir.", "AIBD airport is about 20 min away. Taxis available, shuttle details to follow."),
    },
    {
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6 20h20v4H6z" />
          <path d="M8 14h16l2 6H6l2-6z" />
          <circle cx="10" cy="26" r="2" />
          <circle cx="22" cy="26" r="2" />
          <path d="M12 14v-4h8v4" />
        </svg>
      ),
      title: t("VOITURE", "CAR"),
      description: t("Autoroute à péage Dakar-AIBD. 30 km du centre-ville. Parking 200 places.", "Dakar–AIBD toll motorway. 30 km from the city centre. 200 parking spaces."),
    },
  ]

  const venueInfo = {
    name: "CICAD",
    fullName: t("Centre International de Conférences Abdou Diouf", "Abdou Diouf International Conference Centre"),
    location: t("Diamniadio, Dakar, Sénégal", "Diamniadio, Dakar, Senegal"),
    surface: "14 700 m²",
    capacity: t("1 500 places", "1,500 seats"),
    parking: t("200 places", "200 spaces"),
    restaurants: t("470 couverts", "470 covers"),
    features: [
      t("8 cabines de traduction simultanée", "8 simultaneous interpreting booths"),
      t("6 salons VIP de 100 m²", "6 VIP lounges of 100 m²"),
      t("Centre média 120 places", "120-seat media centre"),
      t("Technologie audio/vidéo dernière génération", "Latest-generation audio/video technology"),
      t("Climatisation intégrale", "Full air conditioning"),
      t("Wifi haut débit dans tout le complexe", "High-speed Wi-Fi throughout"),
    ],
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <PageHeader
        title={t("ACCÈS & ACCESSIBILITÉ", "VENUE & ACCESSIBILITY")}
        subtitle={t("NODE 51 prépare un événement inclusif et accessible à tous. Voici le lieu et les dispositifs prévus.", "NODE 51 is preparing an inclusive event that is accessible to all. Here are the venue and the services planned.")}
        breadcrumb={t("ACCÈS & ACCESSIBILITÉ", "VENUE & ACCESSIBILITY")}
      />

      {/* Venue info */}
      <section className="px-6 lg:px-12 py-16 lg:py-24 border-b border-border">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <span className="text-6xl font-black text-stroke text-primary">◉</span>
              <div>
                <h2 className="text-2xl font-black text-foreground">{venueInfo.name}</h2>
                <p className="text-sm text-muted-foreground">{venueInfo.fullName}</p>
              </div>
            </div>

            <p className="text-muted-foreground mb-8 leading-relaxed">
              {t("Inauguré en 2014, le CICAD est l'un des centres de conférences les plus modernes d'Afrique de l'Ouest.", "Opened in 2014, the CICAD is one of the most modern conference centres in West Africa.")}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 bg-card border border-border">
                <span className="font-mono text-xs text-muted-foreground">{t("SURFACE", "FLOOR AREA")}</span>
                <p className="text-xl font-black text-foreground">{venueInfo.surface}</p>
              </div>
              <div className="p-4 bg-card border border-border">
                <span className="font-mono text-xs text-muted-foreground">{t("CAPACITÉ", "CAPACITY")}</span>
                <p className="text-xl font-black text-foreground">{venueInfo.capacity}</p>
              </div>
              <div className="p-4 bg-card border border-border">
                <span className="font-mono text-xs text-muted-foreground">PARKING</span>
                <p className="text-xl font-black text-foreground">{venueInfo.parking}</p>
              </div>
              <div className="p-4 bg-card border border-border">
                <span className="font-mono text-xs text-muted-foreground">{t("RESTAURATION", "CATERING")}</span>
                <p className="text-xl font-black text-foreground">{venueInfo.restaurants}</p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border p-8">
            <h3 className="text-lg font-black text-foreground mb-6">{t("ÉQUIPEMENTS DU CICAD", "CICAD FACILITIES")}</h3>
            <ul className="space-y-3">
              {venueInfo.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-muted-foreground">
                  <span className="w-1.5 h-1.5 bg-primary mt-2 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Access features */}
      <section className="px-6 lg:px-12 py-16 lg:py-24">
        <h2 className="text-3xl lg:text-4xl font-black text-foreground mb-12 text-center">
          {t("DISPOSITIFS PRÉVUS", "PLANNED")}
          <br />
          <span className="text-stroke text-primary">{t("D'ACCESSIBILITÉ", "ACCESSIBILITY SERVICES")}</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {accessFeatures.map((category, i) => (
            <div key={i} className="border border-border p-8 hover:border-primary/50 transition-colors">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 border border-primary flex items-center justify-center text-primary">
                  {category.icon}
                </div>
                <h3 className="text-lg font-black text-foreground">{category.title}</h3>
              </div>

              <ul className="space-y-3">
                {category.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 text-muted-foreground">
                    <span className="w-1 h-1 bg-primary shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Transport */}
      <section className="px-6 lg:px-12 py-16 lg:py-24 bg-card border-y border-border">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-black text-foreground mb-8 text-center">
            {t("ACCÈS AU", "GETTING TO THE")} <span className="text-stroke text-primary">CICAD</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {transportModes.map((mode, i) => (
              <div key={i} className="text-center p-6">
                <div className="w-16 h-16 mx-auto mb-4 border border-primary flex items-center justify-center text-primary">
                  {mode.icon}
                </div>
                <h3 className="font-black text-foreground mb-2">{mode.title}</h3>
                <p className="text-sm text-muted-foreground">{mode.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special needs contact */}
      <section className="px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-black text-foreground mb-6">{t("BESOINS SPÉCIFIQUES ?", "SPECIFIC NEEDS?")}</h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            {t("Écrivez-nous pour préparer votre venue et nous signaler vos besoins particuliers.", "Write to us to plan your visit and tell us about any specific needs.")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:contact@node51.io"
              className="px-8 py-4 bg-primary text-primary-foreground font-mono text-sm tracking-wider hover:bg-primary/90 transition-colors"
            >
              contact@node51.io
            </a>
            <Link
              href={href("/#contact")}
              className="px-8 py-4 border border-foreground text-foreground font-mono text-sm tracking-wider hover:bg-foreground hover:text-background transition-colors"
            >
              {t("FORMULAIRE DE CONTACT", "CONTACT FORM")}
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
