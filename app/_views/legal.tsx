import type React from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { PageHeader } from "@/components/page-header"
import { Footer } from "@/components/footer"
import { localePath, tr, type Lang } from "@/lib/i18n"

const strong = (text: string) => <strong className="text-foreground">{text}</strong>
const mail = (
  <a href="mailto:contact@node51.io" className="text-primary hover:underline">
    contact@node51.io
  </a>
)

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="font-mono text-xs tracking-widest text-primary mb-3">{title}</h2>
      <div className="space-y-3 text-muted-foreground leading-relaxed">{children}</div>
    </section>
  )
}

export function LegalView({ lang }: { lang: Lang }) {
  const t = tr(lang)
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <PageHeader
        title={t("MENTIONS LÉGALES", "LEGAL NOTICE")}
        subtitle={t("Informations légales relatives au site node51.io et à son éditeur.", "Legal information about node51.io and its publisher.")}
        breadcrumb={t("MENTIONS LÉGALES", "LEGAL NOTICE")}
      />

      <section className="px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-3xl">
          <Block title={t("ÉDITEUR DU SITE", "PUBLISHER")}>
            <p>
              {t("Le site node51.io est édité par ", "The node51.io website is published by ")}
              {strong("NODE51 LIMITED")}
              {t(", société immatriculée en Angleterre et au pays de Galles sous le numéro 17480463.", ", a company registered in England and Wales under number 17480463.")}
            </p>
            <p>
              {t("Adresse : ", "Address: ")}
              Office 18293, 182-184 High Street North, East Ham, London, E6 2JA, {t("Royaume-Uni", "United Kingdom")}
            </p>
            <p>
              {t("Directrice de publication : ", "Publication director: ")}
              Sophie Dieng
            </p>
            <p>
              Email : {mail}
            </p>
            <p>
              {t("Téléphone : +33 7 83 82 11 50 (France), +221 77 288 03 36 (Sénégal)", "Phone: +33 7 83 82 11 50 (France), +221 77 288 03 36 (Senegal)")}
            </p>
          </Block>
          <Block title={t("HÉBERGEMENT", "HOSTING")}>
            <p>
              {t("Le site est hébergé par ", "The website is hosted by ")}
              {strong("Vercel Inc.")}
              {t(", 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis.", ", 340 S Lemon Ave #4133, Walnut, CA 91789, USA.")}
            </p>
            <p>
              {t("Les données des formulaires sont hébergées par Supabase (infrastructure Union européenne) et les emails sont acheminés par Resend.", "Form data is hosted by Supabase (European Union infrastructure) and emails are delivered by Resend.")}
            </p>
          </Block>
          <Block title={t("PROPRIÉTÉ INTELLECTUELLE", "INTELLECTUAL PROPERTY")}>
            <p>
              {t("L'ensemble des contenus présents sur ce site (textes, logos, identité visuelle « NODE 51 », graphismes, animations) est la propriété de l'éditeur ou de ses partenaires, sauf mention contraire. Toute reproduction sans autorisation écrite préalable est interdite.", "All content on this website (text, logos, the “NODE 51” visual identity, graphics, animations) belongs to the publisher or its partners unless otherwise stated. Any reproduction without prior written permission is prohibited.")}
            </p>
          </Block>
          <Block title={t("RESPONSABILITÉ", "LIABILITY")}>
            <p>
              {t("L'éditeur s'efforce d'assurer l'exactitude des informations diffusées, sans garantie d'exhaustivité. Les dates, tarifs, speakers et programmes annoncés sont susceptibles d'évoluer.", "The publisher makes every effort to keep the information accurate but does not guarantee that it is complete. Dates, prices, speakers and programmes are subject to change.")}
            </p>
            <p>
              {t("L'éditeur n'exerce aucun contrôle sur les sites tiers vers lesquels ce site renvoie.", "The publisher has no control over the third-party websites linked from this site.")}
            </p>
          </Block>
          <Block title={t("DONNÉES PERSONNELLES", "PERSONAL DATA")}>
            <p>
              {t("Le traitement de vos données est détaillé dans notre ", "How we process your data is explained in our ")}
              <Link href={localePath(lang, "/confidentialite")} className="text-primary hover:underline">
                {t("politique de confidentialité", "privacy policy")}
              </Link>
              .
            </p>
          </Block>
          <Block title={t("DROIT APPLICABLE", "GOVERNING LAW")}>
            <p>
              {t("Les présentes mentions sont régies par le droit sénégalais. Tout litige relève de la compétence des tribunaux de Dakar, sous réserve des dispositions légales impératives applicables.", "This notice is governed by Senegalese law. Any dispute falls under the jurisdiction of the courts of Dakar, subject to applicable mandatory legal provisions.")}
            </p>
          </Block>

          <p className="font-mono text-xs text-muted-foreground mt-12">
            {t("Dernière mise à jour : 25 décembre 2026.", "Last updated: 25 December 2026.")}
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
