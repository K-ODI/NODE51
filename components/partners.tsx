"use client"

import type React from "react"
import { useState } from "react"
import { Reveal } from "@/components/ui/reveal"

const LABEL = "block font-mono text-xs tracking-widest text-muted-foreground"
const INPUT =
  "w-full bg-transparent border-b border-border py-3 text-foreground focus:border-primary focus:outline-none transition-colors"
const EMPTY = { name: "", email: "", company: "", message: "" }

export function Partners() {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    try {
      const res = await fetch("/api/partner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error || "Une erreur est survenue.")
      }
      setStatus("success")
      setForm(EMPTY)
    } catch (err) {
      setStatus("error")
      setErrorMsg(err instanceof Error ? err.message : "Une erreur est survenue.")
    }
  }

  return (
    <section id="partenaires" className="relative py-16 lg:py-24 bg-background overflow-hidden">
      {/* Green aurora background */}
      <div className="absolute inset-0 z-0 opacity-25 pointer-events-none" aria-hidden="true">
        <div className="partners-aurora-bg">
          <div className="partners-shape-1" />
          <div className="partners-shape-2" />
        </div>
      </div>
      <style>{`
        .partners-aurora-bg { position: absolute; inset: 0; filter: blur(110px); }
        .partners-shape-1, .partners-shape-2 { position: absolute; border-radius: 9999px; }
        .partners-shape-1 { width: 620px; height: 620px; background-color: rgba(0, 172, 152, 0.45); top: 0%; left: 8%; animation: partnersAuroraA 22s infinite alternate ease-in-out; }
        .partners-shape-2 { width: 520px; height: 520px; background-color: rgba(16, 185, 129, 0.4); bottom: 0%; right: 8%; animation: partnersAuroraB 26s infinite alternate ease-in-out; }
        @keyframes partnersAuroraA { from { transform: translate(0,0) rotate(0deg); } to { transform: translate(120px,60px) rotate(180deg); } }
        @keyframes partnersAuroraB { from { transform: translate(0,0) rotate(0deg); } to { transform: translate(-120px,-60px) rotate(-180deg); } }
      `}</style>

      <div className="relative z-10 px-6 lg:px-12">
        {/* Section header (consistent with the rest of the site) */}
        <Reveal className="flex items-center gap-4 lg:gap-6 mb-10 lg:mb-16">
          <span className="text-6xl lg:text-8xl font-display font-black text-transparent [-webkit-text-stroke:1px_var(--primary)] select-none">
            06
          </span>
          <div className="flex flex-col">
            <div className="w-12 h-px bg-primary mb-2" />
            <span className="font-mono text-sm lg:text-base tracking-[0.3em] text-primary">PARTENARIATS</span>
          </div>
        </Reveal>

        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 lg:mb-16" delay={0.1}>
          <h2 className="text-3xl lg:text-7xl font-black text-foreground">
            INVESTISSEZ DANS
            <br />
            <span className="text-stroke text-primary">L'AVENIR</span>
          </h2>
          <p className="text-muted-foreground max-w-md lg:text-right">
            Devenir partenaire de NODE 51, c'est s'associer à un mouvement historique qui repositionne l'Afrique sur
            l'échiquier technologique mondial.
          </p>
        </Reveal>

        {/* Formulaire de demande de partenariat */}
        <Reveal delay={0.15}>
          <form
            onSubmit={handleSubmit}
            className="grid gap-6 lg:grid-cols-2 lg:gap-x-12 rounded-2xl border border-border bg-card/40 backdrop-blur-sm p-6 lg:p-10"
          >
            <div className="space-y-6">
              <div>
                <label htmlFor="partner-name" className={LABEL}>
                  NOM COMPLET *
                </label>
                <input
                  id="partner-name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={200}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={INPUT}
                />
              </div>
              <div>
                <label htmlFor="partner-email" className={LABEL}>
                  EMAIL PROFESSIONNEL *
                </label>
                <input
                  id="partner-email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={320}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={INPUT}
                />
              </div>
              <div>
                <label htmlFor="partner-company" className={LABEL}>
                  ENTREPRISE / ORGANISATION
                </label>
                <input
                  id="partner-company"
                  type="text"
                  autoComplete="organization"
                  maxLength={200}
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className={INPUT}
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label htmlFor="partner-message" className={LABEL}>
                VOTRE DEMANDE *
              </label>
              <textarea
                id="partner-message"
                rows={5}
                required
                maxLength={5000}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${INPUT} flex-1 resize-none`}
              />
            </div>

            <div className="lg:col-span-2">
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full bg-primary text-primary-foreground rounded-lg py-3 lg:py-4 font-mono text-sm tracking-widest hover:bg-primary/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "loading" ? "ENVOI…" : "ENVOYER MA DEMANDE"}
              </button>
              {status === "success" && (
                <p className="mt-4 font-mono text-sm text-primary" role="status">
                  ✓ Demande envoyée. Notre équipe partenariats vous répondra rapidement.
                </p>
              )}
              {status === "error" && (
                <p className="mt-4 font-mono text-sm text-destructive" role="alert">
                  {errorMsg}
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
