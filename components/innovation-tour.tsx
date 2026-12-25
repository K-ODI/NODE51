"use client"

import { useLang } from "@/lib/use-lang"
import { useState } from "react"
import { motion } from "framer-motion"
import { Reveal } from "@/components/ui/reveal"
import { HackathonModal } from "@/components/hackathon-modal"
import { getStages } from "@/lib/hackathons"
import type { T } from "@/lib/i18n"

const EASE = [0.22, 1, 0.36, 1] as const

const getTracks = (t: T) => [
  {
    title: "AI FOR AFRICA",
    desc: t("Solutions IA adaptées aux réalités africaines.", "AI solutions suited to African realities."),
    topics: [t("Apprentissage automatique", "Machine learning"), t("Éthique de l'IA", "AI ethics"), t("IA générative africaine", "African generative AI")],
  },
  {
    title: "BLOCKCHAIN FOR AFRICA",
    desc: t("Outils d'inclusion financière pour les populations non bancarisées.", "Financial inclusion tools for unbanked populations."),
    topics: ["DeFi", t("Identité financière", "Financial identity"), t("Traçabilité", "Traceability")],
  },
  {
    title: "TECH FOR GOOD",
    desc: t("Innovation pour un développement durable.", "Innovation for sustainable development."),
    topics: ["AgriTech", t("Énergies renouvelables", "Renewable energy"), t("Mobilité durable", "Sustainable mobility")],
  },
]

export function InnovationTour() {
  const { t } = useLang()
  const [openHackathon, setOpenHackathon] = useState<string | null>(null)

  return (
    <section id="innovation-tour" className="py-16 lg:py-24 bg-background overflow-hidden">
      <div className="px-6 lg:px-12">
        {/* Section label */}
        <Reveal className="flex items-center gap-4 lg:gap-6 mb-10 lg:mb-16">
          <span className="text-6xl lg:text-8xl font-display font-black text-transparent [-webkit-text-stroke:1px_var(--primary)] select-none">
            05
          </span>
          <div className="flex flex-col">
            <div className="w-12 h-px bg-primary mb-2" />
            <span className="font-mono text-sm lg:text-base tracking-[0.3em] text-primary">INNOVATION TOUR</span>
          </div>
        </Reveal>

        {/* Heading + intro */}
        <Reveal delay={0.1}>
          <h2 className="text-3xl lg:text-7xl font-black text-foreground mb-6">
            {t("UN CYCLE DE HACKATHONS", "A SERIES OF INTERNATIONAL")}
            <br />
            <span className="text-stroke text-primary">{t("INTERNATIONAUX", "HACKATHONS")}</span>
          </h2>
          <div className="max-w-3xl space-y-4 text-base lg:text-lg text-muted-foreground leading-relaxed">
            <p>
              {t("En amont du sommet, NODE51 déploie un cycle de hackathons internationaux réunissant développeurs, designers et entrepreneurs autour de défis tech africains concrets.", "Ahead of the summit, NODE51 is running a series of international hackathons bringing developers, designers and entrepreneurs together around real African tech challenges.")}
            </p>
            <p>
              {t("Les équipes lauréates de chaque édition se qualifient pour la grande finale lors du Sommet NODE51 à Dakar.", "The winning teams from each edition qualify for the grand final at the NODE51 Summit in Dakar.")}
            </p>
          </div>
        </Reveal>

        {/* 3 tracks */}
        <div className="mt-12 lg:mt-20">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-px bg-primary" />
            <span className="font-mono text-xs lg:text-sm tracking-[0.3em] text-muted-foreground">{t("LES 3 THÉMATIQUES", "THE 3 TRACKS")}</span>
          </div>
          <div className="snap-row grid md:grid-cols-3 gap-px md:bg-border">
            {getTracks(t).map((track, i) => (
              <motion.div
                key={track.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.5, ease: EASE, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="bg-card p-6 hover:bg-secondary transition-colors"
              >
                <span className="font-mono text-[10px] tracking-widest text-primary bg-primary/10 px-2 py-1">
                  0{i + 1}
                </span>
                <h3 className="text-lg lg:text-xl font-black text-foreground mt-4">{track.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mt-2">{track.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {track.topics.map((topic) => (
                    <span key={topic} className="font-mono text-[11px] text-foreground/80 bg-secondary px-2 py-1">
                      {topic}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Calendar */}
        <div className="mt-12 lg:mt-20">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-px bg-primary" />
            <span className="font-mono text-xs lg:text-sm tracking-[0.3em] text-muted-foreground">
              {t("CALENDRIER 2026 – 2027", "2026 – 2027 CALENDAR")}
            </span>
          </div>

          <div className="snap-row grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {getStages(t).map((row, i) => (
              <motion.article
                key={row.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.45, ease: EASE, delay: (i % 3) * 0.08 }}
                className={`group flex flex-col rounded-2xl overflow-hidden border transition-colors ${
                  row.status === "final" ? "border-primary/50 bg-primary/[0.06]" : "border-border bg-card/40 hover:border-primary/40"
                }`}
              >
                {/* Visuel */}
                <div className="relative h-44 lg:h-48 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/hackathons/${row.id}.jpg`}
                    alt={`Hackathon NODE51 — ${row.place}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  <span
                    className={`absolute top-3 left-3 font-mono text-[10px] tracking-widest px-2.5 py-1 rounded-full ${
                      row.status === "final"
                        ? "bg-primary text-primary-foreground"
                        : "bg-background/70 backdrop-blur-sm text-foreground border border-white/10"
                    }`}
                  >
                    {row.format}
                  </span>
                  <span className="absolute bottom-3 left-3 font-mono text-xs font-bold text-primary bg-background/70 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/10">
                    {row.date}
                  </span>
                </div>

                {/* Contenu */}
                <div className="flex flex-col flex-1 p-5">
                  <h4 className="text-lg font-black text-foreground">{row.place}</h4>
                  {row.venue && (
                    <p className="text-xs text-muted-foreground mt-0.5">{row.venue}</p>
                  )}
                  <p className="text-sm text-muted-foreground mt-3 mb-5 leading-relaxed">{row.themes}</p>
                  {row.status === "done" && (
                    <p className="mt-auto py-2.5 font-mono text-xs tracking-widest text-muted-foreground">
                      ✓ {t("TERMINÉ", "COMPLETED")}
                    </p>
                  )}
                  {(row.status === "open" || row.status === "tbc") && (
                    <button
                      type="button"
                      onClick={() => setOpenHackathon(row.id)}
                      className={`group/btn mt-auto inline-flex items-center justify-center gap-2 w-full font-mono text-xs tracking-widest rounded-lg py-3 transition-colors ${
                        row.status === "open"
                          ? "bg-primary text-primary-foreground hover:bg-primary/90"
                          : "border border-primary/50 text-primary hover:bg-primary/10"
                      }`}
                    >
                      {row.status === "open" ? t("S'INSCRIRE", "SIGN UP") : t("ME PRÉVENIR", "NOTIFY ME")}
                      <span className="transition-transform group-hover/btn:translate-x-1">→</span>
                    </button>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      <HackathonModal stageId={openHackathon} onClose={() => setOpenHackathon(null)} />
    </section>
  )
}
