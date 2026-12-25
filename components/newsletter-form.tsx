"use client"

import { useLang } from "@/lib/use-lang"
import { useState } from "react"
import { FormError } from "@/components/form-error"
import { useSubmit } from "@/lib/use-submit"

export function NewsletterForm() {
  const [email, setEmail] = useState("")
  const { t } = useLang()
  const { status, submit } = useSubmit("/api/newsletter")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (await submit({ email, source: "footer" })) setEmail("")
  }

  return (
    <div>
      <h4 className="font-mono text-[10px] tracking-widest text-primary mb-3">NEWSLETTER</h4>
      <form onSubmit={handleSubmit} className="flex items-center border-b border-border focus-within:border-primary transition-colors">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t("vous@email.com", "you@email.com")}
          aria-label={t("Adresse email", "Email address")}
          className="flex-1 min-w-0 bg-transparent py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          aria-label={t("S'inscrire à la newsletter", "Subscribe to the newsletter")}
          className="ml-2 shrink-0 font-mono text-xs tracking-wider text-primary hover:text-foreground transition-colors disabled:opacity-60"
        >
          {status === "loading" ? "…" : t("S'INSCRIRE →", "SUBSCRIBE →")}
        </button>
      </form>
      {status === "success" && (
        <p className="mt-2 font-mono text-xs text-primary" role="status">
          {t("✓ Merci, votre inscription est enregistrée.", "✓ Thank you, you are subscribed.")}
        </p>
      )}
      {status === "error" && <FormError />}
    </div>
  )
}
