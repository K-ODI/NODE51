"use client"

import type React from "react"
import { useEffect, useState } from "react"
import Link from "next/link"
import { FormError } from "@/components/form-error"
import type { T } from "@/lib/i18n"
import { useLang } from "@/lib/use-lang"
import { useSubmit } from "@/lib/use-submit"

// `admin` : libellé enregistré en base, toujours en français.
const getProfiles = (t: T) => [
  { id: "visiteur", admin: "Visiteur", label: t("Visiteur", "Visitor"), desc: t("Assister aux conférences et rencontrer l'écosystème.", "Attend the talks and meet the ecosystem."), pass: true, ask: t("Une question ? (optionnel)", "Any questions? (optional)") },
  { id: "startup", admin: "Startup", label: "Startup", desc: t("Pitcher, exposer, rencontrer des investisseurs.", "Pitch, exhibit and meet investors."), pass: true, ask: t("Présentez votre startup en quelques lignes", "Tell us about your startup in a few lines") },
  { id: "investisseur", admin: "Investisseur", label: t("Investisseur", "Investor"), desc: t("Repérer des projets et rencontrer les fondateurs.", "Spot projects and meet founders."), pass: true, ask: t("Vos secteurs et tickets d'intérêt (optionnel)", "Sectors and ticket sizes of interest (optional)") },
  { id: "exposant", admin: "Exposant", label: t("Exposant", "Exhibitor"), desc: t("Présenter vos solutions sur un stand.", "Showcase your solutions on a stand."), pass: false, ask: t("Votre activité et vos besoins de stand", "Your business and stand requirements") },
  { id: "speaker", admin: "Speaker", label: "Speaker", desc: t("Proposer une keynote, un panel ou une masterclass.", "Propose a keynote, panel or masterclass."), pass: false, ask: t("Votre sujet et votre parcours", "Your topic and background") },
  { id: "media", admin: "Média", label: t("Média", "Media"), desc: t("Demander une accréditation presse.", "Request press accreditation."), pass: false, ask: t("Votre média et le sujet envisagé", "Your outlet and planned coverage") },
]

const LABEL = "block font-mono text-xs tracking-widest text-muted-foreground"
const INPUT =
  "w-full bg-transparent border-b border-white/25 py-3 text-foreground focus:border-primary focus:outline-none transition-colors"
const CHOICE =
  "relative block cursor-pointer border border-border p-4 transition-colors hover:border-primary/50 has-checked:border-primary has-checked:bg-primary/10 has-focus-visible:outline-2 has-focus-visible:outline-primary"

