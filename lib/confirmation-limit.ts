/** Une demande reçue récemment. `about` : "Préinscription" ou l'étape hackathon. */
export type Recent = { email: string; about: string; at: string }

const PER_MAILBOX = 3 // par 24 h, tous formulaires confondus
// ponytail: plafond global simple ; à relever avant une grosse campagne, ou à remplacer par une limite par IP (Vercel Firewall).
const PER_HOUR = 200

/** Boîte réelle derrière une adresse : nom+1@x et nom@x arrivent au même endroit (et Gmail ignore les points). */
export function mailbox(email: string) {
  const [user, domain] = email.toLowerCase().split("@")
  const base = user.split("+")[0]
  return /^(gmail|googlemail)\.com$/.test(domain) ? `${base.replaceAll(".", "")}@gmail.com` : `${base}@${domain}`
}

/** `recent` : demandes des dernières 24 h, celle en cours comprise. */
export function mayConfirm(recent: Recent[], email: string, about: string, now = Date.now()) {
  const mine = recent.filter((r) => mailbox(r.email) === mailbox(email))
  return (
    mine.filter((r) => r.about === about).length === 1 &&
    mine.length <= PER_MAILBOX &&
    recent.filter((r) => Date.parse(r.at) > now - 3_600_000).length <= PER_HOUR
  )
}
