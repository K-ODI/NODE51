import type React from "react"
import { Navigation } from "@/components/navigation"
import { PageHeader } from "@/components/page-header"
import { Footer } from "@/components/footer"
import { tr, type Lang } from "@/lib/i18n"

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

export function PrivacyView({ lang }: { lang: Lang }) {
  const t = tr(lang)
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <PageHeader
        title={t("CONFIDENTIALITÉ", "PRIVACY")}
        subtitle={t("Comment NODE 51 collecte, utilise et protège vos données personnelles.", "How NODE 51 collects, uses and protects your personal data.")}
        breadcrumb={t("CONFIDENTIALITÉ", "PRIVACY")}
      />

      <section className="px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-3xl">
          <Block title={t("RESPONSABLE DU TRAITEMENT", "DATA CONTROLLER")}>
            <p>
              {t("Le responsable du traitement est NODE51 LIMITED, éditeur du site node51.io (Office 18293, 182-184 High Street North, East Ham, London, E6 2JA, Royaume-Uni). Pour toute question : ", "The data controller is NODE51 LIMITED, publisher of node51.io (Office 18293, 182-184 High Street North, East Ham, London, E6 2JA, United Kingdom). For any question: ")}
              {mail}
              .
            </p>
          </Block>
          <Block title={t("DONNÉES COLLECTÉES", "DATA WE COLLECT")}>
            <p>
              {t("Nous collectons uniquement les données que vous nous transmettez via nos formulaires :", "We only collect the data you send us through our forms:")}
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>{t("Préinscription : nom, email, pays, organisation, profil, pass souhaité, message.", "Pre-registration: name, email, country, organisation, profile, preferred pass, message.")}</li>
              <li>{t("Hackathons : nom, email, étape choisie, équipe, profil, message.", "Hackathons: name, email, chosen stage, team, profile, message.")}</li>
              <li>{t("Contact et partenariat : nom, email, entreprise, sujet, message.", "Contact and partnership: name, email, company, subject, message.")}</li>
              <li>{t("Newsletter : adresse email.", "Newsletter: email address.")}</li>
            </ul>
            <p>
              {t("Des données de mesure d'audience (pages vues, type d'appareil) sont collectées de façon anonymisée via Vercel Analytics.", "Audience measurement data (page views, device type) is collected anonymously through Vercel Analytics.")}
            </p>
          </Block>
          <Block title={t("FINALITÉS & BASE LÉGALE", "PURPOSES & LEGAL BASIS")}>
            <ul className="list-disc pl-5 space-y-1">
              <li>{t("Traiter votre préinscription et vous informer de l'ouverture de la billetterie (mesures précontractuelles).", "Process your pre-registration and tell you when ticketing opens (pre-contractual steps).")}</li>
              <li>{t("Répondre à vos demandes de contact, de partenariat et de participation aux hackathons (intérêt légitime).", "Respond to your contact, partnership and hackathon requests (legitimate interest).")}</li>
              <li>{t("Vous envoyer notre newsletter (consentement).", "Send you our newsletter (consent).")}</li>
              <li>{t("Améliorer et sécuriser le site (intérêt légitime).", "Improve and secure the website (legitimate interest).")}</li>
            </ul>
          </Block>
          <Block title={t("DESTINATAIRES", "RECIPIENTS")}>
            <p>
              {t("Vos données ne sont jamais vendues. Elles sont accessibles à l'équipe NODE 51 et à nos sous-traitants techniques : Supabase (base de données, Union européenne), Resend (emails) et Vercel (hébergement et mesure d'audience).", "Your data is never sold. It is accessible to the NODE 51 team and our technical providers: Supabase (database, European Union), Resend (emails) and Vercel (hosting and audience measurement).")}
            </p>
          </Block>
          <Block title={t("DURÉE DE CONSERVATION", "RETENTION")}>
            <p>
              {t("Les demandes et préinscriptions sont conservées jusqu'à 3 ans après le dernier échange. Les inscriptions à la newsletter sont conservées jusqu'à votre désinscription.", "Requests and pre-registrations are kept for up to 3 years after our last exchange. Newsletter subscriptions are kept until you unsubscribe.")}
            </p>
          </Block>
          <Block title={t("VOS DROITS", "YOUR RIGHTS")}>
            <p>
              {t("Conformément au RGPD et à la loi sénégalaise n° 2008-12, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité de vos données. Pour les exercer, écrivez à ", "Under the GDPR and Senegalese law no. 2008-12, you have the right to access, correct, erase, restrict, object to the processing of and port your data. To exercise these rights, write to ")}
              {mail}
              .
            </p>
            <p>
              {t("Vous pouvez également saisir l'autorité de contrôle compétente (CDP au Sénégal, CNIL en France, ICO au Royaume-Uni).", "You can also contact the relevant supervisory authority (CDP in Senegal, CNIL in France, ICO in the United Kingdom).")}
            </p>
          </Block>
          <Block title={t("COOKIES", "COOKIES")}>
            <p>
              {t("Le site n'utilise pas de cookies publicitaires. La mesure d'audience (Vercel Analytics) fonctionne sans cookie tiers.", "This website does not use advertising cookies. Audience measurement (Vercel Analytics) works without third-party cookies.")}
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
