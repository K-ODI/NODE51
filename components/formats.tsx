"use client"

import { useLang } from "@/lib/use-lang"
import { motion } from "framer-motion"
import { Reveal } from "@/components/ui/reveal"

const EASE = [0.22, 1, 0.36, 1] as const

export function Formats() {
  const { t } = useLang()
  const formats = [
    {
      title: "MAIN STAGE",
      subtitle: "VISION",
      time: "45 MIN",
      desc: t("Keynotes et grands débats sur la souveraineté technologique africaine. Intervenants annoncés prochainement.", "Keynotes and major debates on African technology sovereignty. Speakers to be announced."),
      highlight: true,
    },
    {
      title: "PITCH BATTLE",
      subtitle: "STARTUPS",
      time: "5 MIN/PITCH",
      desc: t("50 startups africaines pitchent devant un jury d'investisseurs. Prix cash et accompagnement.", "50 African startups pitch to a jury of investors. Cash prizes and mentoring."),
      highlight: false,
    },
    {
      title: "HACKATHONS",
      subtitle: "24H",
      time: "NON-STOP",
      desc: t("Marathons de création où développeurs et designers s'affrontent sur des défis concrets.", "Creative marathons where developers and designers compete on real-world challenges."),
      highlight: false,
    },
    {
      title: "MASTERCLASSES",
      subtitle: "PREMIUM",
      time: "2H",
      desc: t("Sessions intensives animées par des experts. Certificats délivrés.", "Intensive sessions led by experts. Certificates awarded."),
      highlight: false,
    },
    {
      title: "JOB & SKILL",
      subtitle: "FAIR",
      time: t("JOURNÉE", "ALL DAY"),
      desc: t("Les entreprises qui recrutent rencontrent les talents africains : emplois et stages.", "Hiring companies meet African talent: jobs and internships."),
      highlight: false,
    },
    {
      title: "GALA VIP",
      subtitle: "& AWARDS",
      time: t("SOIRÉE", "EVENING"),
      desc: t("Soirée prestigieuse et remise des NODE 51 Awards dans 10 catégories d'excellence.", "Gala evening and presentation of the NODE 51 Awards in 10 categories."),
      highlight: true,
    },
  ]

  return (
    <section id="formats" className="py-16 lg:py-24 bg-background">
      <div className="px-6 lg:px-12">
        <Reveal className="flex items-center gap-4 lg:gap-6 mb-10 lg:mb-16">
          <span className="text-6xl lg:text-8xl font-display font-black text-transparent [-webkit-text-stroke:1px_var(--primary)] select-none">
            03
          </span>
          <div className="flex flex-col">
            <div className="w-12 h-px bg-primary mb-2" />
            <span className="font-mono text-sm lg:text-base tracking-[0.3em] text-primary">{t("FORMATS D'ENGAGEMENT", "EVENT FORMATS")}</span>
          </div>
        </Reveal>

        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 lg:mb-16" delay={0.1}>
          <h2 className="text-3xl lg:text-7xl font-black text-foreground">
            {t("AU-DELÀ DE LA", "MORE THAN A")}
            <br />
            <span className="text-stroke text-primary">{t("CONFÉRENCE", "CONFERENCE")}</span>
          </h2>
          <p className="text-muted-foreground max-w-md lg:text-right">
            {t("Une journée d'expériences uniques conçues pour maximiser l'engagement et générer des résultats concrets.", "A day of unique experiences designed to spark engagement and deliver concrete results.")}
          </p>
        </Reveal>

        {/* Formats grid - asymmetric bento style */}
        <div className="snap-row grid md:grid-cols-2 lg:grid-cols-3 gap-px md:bg-border">
          {formats.map((format, i) => (
            <motion.div
              key={format.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.5, ease: EASE, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -6 }}
              className={`relative p-6 transition-colors ${
                format.highlight ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary"
              } ${i === 0 ? "lg:row-span-2" : ""}`}
            >
              {/* Time badge */}
              <span
                className={`inline-block font-mono text-[10px] tracking-widest px-2 py-1 mb-4 ${
                  format.highlight ? "bg-primary-foreground/20" : "bg-secondary"
                }`}
              >
                {format.time}
              </span>

              <h3
                className={`text-xl lg:text-2xl font-black ${format.highlight ? "text-primary-foreground" : "text-foreground"}`}
              >
                {format.title}
              </h3>
              <span
                className={`block text-sm font-light ${format.highlight ? "text-primary-foreground/70" : "text-muted-foreground"}`}
              >
                {format.subtitle}
              </span>

              <p
                className={`mt-3 text-sm leading-relaxed ${format.highlight ? "text-primary-foreground/80" : "text-muted-foreground"}`}
              >
                {format.desc}
              </p>

              {/* Corner accent */}
              <div
                className={`absolute bottom-0 right-0 w-8 h-8 ${
                  format.highlight ? "bg-primary-foreground/10" : "bg-primary/10"
                }`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