export function RegisterForm() {
  const { lang, t, href } = useLang()
  const profiles = getProfiles(t)
  const [profileId, setProfileId] = useState("visiteur")
  const { status, submit } = useSubmit("/api/contact")
  const profile = profiles.find((p) => p.id === profileId) ?? profiles[0]

  const orgRequired = profile.id === "exposant" || profile.id === "media"

  // Lien direct depuis les autres pages : /participer?profil=speaker
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("profil")
    if (wanted && getProfiles((fr) => fr).some((p) => p.id === wanted)) setProfileId(wanted)
  }, [])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    submit({
      name: f.name,
      email: f.email,
      company: f.company,
      interest: ["Préinscription", profile.admin, f.pass && `Pass ${f.pass}`].filter(Boolean).join(" · "),
      message: [`Pays : ${f.country}`, `Langue : ${lang}`, f.message].filter(Boolean).join("\n"),
      lang,
    })
  }

  if (status === "success")
    return (
      <div className="border border-primary bg-primary/5 p-8 lg:p-12" role="status">
        <h2 className="text-3xl lg:text-4xl font-black text-foreground mb-4">
          {t("Votre demande est enregistrée", "Your request has been received")}
        </h2>
        <p className="text-muted-foreground max-w-xl mb-8">
          {profile.pass
            ? t(
                "Vous serez parmi les premiers informés de l'ouverture de la billetterie et des tarifs. Aucun paiement n'est demandé à ce stade.",
                "You will be among the first to hear when ticketing opens and prices are announced. No payment is required at this stage.",
              )
            : t("Notre équipe vous répondra par email.", "Our team will get back to you by email.")}
        </p>
        <a
          href="/node51.ics"
          download
          className="inline-block px-8 py-4 bg-primary text-primary-foreground font-mono text-sm tracking-wider hover:bg-primary/90 transition-colors"
        >
          {t("AJOUTER LE 6 AVRIL À MON AGENDA", "ADD 6 APRIL TO MY CALENDAR")}
        </a>
      </div>
    )

  return (
    <form onSubmit={handleSubmit} className="space-y-12">
      <fieldset>
        <legend className="text-xl lg:text-2xl font-black text-foreground mb-6">{t("Je participe en tant que", "I am taking part as")}</legend>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {profiles.map((p) => (
            <label key={p.id} className={CHOICE}>
              <input
                type="radio"
                name="profile"
                value={p.id}
                checked={p.id === profileId}
                onChange={() => setProfileId(p.id)}
                className="sr-only"
              />
              <span className="block font-black text-foreground">{p.label}</span>
              <span className="mt-1 hidden sm:block text-sm text-muted-foreground">{p.desc}</span>
            </label>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          {t("Vous représentez un sponsor ou une institution ? ", "Representing a sponsor or an institution? ")}
          <Link href={href("/#partenaires")} className="text-primary hover:underline">
            {t("Devenir partenaire", "Become a partner")}
          </Link>
        </p>
      </fieldset>

      {profile.pass && (
        <fieldset>
          <legend className="text-xl lg:text-2xl font-black text-foreground mb-2">{t("Pass souhaité", "Preferred pass")}</legend>
          <p className="text-sm text-muted-foreground mb-6">
            {t(
              "Les tarifs seront annoncés à l'ouverture de la billetterie. Votre choix ne vous engage pas.",
              "Prices will be announced when ticketing opens. Your choice is not binding.",
            )}
          </p>
          <div className="grid grid-cols-3 gap-3">
            {["Standard", "Premium", "VIP"].map((p, i) => (
              <label key={p} className={`${CHOICE} text-center font-black`}>
                <input type="radio" name="pass" value={p} defaultChecked={i === 0} className="sr-only" />
                {p}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset>
        <legend className="text-xl lg:text-2xl font-black text-foreground mb-6">{t("Mes coordonnées", "My details")}</legend>
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-2">
          <div>
            <label htmlFor="reg-name" className={LABEL}>
              {t("NOM COMPLET *", "FULL NAME *")}
            </label>
            <input id="reg-name" name="name" required maxLength={200} autoComplete="name" className={INPUT} />
          </div>
          <div>
            <label htmlFor="reg-email" className={LABEL}>
              EMAIL *
            </label>
            <input id="reg-email" name="email" type="email" required maxLength={320} autoComplete="email" className={INPUT} />
          </div>
          <div>
            <label htmlFor="reg-country" className={LABEL}>
              {t("PAYS *", "COUNTRY *")}
            </label>
            <input id="reg-country" name="country" required maxLength={100} autoComplete="country-name" className={INPUT} />
          </div>
          <div>
            <label htmlFor="reg-company" className={LABEL}>
              ORGANISATION{orgRequired && " *"}
            </label>
            <input id="reg-company" name="company" required={orgRequired} maxLength={200} autoComplete="organization" className={INPUT} />
          </div>
          <div className="lg:col-span-2">
            <label htmlFor="reg-message" className={LABEL}>
              {profile.ask}
            </label>
            <textarea id="reg-message" name="message" rows={3} maxLength={4000} className={`${INPUT} resize-none`} />
          </div>
        </div>
      </fieldset>

      <div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full bg-primary text-primary-foreground py-4 font-mono font-bold text-sm tracking-widest hover:bg-primary/90 transition-colors disabled:opacity-60"
        >
          {status === "loading"
            ? t("ENVOI…", "SENDING…")
            : profile.pass
              ? t("CONFIRMER MA PRÉINSCRIPTION", "CONFIRM MY PRE-REGISTRATION")
              : t("ENVOYER MA DEMANDE", "SEND MY REQUEST")}
        </button>
        {status === "error" && <FormError />}
        <p className="mt-4 text-xs text-muted-foreground">
          {t("Vos données servent uniquement à traiter votre demande. ", "Your data is only used to process your request. ")}
          <Link href={href("/confidentialite")} className="underline hover:text-foreground">
            {t("Politique de confidentialité", "Privacy policy")}
          </Link>
        </p>
      </div>
    </form>
  )
}
