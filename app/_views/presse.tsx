import { dbText } from "@/lib/content-en"
import { localePath, tr, type Lang } from "@/lib/i18n"
import { Navigation } from "@/components/navigation"
import { PageHeader } from "@/components/page-header"
import { Footer } from "@/components/footer"
import { getSupabaseAdmin } from "@/lib/supabase-admin"
import Link from "next/link"

interface PressRelease {
  id: string
  published_at: string | null
  title: string
  excerpt: string | null
  pdf_url: string | null
}

interface MediaContact {
  id: string
  name: string
  email: string
}

const fmtDate = (lang: Lang, d: string | null) =>
  d ? new Date(d).toLocaleDateString(lang === "en" ? "en-GB" : "fr-FR", { day: "2-digit", month: "short", year: "numeric" }) : ""

export async function PresseView({ lang }: { lang: Lang }) {
  const t = tr(lang)
  const href = (path: string) => localePath(lang, path)
  const supabase = getSupabaseAdmin()
  let releases: PressRelease[] = []
  let contacts: MediaContact[] = []

  if (supabase) {
    const [relRes, conRes] = await Promise.all([
      supabase
        .from("press_releases")
        .select("id,published_at,title,excerpt,pdf_url")
        .eq("published", true)
        .order("published_at", { ascending: false }),
      supabase.from("media_contacts").select("id,name,email").order("sort", { ascending: true }),
    ])
    releases = relRes.data ?? []
    contacts = conRes.data ?? []
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <PageHeader
        title={t("ESPACE PRESSE", "PRESS ROOM")}
        subtitle={t("Toutes les ressources pour couvrir NODE 51 : communiqués, identité visuelle et contacts dédiés.", "Everything you need to cover NODE 51: press releases, brand assets and dedicated contacts.")}
        breadcrumb={t("PRESSE", "PRESS")}
      />

      <section className="px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Press releases */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <span className="text-6xl font-black text-stroke text-primary">CP</span>
              <h2 className="text-2xl font-black text-foreground">{t("COMMUNIQUÉS", "PRESS RELEASES")}</h2>
            </div>

            {releases.length > 0 ? (
              <div className="space-y-6">
                {releases.map((release) => (
                  <article
                    key={release.id}
                    className="group border-l-2 border-border hover:border-primary pl-6 py-4 transition-colors"
                  >
                    <span className="font-mono text-xs text-muted-foreground">{fmtDate(lang, release.published_at)}</span>
                    <h3 className="text-xl font-bold text-foreground mt-2 group-hover:text-primary transition-colors">
                      {dbText(lang, release.title)}
                    </h3>
                    {release.excerpt && <p className="text-muted-foreground mt-2 leading-relaxed">{dbText(lang, release.excerpt)}</p>}
                    {release.pdf_url ? (
                      <a
                        href={release.pdf_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block font-mono text-xs text-primary mt-4 hover:underline"
                      >
                        {t("TÉLÉCHARGER PDF →", "DOWNLOAD PDF →")}
                      </a>
                    ) : null}
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">{t("Aucun communiqué pour le moment.", "No press releases yet.")}</p>
            )}
          </div>

          {/* Media kit & contacts */}
          <div className="space-y-12">
            <div className="bg-card border border-border p-8">
              <h3 className="text-xl font-black text-foreground mb-4">{t("KIT MÉDIA", "MEDIA KIT")}</h3>
              <p className="text-muted-foreground mb-6">
                {t("Logo officiel, couleurs de la marque et présentation de NODE 51.", "Official logo, brand colours and a short presentation of NODE 51.")}
              </p>
              <a
                href="/node51-press-kit.zip"
                download
                className="block w-full py-4 bg-primary text-primary-foreground text-center font-mono text-sm tracking-wider hover:bg-primary/90 transition-colors"
              >
                {t("TÉLÉCHARGER LE KIT (ZIP)", "DOWNLOAD THE KIT (ZIP)")}
              </a>
            </div>

            {contacts.length > 0 && (
              <div>
                <h3 className="text-xl font-black text-foreground mb-6">{t("CONTACTS PRESSE", "PRESS CONTACTS")}</h3>
                <div className="space-y-4">
                  {contacts.map((contact) => (
                    <div key={contact.id} className="flex items-center justify-between py-4 border-b border-border">
                      <span className="text-foreground font-medium">{dbText(lang, contact.name)}</span>
                      <a href={`mailto:${contact.email}`} className="font-mono text-sm text-primary hover:underline">
                        {contact.email}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-secondary p-8">
              <h3 className="text-lg font-black text-foreground mb-4">{t("ACCRÉDITATION JOURNALISTES", "PRESS ACCREDITATION")}</h3>
              <p className="text-muted-foreground text-sm mb-6">
                {t("Vous êtes journaliste et souhaitez couvrir NODE 51 ? Demandez votre accréditation.", "Are you a journalist who would like to cover NODE 51? Request your accreditation.")}
              </p>
              <Link
                href={href("/participer?profil=media")}
                className="inline-block px-6 py-3 border border-foreground text-foreground font-mono text-xs tracking-wider hover:bg-foreground hover:text-background transition-colors"
              >
                {t("DEMANDER UNE ACCRÉDITATION", "REQUEST ACCREDITATION")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
