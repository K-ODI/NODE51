"use client"

import { useLang } from "@/lib/use-lang"
import Link from "next/link"
import { TextHoverEffect, FooterBackgroundGradient } from "@/components/ui/hover-footer"
import { NewsletterForm } from "@/components/newsletter-form"

export function Footer() {
  const { t, href } = useLang()
  const currentYear = new Date().getFullYear()

  const infoLinks = [
    { href: "/participer", label: t("Participer", "Take part") },
    { href: "/programme", label: "Programme" },
    { href: "/speakers", label: "Speakers" },
    { href: "/presse", label: t("Presse", "Press") },
    { href: "/faq", label: "FAQ" },
    { href: "/accessibilite", label: t("Accès & accessibilité", "Venue & accessibility") },
  ]

  const socialLinks = [
    { label: "X", href: "https://x.com/node51africa" },
    { label: "IN", href: "https://linkedin.com/company/node51" },
    { label: "YT", href: "https://youtube.com/@node51africa" },
    { label: "IG", href: "https://instagram.com/node51africa" },
  ]

  return (
    <footer className="relative bg-background overflow-hidden">
      <FooterBackgroundGradient />

      {/* Main footer content */}
      <div className="relative z-10 px-6 lg:px-12 py-16">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <Link href={href("/")} className="inline-block group mb-6" aria-label={t("NODE 51 — Accueil", "NODE 51 — Home")}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/node51-logo.png"
                alt="NODE 51"
                className="h-14 lg:h-16 w-auto group-hover:opacity-90 transition-opacity"
              />
            </Link>

            <p className="text-muted-foreground max-w-sm mb-6">
              {t("African Tech, Innovation & Sovereignty Day. Le catalyseur de la transformation technologique africaine.", "African Tech, Innovation & Sovereignty Day. The catalyst for Africa's technology transformation.")}
            </p>

            <div className="max-w-sm mb-8">
              <NewsletterForm />
            </div>

            <div className="flex gap-1">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-secondary hover:bg-primary flex items-center justify-center transition-colors group"
                >
                  <span className="font-mono text-xs text-muted-foreground group-hover:text-primary-foreground">
                    {social.label}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Navigation columns */}
          <div className="lg:col-span-7 grid sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-mono text-xs tracking-widest text-primary mb-6">NAVIGATION</h3>
              <ul className="space-y-3">
                {[
                  { href: "/#vision", label: "Vision" },
                  { href: "/#zones", label: "Zones" },
                  { href: "/#formats", label: "Formats" },
                  { href: "/#partenaires", label: t("Partenaires", "Partners") },
                  { href: "/#contact", label: "Contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={href(link.href)}
                      className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs tracking-widest text-primary mb-6">INFORMATIONS</h3>
              <ul className="space-y-3">
                {infoLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={href(item.href)}
                      className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs tracking-widest text-primary mb-6">CONTACT</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href="mailto:contact@node51.io"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    contact@node51.io
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.node51.io"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    www.node51.io
                  </a>
                </li>
                <li>
                  <a href="tel:+33783821150" className="text-muted-foreground hover:text-foreground transition-colors">
                    {t("France : +33 7 83 82 11 50", "France: +33 7 83 82 11 50")}
                  </a>
                </li>
                <li>
                  <a href="tel:+221772880336" className="text-muted-foreground hover:text-foreground transition-colors">
                    {t("Sénégal : +221 77 288 03 36", "Senegal: +221 77 288 03 36")}
                  </a>
                </li>
                <li className="text-muted-foreground">{t("Dakar, Sénégal", "Dakar, Senegal")}</li>
              </ul>

              <div className="mt-8 p-4 bg-white/5 border-l-2 border-primary">
                <span className="font-mono text-[10px] tracking-widest text-muted-foreground">{t("DATES", "DATE")}</span>
                <p className="text-foreground font-black">{t("6 AVRIL 2027", "6 APRIL 2027")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="px-6 lg:px-12 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-mono text-xs text-muted-foreground">© {currentYear} {t("NODE 51. TOUS DROITS RÉSERVÉS.", "NODE 51. ALL RIGHTS RESERVED.")}</p>
          <div className="flex gap-8 font-mono text-xs text-muted-foreground">
            <Link href={href("/mentions-legales")} className="hover:text-foreground transition-colors">
              {t("MENTIONS LÉGALES", "LEGAL NOTICE")}
            </Link>
            <Link href={href("/confidentialite")} className="hover:text-foreground transition-colors">
              {t("CONFIDENTIALITÉ", "PRIVACY")}
            </Link>
          </div>
        </div>
      </div>

      {/* Interactive hover text (desktop) */}
      <div className="relative hidden lg:flex h-[24rem] -mt-24 -mb-24 items-center justify-center overflow-hidden">
        <TextHoverEffect text="NODE 51" />
      </div>

      {/* Static wordmark (mobile) */}
      <div className="lg:hidden relative overflow-hidden py-8 bg-background">
        <div className="flex whitespace-nowrap">
          <span className="text-[15vw] font-black text-foreground/[0.03] leading-none tracking-tighter">
            {t("NODE 51 • DAKAR 2027 • SOUVERAINETÉ TECH •", "NODE 51 • DAKAR 2027 • TECH SOVEREIGNTY •")}
          </span>
        </div>
      </div>
    </footer>
  )
}
