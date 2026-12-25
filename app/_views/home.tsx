import { localePath, tr, type Lang } from "@/lib/i18n"
import { PAGES, SITE } from "@/lib/seo"
import { Navigation } from "@/components/navigation"
import Node51HeroSlideshow from "@/components/node51-hero-slideshow"
import { Vision } from "@/components/vision"
import { Zones } from "@/components/zones"
import { Formats } from "@/components/formats"
import { Audience } from "@/components/audience"
import { InnovationTour } from "@/components/innovation-tour"
import { Partners } from "@/components/partners"
import { FAQ } from "@/components/faq"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export function HomeView({ lang }: { lang: Lang }) {
  const t = tr(lang)
  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Event",
            name: "NODE 51 — African Tech, Innovation & Sovereignty Day",
            description: PAGES["/"][lang][1],
            startDate: "2027-04-06T08:00:00+00:00",
            endDate: "2027-04-06T19:30:00+00:00",
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
            image: `${SITE}/og-${lang}.jpg`,
            url: SITE + localePath(lang, "/"),
            location: {
              "@type": "Place",
              name: "CICAD — Centre International de Conférences Abdou Diouf",
              address: { "@type": "PostalAddress", addressLocality: "Diamniadio", addressRegion: "Dakar", addressCountry: "SN" },
            },
            organizer: { "@type": "Organization", name: "NODE 51", url: SITE },
          }),
        }}
      />
      <Navigation />
      <section className="relative h-[100svh] overflow-hidden">
        <h1 className="sr-only">
          {t("NODE 51 — Sommet tech africain, Dakar, 6 avril 2027", "NODE 51 — African tech summit, Dakar, 6 April 2027")}
        </h1>
        <Node51HeroSlideshow />
      </section>
      <Vision />
      <Zones />
      <Formats />
      <Audience />
      <InnovationTour />
      <Partners />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  )
}
