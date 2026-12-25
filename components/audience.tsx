"use client"

import { useLang } from "@/lib/use-lang"
import Link from "next/link"
import { motion } from "framer-motion"
import { Reveal } from "@/components/ui/reveal"

const EASE = [0.22, 1, 0.36, 1] as const

export function Audience() {
  const { t, href } = useLang()
  const audiences = [
    {
      code: "ENT",
      title: t("ENTREPRISES", "COMPANIES"),
      desc: t("Multinationales, ETI et PME africaines en quête de talents et de partenariats stratégiques", "African multinationals, mid-caps and SMEs looking for talent and strategic partnerships"),
      count: "200+",
      link: "/participer?profil=exposant",
      cta: t("Exposer", "Exhibit"),
    },
    {
      code: "GOV",
      title: t("GOUVERNEMENTS", "GOVERNMENTS"),
      desc: t("Ministères et institutions publiques façonnant les politiques digitales du continent", "Ministries and public institutions shaping the continent's digital policies"),
      count: "15+",
      link: "/#partenaires",
      cta: t("Contact", "Contact"),
    },
    {
      code: "EDU",
      title: t("UNIVERSITÉS", "UNIVERSITIES"),
      desc: t("Établissements d'enseignement supérieur et centres de recherche formant les talents de demain", "Higher education institutions and research centres training tomorrow's talent"),
      count: "10+",
      link: "/participer?profil=visiteur",
      cta: t("Se préinscrire", "Pre-register"),
    },
    {
      code: "STR",
      title: "STARTUPS",
      desc: t("Entrepreneurs développant les solutions technologiques qui transforment l'Afrique", "Entrepreneurs building the technology solutions transforming Africa"),
      count: "500+",
      link: "/participer?profil=startup",
      cta: t("Candidater", "Apply"),
    },
    {
      code: "INV",
      title: t("INVESTISSEURS", "INVESTORS"),
      desc: t("VC, fonds d'investissement et business angels cherchant les prochaines licornes", "VCs, investment funds and business angels looking for the next unicorns"),
      count: "50+",
      link: "/participer?profil=investisseur",
      cta: t("Se préinscrire", "Pre-register"),
    },
    {
      code: "NGO",
      title: t("ONG & FONDATIONS", "NGOs & FOUNDATIONS"),
      desc: t("Organisations engagées dans le développement des compétences et l'inclusion numérique", "Organisations committed to skills development and digital inclusion"),
      count: "15+",
      link: "/#partenaires",
      cta: t("Contact", "Contact"),
    },
  ]

  return (
    <section className="py-16 lg:py-24 bg-background overflow-hidden">
      <div className="px-6 lg:px-12">
        <Reveal className="flex items-center gap-4 lg:gap-6 mb-10 lg:mb-16">
          <span className="text-6xl lg:text-8xl font-display font-black text-transparent [-webkit-text-stroke:1px_var(--primary)] select-none">
            04
          </span>
          <div className="flex flex-col">
            <div className="w-12 h-px bg-primary mb-2" />
            <span className="font-mono text-sm lg:text-base tracking-[0.3em] text-primary">AUDIENCE</span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-3xl lg:text-7xl font-black text-foreground mb-4">
            {t("L'ÉLITE TECH", "AFRICA'S")}
            <br />
            <span className="text-stroke text-primary">{t("AFRICAINE", "TECH LEADERS")}</span>
          </h2>
          <p className="text-base lg:text-lg text-muted-foreground max-w-2xl mb-10 lg:mb-16">
            {t("NODE 51 veut réunir l'écosystème tech du continent et ses partenaires internationaux. Choisissez votre parcours.", "NODE 51 aims to bring together the continent's tech ecosystem and its international partners. Choose your path.")}
          </p>
        </Reveal>

        {/* Audience grid */}
        <div className="snap-row grid md:grid-cols-2 lg:grid-cols-3 gap-px md:bg-border">
          {audiences.map((item, i) => (
            <motion.div
              key={item.code}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.5, ease: EASE, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -6 }}
              className="bg-card md:bg-background p-6 group hover:bg-secondary transition-colors relative"
            >
              {/* Code badge */}
              <span className="font-mono text-[10px] tracking-widest text-primary bg-primary/10 px-2 py-1">
                {item.code}
              </span>

              <h3 className="text-lg lg:text-xl font-black text-foreground mt-4 mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>

              {/* Parcours + objectif */}
              <div className="mt-6 flex items-end justify-between gap-4">
                <Link
                  href={href(item.link)}
                  className="whitespace-nowrap font-mono text-xs tracking-wider text-primary after:absolute after:inset-0 hover:underline"
                >
                  {item.cta} →
                </Link>
                <span className="text-right">
                  <span className="block text-2xl font-display font-black text-foreground/40">{item.count}</span>
                  <span className="block font-mono text-[10px] text-muted-foreground">{t("objectif 2027", "2027 target")}</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Scrolling ticker */}
        <div className="mt-10 py-4 border-y border-border overflow-hidden">
          <div className="marquee flex gap-12 whitespace-nowrap">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-12">
                {[
                  t("NOS OBJECTIFS 2027", "OUR 2027 TARGETS"),
                  t("1 500 PARTICIPANTS ATTENDUS", "1,500 PARTICIPANTS EXPECTED"),
                  t("150 SPEAKERS ATTENDUS", "150 SPEAKERS EXPECTED"),
                  t("20 PAYS AFRICAINS", "20 AFRICAN COUNTRIES"),
                  t("50 INVESTISSEURS", "50 INVESTORS"),
                  t("200 ENTREPRISES", "200 COMPANIES"),
                  t("500 STARTUPS", "500 STARTUPS"),
                  t("2 000 OPPORTUNITÉS", "2,000 OPPORTUNITIES"),
                ].map((text) => (
                  <span key={text} className="flex items-center gap-4">
                    <span className="w-2 h-2 bg-primary" />
                    <span className="font-mono text-sm tracking-wider text-muted-foreground">{text}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
