"use client"

import { useLang } from "@/lib/use-lang"
import type React from "react"
import { useState } from "react"
import { Reveal } from "@/components/ui/reveal"
import { FormError } from "@/components/form-error"
import { useSubmit } from "@/lib/use-submit"

const EMPTY = { name: "", email: "", company: "", interest: "", message: "" }

export function Contact() {
  const { t } = useLang()
  const [formData, setFormData] = useState(EMPTY)
  const [focused, setFocused] = useState<string | null>(null)
  const { status, submit } = useSubmit("/api/contact")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (await submit(formData)) setFormData(EMPTY)
  }

  const interests = [
    { value: "partner", label: t("Partenariat", "Partnership") },
    { value: "speaker", label: "Speaker" },
    { value: "exhibitor", label: t("Exposant", "Exhibitor") },
    { value: "visitor", label: t("Visiteur", "Visitor") },
    { value: "media", label: t("Média", "Media") },
  ]

  return (
    <section id="contact" className="py-16 lg:py-24 bg-background">
      <div className="px-6 lg:px-12">
        {/* Section label */}
        <Reveal className="flex items-center gap-4 mb-10 lg:mb-16">
          <span className="font-mono text-sm lg:text-base tracking-widest text-muted-foreground">07</span>
          <div className="w-12 h-px bg-primary" />
          <span className="font-mono text-sm lg:text-base tracking-widest text-primary">CONTACT</span>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left side - CTA */}
          <div>
            <h2 className="text-3xl lg:text-7xl font-black text-foreground mb-4">
              {t("REJOIGNEZ LE", "JOIN THE")}
              <br />
              <span className="text-stroke text-primary">{t("MOUVEMENT", "MOVEMENT")}</span>
            </h2>

            <p className="text-base lg:text-lg text-muted-foreground mb-8 max-w-md">
              {t("NODE 51 n'est pas qu'un événement : c'est le catalyseur d'une transformation historique. Écrivons ensemble une page de l'histoire de l'innovation africaine.", "NODE 51 is more than an event: it is the catalyst for a historic transformation. Let's write a page of African innovation history together.")}
            </p>

            {/* Contact info */}
            <div className="space-y-4">
              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-secondary flex items-center justify-center group-hover:bg-primary transition-colors">
                  <span className="font-mono text-xs text-muted-foreground group-hover:text-primary-foreground">@</span>
                </div>
                <div>
                  <span className="font-mono text-[10px] tracking-widest text-muted-foreground">EMAIL</span>
                  <p className="text-foreground font-medium text-sm lg:text-base">contact@node51.io</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-secondary flex items-center justify-center group-hover:bg-primary transition-colors">
                  <span className="font-mono text-xs text-muted-foreground group-hover:text-primary-foreground">
                    WEB
                  </span>
                </div>
                <div>
                  <span className="font-mono text-[10px] tracking-widest text-muted-foreground">{t("SITE WEB", "WEBSITE")}</span>
                  <p className="text-foreground font-medium text-sm lg:text-base">www.node51.io</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-secondary flex items-center justify-center group-hover:bg-primary transition-colors">
                  <span className="font-mono text-xs text-muted-foreground group-hover:text-primary-foreground">
                    TEL
                  </span>
                </div>
                <div>
                  <span className="font-mono text-[10px] tracking-widest text-muted-foreground">{t("TÉLÉPHONE", "PHONE")}</span>
                  <a
                    href="tel:+33783821150"
                    className="block text-foreground font-medium text-sm lg:text-base hover:text-primary transition-colors"
                  >
                    {t("France : +33 7 83 82 11 50", "France: +33 7 83 82 11 50")}
                  </a>
                  <a
                    href="tel:+221772880336"
                    className="block text-foreground font-medium text-sm lg:text-base hover:text-primary transition-colors"
                  >
                    {t("Sénégal : +221 77 288 03 36", "Senegal: +221 77 288 03 36")}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-secondary flex items-center justify-center group-hover:bg-primary transition-colors">
                  <span className="font-mono text-xs text-muted-foreground group-hover:text-primary-foreground">
                    LOC
                  </span>
                </div>
                <div>
                  <span className="font-mono text-[10px] tracking-widest text-muted-foreground">{t("LIEU", "VENUE")}</span>
                  <p className="text-foreground font-medium text-sm lg:text-base">{t("Dakar, Sénégal", "Dakar, Senegal")}</p>
                  <p className="text-sm text-muted-foreground">{t("6 avril 2027", "6 April 2027")}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Form */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-full h-full border border-primary/20" />
            <form onSubmit={handleSubmit} className="relative bg-background border border-border p-6 lg:p-10">
              <div className="space-y-5">
                {/* Name & Email row */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="relative">
                    <label
                      htmlFor="contact-name"
                      className={`absolute left-0 transition-all font-mono text-xs tracking-widest ${
                        focused === "name" || formData.name ? "-top-5 text-primary" : "top-3 text-muted-foreground"
                      }`}
                    >
                      {t("NOM", "NAME")}
                    </label>
                    <input
                      type="text"
                      required
                      id="contact-name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      onFocus={() => setFocused("name")}
                      onBlur={() => setFocused(null)}
                      className="w-full bg-transparent border-b border-border py-3 text-foreground focus:border-primary focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="relative">
                    <label
                      htmlFor="contact-email"
                      className={`absolute left-0 transition-all font-mono text-xs tracking-widest ${
                        focused === "email" || formData.email ? "-top-5 text-primary" : "top-3 text-muted-foreground"
                      }`}
                    >
                      EMAIL
                    </label>
                    <input
                      type="email"
                      required
                      id="contact-email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      onFocus={() => setFocused("email")}
                      onBlur={() => setFocused(null)}
                      className="w-full bg-transparent border-b border-border py-3 text-foreground focus:border-primary focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Company */}
                <div className="relative">
                  <label
                    htmlFor="contact-company"
                    className={`absolute left-0 transition-all font-mono text-xs tracking-widest ${
                      focused === "company" || formData.company ? "-top-5 text-primary" : "top-3 text-muted-foreground"
                    }`}
                  >
                    {t("ENTREPRISE", "COMPANY")}
                  </label>
                  <input
                    type="text"
                    id="contact-company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    onFocus={() => setFocused("company")}
                    onBlur={() => setFocused(null)}
                    className="w-full bg-transparent border-b border-border py-3 text-foreground focus:border-primary focus:outline-none transition-colors"
                  />
                </div>

                {/* Interest selector */}
                <div>
                  <span className="font-mono text-xs tracking-widest text-muted-foreground mb-3 block">
                    {t("SUJET", "SUBJECT")}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {interests.map((interest) => (
                      <button
                        key={interest.value}
                        type="button"
                        aria-pressed={formData.interest === interest.value}
                        onClick={() => setFormData({ ...formData, interest: interest.value })}
                        className={`px-4 py-2 text-sm transition-colors ${
                          formData.interest === interest.value
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {interest.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div className="relative">
                  <label
                    htmlFor="contact-message"
                    className={`absolute left-0 transition-all font-mono text-xs tracking-widest ${
                      focused === "message" || formData.message ? "-top-5 text-primary" : "top-3 text-muted-foreground"
                    }`}
                  >
                    MESSAGE
                  </label>
                  <textarea
                    rows={3}
                    id="contact-message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    className="w-full bg-transparent border-b border-border py-3 text-foreground focus:border-primary focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-primary text-primary-foreground py-3 lg:py-4 font-mono text-sm tracking-wider hover:bg-primary/90 transition-colors flex items-center justify-center gap-3 group disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? t("ENVOI…", "SENDING…") : t("ENVOYER", "SEND")}
                  {status !== "loading" && <span className="group-hover:translate-x-1 transition-transform">→</span>}
                </button>

                {/* Status message */}
                {status === "success" && (
                  <p className="font-mono text-sm text-primary" role="status">
                    {t("✓ Message envoyé. Nous vous répondrons rapidement.", "✓ Message sent. We will get back to you shortly.")}
                  </p>
                )}
                {status === "error" && <FormError />}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
