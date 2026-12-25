import type { SupabaseClient } from "@supabase/supabase-js"
import { Resend } from "resend"
import { mayConfirm, type Recent } from "@/lib/confirmation-limit"
import { getStages, stageLabel, type Stage } from "@/lib/hackathons"
import { localePath, tr, type Lang } from "@/lib/i18n"

const SITE = "https://www.node51.io"
const CONTACT = "contact@node51.io"

/** Préinscription avec pass, autre demande (exposant, speaker, média) ou étape hackathon. */
export type Confirmation = { kind: "pass" } | { kind: "request" } | { kind: "hackathon"; stage: Stage }

/**
 * Contenu de l'email de confirmation.
 * Ne jamais y reprendre un texte saisi dans le formulaire (nom, message…) : n'importe qui peut écrire
 * l'adresse d'un tiers, et l'email partirait alors avec son contenu depuis notre domaine.
 */
export function confirmationEmail(c: Confirmation, lang: Lang) {
  const t = tr(lang)
  const place = c.kind === "hackathon" ? c.stage.place : ""
  const title = {
    pass: t("Votre préinscription est enregistrée", "Your pre-registration is confirmed"),
    request: t("Nous avons bien reçu votre demande", "We have received your request"),
    hackathon: t(`Hackathon ${place} : c'est enregistré`, `${place} hackathon: you're on the list`),
  }[c.kind]
  const body = {
    pass: t(
      "Merci de votre intérêt pour NODE 51. Vous serez parmi les premiers informés de l'ouverture de la billetterie et des tarifs. Aucun paiement n'est demandé à ce stade, et cette préinscription ne vous engage pas.",
      "Thank you for your interest in NODE 51. You will be among the first to hear when ticketing opens and prices are announced. No payment is required at this stage, and this pre-registration is not binding.",
    ),
    request: t(
      "Merci de votre intérêt pour NODE 51. Notre équipe étudie votre demande et vous répondra par email.",
      "Thank you for your interest in NODE 51. Our team is reviewing your request and will reply by email.",
    ),
    hackathon:
      c.kind === "hackathon" && c.stage.status === "open"
        ? t(
            `Merci pour votre inscription à l'étape ${place} (${c.stage.date}). Nous vous enverrons les détails pratiques par email.`,
            `Thank you for signing up for the ${place} stage (${c.stage.date}). We will email you the practical details.`,
          )
        : t(
            `Merci de votre intérêt pour l'étape ${place}. La nouvelle date n'est pas encore fixée : nous vous écrirons dès qu'elle sera connue.`,
            `Thank you for your interest in the ${place} stage. The new date has not been set yet: we will email you as soon as it is.`,
          ),
  }[c.kind]
  const event =
    c.kind === "hackathon"
      ? t("Grande finale : le 6 avril 2027 à Dakar, pendant NODE 51.", "Grand final: 6 April 2027 in Dakar, during NODE 51.")
      : t("Rendez-vous le 6 avril 2027 à Dakar, Sénégal.", "See you on 6 April 2027 in Dakar, Senegal.")
  const calendar = t("Ajouter le 6 avril à mon agenda", "Add 6 April to my calendar")
  const programme = t("Voir le programme", "See the programme")
  const programmeUrl = SITE + localePath(lang, "/programme")
  const why = t(
    "Vous recevez cet email car cette adresse a été saisie sur node51.io. Si ce n'était pas vous, ignorez-le ou écrivez-nous :",
    "You are receiving this email because this address was entered on node51.io. If this was not you, ignore it or write to us:",
  )

  return {
    subject: `NODE 51 | ${title}`,
    text: [title, "", body, "", event, "", `${calendar} : ${SITE}/node51.ics`, `${programme} : ${programmeUrl}`, "", `${why} ${CONTACT}`].join("\n"),
    html: `<!doctype html>
<html lang="${lang}">
<body style="margin:0;background:#f4f5f5;font-family:Arial,Helvetica,sans-serif;color:#111">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff">
<tr><td style="background:#0a0a0a;color:#fff;padding:24px 32px;font-size:20px;font-weight:bold;letter-spacing:2px">NODE 51</td></tr>
<tr><td style="padding:32px">
<h1 style="margin:0 0 16px;font-size:24px;line-height:1.3">${title}</h1>
<p style="margin:0 0 16px;font-size:16px;line-height:1.6">${body}</p>
<p style="margin:0 0 28px;font-size:16px;line-height:1.6;font-weight:bold">${event}</p>
<p style="margin:0 0 20px"><a href="${SITE}/node51.ics" style="display:inline-block;background:#00AC98;color:#0a0a0a;padding:14px 24px;font-size:15px;font-weight:bold;text-decoration:none">${calendar}</a></p>
<p style="margin:0;font-size:15px"><a href="${programmeUrl}" style="color:#007a6c">${programme}</a></p>
</td></tr>
<tr><td style="padding:20px 32px;border-top:1px solid #e3e6e6;font-size:12px;line-height:1.6;color:#5c6363">${why} <a href="mailto:${CONTACT}" style="color:#5c6363">${CONTACT}</a></td></tr>
</table></td></tr></table>
</body>
</html>`,
  }
}

/** Demandes des dernières 24 h donnant droit à une confirmation. En cas d'erreur, rien n'est envoyé. */
async function recentRequests(db: SupabaseClient): Promise<Recent[]> {
  const since = new Date(Date.now() - 86_400_000).toISOString()
  const last = <C extends string>(table: string, columns: C) =>
    db.from(table).select(columns).gte("created_at", since).order("created_at", { ascending: false }).limit(1000)
  const [contacts, hackathons] = await Promise.all([
    last("contact_submissions", "email,interest,created_at").like("interest", "Préinscription · %"),
    last("hackathon_registrations", "email,hackathon,created_at"),
  ])
  const error = contacts.error ?? hackathons.error
  if (error) throw error
  // Liste tronquée : les limites ne seraient plus fiables.
  if (contacts.data!.length >= 1000 || hackathons.data!.length >= 1000) throw new Error("trop de demandes en 24 h")
  const stages = getStages(tr("fr"))
  return [
    ...(contacts.data as unknown as { email: string; created_at: string }[]).map((r) => ({
      email: r.email,
      about: "Préinscription",
      at: r.created_at,
    })),
    // Une étape inconnue ne donne droit à aucun email : elle ne compte pas.
    ...(hackathons.data as unknown as { email: string; hackathon: string; created_at: string }[]).flatMap((r) => {
      const stage = stages.find((s) => stageLabel(s) === r.hackathon)
      return stage ? [{ email: r.email, about: stage.id, at: r.created_at }] : []
    }),
  ]
}

/** Au mieux : la demande est déjà enregistrée, un échec d'email est journalisé sans bloquer. */
export async function sendConfirmation(db: SupabaseClient, to: string, c: Confirmation, lang: Lang) {
  const key = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL
  if (!key || !from) return
  try {
    const about = c.kind === "hackathon" ? c.stage.id : "Préinscription"
    if (!mayConfirm(await recentRequests(db), to, about)) return
    const { error } = await new Resend(key).emails.send({ from, to, replyTo: CONTACT, ...confirmationEmail(c, lang) })
    if (error) console.error("[confirmation] Resend error:", error.message)
  } catch (e) {
    console.error("[confirmation] Resend error:", e)
  }
}
