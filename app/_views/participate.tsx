import { Navigation } from "@/components/navigation"
import { PageHeader } from "@/components/page-header"
import { RegisterForm } from "@/components/register-form"
import { Footer } from "@/components/footer"
import { tr, type Lang } from "@/lib/i18n"

export function ParticipateView({ lang }: { lang: Lang }) {
  const t = tr(lang)
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <PageHeader
        title={t("PARTICIPER", "TAKE PART")}
        subtitle={t(
          "La billetterie n'est pas encore ouverte. Préinscrivez-vous gratuitement pour être informé en priorité. 6 avril 2027, CICAD, Dakar.",
          "Ticketing is not open yet. Pre-register free of charge to be informed first. 6 April 2027, CICAD, Dakar.",
        )}
        breadcrumb={t("PARTICIPER", "TAKE PART")}
      />
      <section className="px-6 lg:px-12 pb-20 lg:pb-32">
        <div className="max-w-4xl">
          <RegisterForm />
        </div>
      </section>
      <Footer />
    </main>
  )
}
