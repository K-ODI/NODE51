"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useLang } from "@/lib/use-lang"

function Logo({ onClick }: { onClick?: () => void }) {
  const { t, href } = useLang()
  return (
    <Link href={href("/")} onClick={onClick} className="flex items-center group" aria-label={t("NODE 51 — Accueil", "NODE 51 — Home")}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/node51-logo.png" alt="NODE 51" className="h-14 lg:h-16 w-auto group-hover:opacity-90 transition-opacity" />
    </Link>
  )
}

function LangSwitch() {
  const { lang, other } = useLang()
  return (
    <Link
      href={other}
      hrefLang={lang === "en" ? "fr" : "en"}
      lang={lang === "en" ? "fr" : "en"}
      aria-label={lang === "en" ? "Passer le site en français" : "Switch to English"}
      className="inline-flex h-11 min-w-11 items-center justify-center gap-1 px-2 font-mono text-xs tracking-wider text-foreground/60 hover:text-foreground transition-colors"
    >
      <span className={lang === "fr" ? "text-foreground font-bold" : ""}>FR</span>/
      <span className={lang === "en" ? "text-foreground font-bold" : ""}>EN</span>
    </Link>
  )
}

export function Navigation() {
  const { t, href } = useLang()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [infoOpen, setInfoOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  const mainLinks = [
    { href: href("/#vision"), label: "VISION" },
    { href: href("/#zones"), label: "ZONES" },
    { href: href("/#innovation-tour"), label: "HACKATHONS" },
    { href: href("/#partenaires"), label: t("PARTENAIRES", "PARTNERS") },
  ]

  const infoLinks = [
    { href: href("/programme"), label: "PROGRAMME" },
    { href: href("/speakers"), label: "SPEAKERS" },
    { href: href("/presse"), label: t("PRESSE", "PRESS") },
    { href: href("/faq"), label: "FAQ" },
    { href: href("/accessibilite"), label: t("ACCÈS & ACCESSIBILITÉ", "VENUE & ACCESSIBILITY") },
  ]

  const link =
    "px-4 py-2 text-xs font-mono tracking-wider text-foreground/85 hover:text-foreground hover:bg-secondary transition-all"

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${scrolled || isOpen ? "bg-background/95 backdrop-blur-sm" : "bg-gradient-to-b from-black/80 via-black/50 to-transparent"}`}
      >
        <div className="flex items-center justify-between px-6 lg:px-12 h-20">
          <Logo />

          <div className="hidden lg:flex items-center gap-1">
            {mainLinks.map((l) => (
              <Link key={l.href} href={l.href} className={link}>
                {l.label}
              </Link>
            ))}

            <div
              className="relative"
              onMouseEnter={() => setInfoOpen(true)}
              onMouseLeave={() => setInfoOpen(false)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) setInfoOpen(false)
              }}
            >
              <button
                className={`${link} flex items-center gap-2`}
                onClick={() => setInfoOpen((v) => !v)}
                aria-expanded={infoOpen}
                aria-haspopup="true"
              >
                {t("INFOS", "INFO")}
                <svg
                  className={`w-3 h-3 transition-transform ${infoOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="square" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {infoOpen && (
                <div className="absolute top-full left-0 bg-card border border-border min-w-[220px]">
                  {infoLinks.map((l) => (
                    <Link key={l.href} href={l.href} className={`block py-3 border-b border-border last:border-b-0 ${link}`}>
                      {l.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <LangSwitch />
            <Link
              href={href("/participer")}
              className="ml-2 px-6 py-3 bg-primary text-primary-foreground text-xs font-mono font-bold tracking-wider hover:bg-primary/90 transition-colors"
            >
              {t("ME PRÉINSCRIRE", "PRE-REGISTER")}
            </Link>
          </div>

          <div className="flex items-center gap-1 lg:hidden">
            <LangSwitch />
            <button
              className="w-12 h-12 flex flex-col items-center justify-center gap-1.5"
              onClick={() => setIsOpen(true)}
              aria-label={t("Ouvrir le menu", "Open menu")}
              aria-expanded={isOpen}
            >
              <span className="w-6 h-0.5 bg-foreground" />
              <span className="w-6 h-0.5 bg-foreground" />
              <span className="w-6 h-0.5 bg-foreground" />
            </button>
          </div>
        </div>
      </nav>

      {isOpen && (
        <div className="lg:hidden fixed inset-0 bg-background z-[55] overflow-y-auto">
          <div className="flex items-center justify-between px-6 h-20 border-b border-border">
            <Logo onClick={() => setIsOpen(false)} />
            <button
              className="w-12 h-12 flex items-center justify-center"
              onClick={() => setIsOpen(false)}
              aria-label={t("Fermer le menu", "Close menu")}
            >
              <svg className="w-8 h-8 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="square" d="M6 6l12 12M6 18L18 6" />
              </svg>
            </button>
          </div>

          <div className="flex flex-col p-6">
            <Link
              href={href("/participer")}
              onClick={() => setIsOpen(false)}
              className="mb-4 py-4 bg-primary text-primary-foreground text-center font-mono font-bold text-sm tracking-wider"
            >
              {t("ME PRÉINSCRIRE", "PRE-REGISTER")}
            </Link>
            {mainLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setIsOpen(false)}
                className="py-4 border-b border-border text-2xl font-black tracking-tight text-foreground hover:text-primary transition-colors"
              >
                {l.label}
              </Link>
            ))}
            {infoLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setIsOpen(false)}
                className="py-3 border-b border-border text-base font-bold tracking-tight text-muted-foreground hover:text-foreground transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
