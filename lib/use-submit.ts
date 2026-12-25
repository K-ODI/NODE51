"use client"

import { useState } from "react"

/** Envoi JSON commun à tous les formulaires publics. Renvoie true si l'enregistrement a réussi. */
export function useSubmit(url: string) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const submit = async (body: unknown) => {
    setStatus("loading")
    const ok = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then(
      (r) => r.ok,
      () => false,
    )
    setStatus(ok ? "success" : "error")
    return ok
  }
  return { status, setStatus, submit }
}
