"use client"

import { useLang } from "@/lib/use-lang"
import { useState } from "react"
import type { T } from "@/lib/i18n"
import { motion, AnimatePresence } from "framer-motion"
import { Reveal } from "@/components/ui/reveal"
import { InteractiveImageAccordion } from "@/components/ui/interactive-image-accordion"

const getZones = (t: T) => [
  {
    id: "ai",
    number: "01",
    title: "AI & DATA ETHICS",
    subtitle: "HALL",
    accent: "#22d3ee", // cyan
    description:
      t("L'intelligence artificielle représente une opportunité majeure pour l'Afrique de développer des solutions adaptées à ses réalités.", "Artificial intelligence is a major opportunity for Africa to develop solutions suited to its own realities."),
    topics: [
      t("Machine Learning appliqué aux défis africains", "Machine learning for African challenges"),
      t("Éthique et régulation de l'IA", "AI ethics and regulation"),
      t("Souveraineté des données", "Data sovereignty"),
      t("IA générative africaine", "African generative AI"),
    ],
  },
  {
    id: "blockchain",
    number: "02",
    title: "BLOCKCHAIN & WEB3",
    subtitle: "ARENA",
    accent: "#f59e0b", // amber
    description:
      t("La révolution blockchain offre à l'Afrique l'opportunité de construire des systèmes financiers inclusifs et transparents.", "The blockchain revolution gives Africa the opportunity to build inclusive, transparent financial systems."),
    topics: [
      t("DeFi et inclusion financière", "DeFi and financial inclusion"),
      t("Tokenisation d'actifs africains", "Tokenisation of African assets"),
      t("Identité numérique souveraine", "Sovereign digital identity"),
      t("Smart contracts agriculture", "Smart contracts for agriculture"),
    ],
  },
  {
    id: "greentech",
    number: "03",
    title: "GREENTECH & CLIMATE",
    subtitle: "ZONE",
    accent: "#00AC98", // green
    description:
      t("Face aux défis climatiques, l'Afrique possède les ressources pour devenir leader mondial des technologies vertes.", "Facing climate challenges, Africa has the resources to become a world leader in green technology."),
    topics: [
      t("Solutions solaires et énergies propres", "Solar and clean energy solutions"),
      t("Mobilité électrique durable", "Sustainable electric mobility"),
      t("AgriTech intelligente", "Smart AgriTech"),
      t("Gestion de l'eau", "Water management"),
    ],
  },
  {
    id: "iot",
    number: "04",
    title: "IOT & QUANTUM",
    subtitle: "FUTURE LAB",
    accent: "#a78bfa", // violet
    description: t("Les technologies émergentes représentent le prochain saut quantique du développement africain.", "Emerging technologies are the next quantum leap in African development."),
    topics: [t("Smart Cities connectées", "Connected smart cities"), t("Computing quantique appliqué", "Applied quantum computing"), t("Infrastructure 5G/6G", "5G/6G infrastructure"), t("Métavers africain", "African metaverse")],
  },
  {
    id: "women",
    number: "05",
    title: "WOMEN IN TECH",
    subtitle: "AFRICA DISTRICT",
    accent: "#f472b6", // rose
    description:
      t("L'inclusion des femmes dans la tech n'est pas qu'une question d'équité : c'est un impératif économique.", "Including women in tech is not only a matter of fairness: it is an economic imperative."),
    topics: [
      t("Mentorat et formation ciblée", "Mentoring and targeted training"),
      t("Accès au financement", "Access to funding"),
      t("Réseau femmes leaders tech", "Network of women tech leaders"),
      t("Initiatives de parité", "Gender parity initiatives"),
    ],
  },
]

const EASE = [0.22, 1, 0.36, 1] as const

export function Zones() {
  const { t } = useLang()
  const zones = getZones(t)
  const [activeId, setActiveId] = useState("ai")
  const activeZone = zones.find((zone) => zone.id === activeId) ?? zones[0]

  return (
    <section id="zones" className="relative py-16 lg:py-24 bg-background">
      <div className="px-6 lg:px-12">
        <Reveal className="flex items-center gap-4 lg:gap-6 mb-10 lg:mb-16">
          <span className="text-6xl lg:text-8xl font-display font-black text-transparent [-webkit-text-stroke:1px_var(--primary)] select-none">
            02
          </span>
          <div className="flex flex-col">
            <div className="w-12 h-px bg-primary mb-2" />
            <span className="font-mono text-sm lg:text-base tracking-[0.3em] text-primary">{t("ZONES THÉMATIQUES", "THEMATIC ZONES")}</span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-3xl lg:text-7xl font-black text-foreground mb-4">
            {t("5 UNIVERS", "5 IMMERSIVE")}
            <br />
            <span className="text-stroke text-primary">{t("IMMERSIFS", "WORLDS")}</span>
          </h2>
          <p className="text-base lg:text-lg text-muted-foreground max-w-2xl mb-10 lg:mb-16">
            {t("Chaque zone est conçue comme un écosystème complet avec conférences, démonstrations, ateliers pratiques et networking.", "Each zone is designed as a complete ecosystem with talks, demos, hands-on workshops and networking.")}
          </p>
        </Reveal>

        {/* Zone selector */}
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left: Zone images */}
          <InteractiveImageAccordion
            className="lg:col-span-7"
            items={zones.map((zone) => ({ id: zone.id, title: zone.title, imageUrl: `/zones/${zone.id}.jpg` }))}
            activeId={activeZone.id}
            onSelect={setActiveId}
          />

          {/* Right: Active zone detail (animated on change) */}
          <div className="lg:col-span-5">
            <div className="relative border border-border bg-background overflow-hidden lg:min-h-[540px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeZone.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="relative p-6 lg:p-10"
                >
                  {/* Accent bar */}
                  <motion.div
                    className="absolute top-0 left-0 w-full h-1 origin-left"
                    style={{ background: activeZone.accent }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  />

                  {/* Watermark number in the zone's colour */}
                  <span
                    className="absolute top-4 right-4 text-[120px] font-display font-black text-transparent leading-none select-none"
                    style={{ WebkitTextStroke: `1px ${activeZone.accent}`, opacity: 0.18 }}
                  >
                    {activeZone.number}
                  </span>

                  <div className="relative z-10">
                    <h3 className="text-2xl lg:text-4xl font-black text-foreground mb-2">{activeZone.title}</h3>
                    <span className="font-mono text-sm" style={{ color: activeZone.accent }}>
                      {activeZone.subtitle}
                    </span>

                    <p className="mt-4 lg:mt-6 text-muted-foreground leading-relaxed max-w-xl">
                      {activeZone.description}
                    </p>

                    <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-1 gap-3">
                      {activeZone.topics.map((topic, i) => (
                        <motion.div
                          key={topic}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, ease: EASE, delay: 0.1 + i * 0.06 }}
                          className="flex items-center gap-3 p-3 bg-secondary"
                        >
                          <span className="w-2 h-2 rounded-full" style={{ background: activeZone.accent }} />
                          <span className="text-sm text-foreground">{topic}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
