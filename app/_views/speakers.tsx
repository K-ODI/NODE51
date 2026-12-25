import { dbText } from "@/lib/content-en"
import { localePath, tr, type Lang } from "@/lib/i18n"
import { Navigation } from "@/components/navigation"
import { PageHeader } from "@/components/page-header"
import { Footer } from "@/components/footer"
import { getSupabaseAdmin } from "@/lib/supabase-admin"
import Link from "next/link"

interface Speaker {
  id: string
  name: string
  role: string | null
  company: string | null
  category: string | null
  photo_url: string | null
}

export async function SpeakersView({ lang }: { lang: Lang }) {
  const t = tr(lang)
  const href = (path: string) => localePath(lang, path)
  const supabase = getSupabaseAdmin()
  let speakers: Speaker[] = []
  if (supabase) {
    const { data } = await supabase
      .from("speakers")
      .select("id,name,role,company,category,photo_url")
      .eq("published", true)
      .order("featured", { ascending: false })
      .order("sort", { ascending: true })
      .order("created_at", { ascending: true })
    speakers = data ?? []
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <PageHeader
        title={t("SPEAKERS", "SPEAKERS")}
        subtitle={t("150 speakers sont attendus à Dakar le 6 avril 2027. Les premiers noms seront annoncés dès leur confirmation.", "150 speakers are expected in Dakar on 6 April 2027. The first names will be announced as soon as they are confirmed.")}
        breadcrumb="SPEAKERS"
      />

      {/* Speakers */}
      {speakers.length > 0 && (
      <section className="px-6 lg:px-12 pb-16 lg:pb-24">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-7xl font-black text-stroke text-primary">★</span>
          <h2 className="text-2xl font-black text-foreground">{t("SPEAKERS CONFIRMÉS", "CONFIRMED SPEAKERS")}</h2>
        </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {speakers.map((s) => (
              <Link key={s.id} href={href(`/speakers/${s.id}`)} className="group relative block">
                <div className="aspect-[3/4] overflow-hidden bg-card border border-border mb-4 relative group-hover:border-primary/50 transition-colors">
                  {s.photo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={s.photo_url}
                      alt={s.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-6xl font-black text-muted-foreground/20">
                        {s.name.charAt(0)}
                      </span>
                    </div>
                  )}
                  {s.category && (
                    <span className="absolute top-3 left-3 font-mono text-[10px] tracking-widest bg-background/80 text-primary px-2 py-1">
                      {dbText(lang, s.category)}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-black text-foreground group-hover:text-primary transition-colors">
                  {s.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {[s.role, s.company].filter(Boolean).join(" · ")}
                </p>
              </Link>
            ))}
          </div>
      </section>
      )}

      {/* Call for speakers */}
      <section className="px-6 lg:px-12 py-16 lg:py-24 bg-card border-y border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-black text-foreground mb-6">
            {t("APPEL À", "CALL FOR")}<br />
            <span className="text-stroke text-primary">SPEAKERS</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
            {t(
              "Vous êtes expert, chercheur ou entrepreneur dans la tech africaine ? Proposez votre sujet. Chaque candidature est étudiée par notre équipe.",
              "Are you an expert, researcher or entrepreneur in African tech? Propose your topic. Our team reviews every application.",
            )}
          </p>
          <div className="grid sm:grid-cols-3 gap-px bg-border border border-border text-left mb-10">
            {[
              ["KEYNOTE", t("Une vision forte, seul sur la scène principale.", "One strong vision, alone on the main stage.")],
              ["PANEL", t("Un débat entre experts sur l'un des 5 thèmes.", "An expert debate on one of the 5 themes.")],
              ["MASTERCLASS", t("Une session pratique pour transmettre un savoir-faire.", "A hands-on session to pass on your know-how.")],
            ].map(([title, desc]) => (
              <div key={title} className="bg-background p-6">
                <h3 className="font-black text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
          <Link
            href={href("/participer?profil=speaker")}
            className="inline-block px-8 py-4 bg-primary text-primary-foreground font-mono text-sm tracking-wider hover:bg-primary/90 transition-colors"
          >
            {t("SOUMETTRE UNE CANDIDATURE", "SUBMIT AN APPLICATION")}
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
