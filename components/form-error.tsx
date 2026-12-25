"use client"

import { useLang } from "@/lib/use-lang"

export function FormError() {
  const { t } = useLang()
  return (
    <p className="mt-4 font-mono text-sm text-destructive" role="alert">
      {t("L'envoi a échoué. Réessayez ou écrivez-nous à ", "Something went wrong. Please try again or email ")}
      <a href="mailto:contact@node51.io" className="underline">
        contact@node51.io
      </a>
      .
    </p>
  )
}
