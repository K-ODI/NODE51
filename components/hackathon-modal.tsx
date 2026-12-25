"use client"

import { useLang } from "@/lib/use-lang"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FormError } from "@/components/form-error"
import { getStages, stageLabel } from "@/lib/hackathons"
import { tr } from "@/lib/i18n"
import { useSubmit } from "@/lib/use-submit"

// Valeurs enregistrées en base (français) et libellé anglais affiché.
const PROFILES = [
  ["Développeur", "Developer"],
  ["Designer", "Designer"],
  ["Entrepreneur", "Entrepreneur"],
  ["Étudiant", "Student"],
  ["Autre", "Other"],
]

// Libellé français enregistré en base, quelle que soit la langue du visiteur.
const adminLabel = (id: string) => {
  const stage = getStages(tr("fr")).find((s) => s.id === id)
  return stage ? stageLabel(stage) : id
}

const INPUT =
  "w-full bg-transparent border-b border-border py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"

interface Props {
  stageId: string | null
  onClose: () => void
}

export function HackathonModal({ stageId, onClose }: Props) {
  const { lang, t } = useLang()
  const open = stageId !== null
  const [form, setForm] = useState({ stage: "", name: "", email: "", team_name: "", profile: "", message: "" })
  const { status, setStatus, submit } = useSubmit("/api/hackathon")
  const stages = getStages(t).filter((s) => s.status === "open" || s.status === "tbc")
  const stage = stages.find((s) => s.id === form.stage)
  const waiting = stage?.status === "tbc"

  useEffect(() => {
    if (!open) return
    setForm({ stage: stageId ?? "", name: "", email: "", team_name: "", profile: "", message: "" })
    setStatus("idle")
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [open, stageId, onClose, setStatus])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const { stage: id, ...rest } = form
    submit({ ...rest, hackathon: adminLabel(id), lang })
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t("Inscription hackathon NODE51", "NODE51 hackathon sign-up")}
            className="relative z-10 w-full max-w-lg bg-card border border-primary/30 p-6 lg:p-8 max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              onClick={onClose}
              aria-label={t("Fermer", "Close")}
              className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="square" d="M6 6l12 12M6 18L18 6" />
              </svg>
            </button>

            {status === "success" ? (
              <div className="py-8 text-center">
                <div className="text-4xl mb-4 text-primary">✓</div>
                <h3 className="text-2xl font-display font-black text-foreground mb-2">
                  {t("C'est enregistré", "You're on the list")}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {waiting
                    ? t("Nous vous écrirons dès que la nouvelle date sera fixée pour l'étape ", "We will email you as soon as a new date is set for ")
                    : t("Merci ! Nous vous recontactons rapidement avec les détails de l'étape ", "Thank you! We will be in touch shortly with the details for ")}
                  <span className="text-primary font-bold">{stage?.place}</span>.
                </p>
                <button
                  onClick={onClose}
                  className="font-mono text-xs tracking-widest bg-primary text-primary-foreground px-6 py-3 hover:bg-primary/90 transition-colors"
                >
                  {t("FERMER", "CLOSE")}
                </button>
              </div>
            ) : (
              <>
                <span className="font-mono text-xs tracking-widest text-primary">INNOVATION TOUR</span>
                <h3 className="text-2xl lg:text-3xl font-display font-black text-foreground mt-1 mb-1">
                  {waiting ? t("Être prévenu de la date", "Get notified") : t("Inscription hackathon", "Hackathon sign-up")}
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                  {waiting
                    ? t(
                        "La nouvelle date n'est pas encore fixée. Laissez vos coordonnées, vous serez informé en premier.",
                        "The new date has not been set yet. Leave your details and you will be the first to know.",
                      )
                    : t(
                        "Choisissez l'étape et laissez vos coordonnées. Participation individuelle ou en équipe.",
                        "Choose a stage and leave your details. Take part alone or as a team.",
                      )}
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="hack-stage" className="font-mono text-[10px] tracking-widest text-muted-foreground">{t("ÉTAPE *", "STAGE *")}</label>
                    <select
                      id="hack-stage"
                      required
                      value={form.stage}
                      onChange={(e) => setForm({ ...form, stage: e.target.value })}
                      className={`${INPUT} mt-1`}
                    >
                      <option value="" disabled>
                        {t("Choisissez une étape…", "Choose a stage…")}
                      </option>
                      {stages.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.place} — {s.date}
                        </option>
                      ))}
                    </select>
                  </div>

                  <input
                    type="text"
                    required
                    placeholder={t("Nom complet *", "Full name *")}
                    aria-label={t("Nom complet", "Full name")}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={INPUT}
                  />
                  <input
                    type="email"
                    required
                    placeholder={t("Email *", "Email *")}
                    aria-label={t("Email", "Email")}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={INPUT}
                  />
                  <input
                    type="text"
                    placeholder={t("Nom de l'équipe (optionnel)", "Team name (optional)")}
                    aria-label={t("Nom de l'équipe (optionnel)", "Team name (optional)")}
                    value={form.team_name}
                    onChange={(e) => setForm({ ...form, team_name: e.target.value })}
                    className={INPUT}
                  />
                  <select
                    aria-label={t("Profil", "Profile")}
                    value={form.profile}
                    onChange={(e) => setForm({ ...form, profile: e.target.value })}
                    className={INPUT}
                  >
                    <option value="">{t("Profil (optionnel)…", "Profile (optional)…")}</option>
                    {PROFILES.map(([fr, en]) => (
                      <option key={fr} value={fr}>
                        {t(fr, en)}
                      </option>
                    ))}
                  </select>
                  <textarea
                    rows={3}
                    placeholder={t("Message (optionnel)", "Message (optional)")}
                    aria-label={t("Message (optionnel)", "Message (optional)")}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`${INPUT} resize-none`}
                  />

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full bg-primary text-primary-foreground py-3 font-mono text-sm tracking-widest hover:bg-primary/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === "loading" ? t("ENVOI…", "SENDING…") : waiting ? t("ME PRÉVENIR", "NOTIFY ME") : t("S'INSCRIRE", "SIGN UP")}
                  </button>

                  {status === "error" && <FormError />}
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
