"use client"

import type { T } from "@/lib/i18n"
import { useLang } from "@/lib/use-lang"
import Link from "next/link"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const FAQ_IMAGE = "/faq-homme.jpg"

const getFaqs = (t: T) => [
  {
    question: t("Pourquoi le nom NODE 51 ?", "Why the name NODE 51?"),
    answer:
      t("NODE 51 symbolise le nœud de connexion entre l'Afrique et le monde. Le 5 représente les 5 régions du continent — Afrique du Nord, de l'Ouest, Centrale, de l'Est et Australe. Le 1 représente le reste du monde. 5 + 1 = 51 : le point de convergence où l'Afrique s'unit pour dialoguer avec le monde.", "NODE 51 symbolises the node connecting Africa and the world. The 5 stands for the continent's five regions: North, West, Central, East and Southern Africa. The 1 stands for the rest of the world. 5 + 1 = 51: the meeting point where Africa unites to engage with the world."),
  },
  {
    question: t("Quand et où se déroule NODE 51 ?", "When and where does NODE 51 take place?"),
    answer:
      t("NODE 51 se tiendra le 6 avril 2027 au CICAD (Centre International de Conférences Abdou Diouf) à Diamniadio, Dakar, Sénégal.", "NODE 51 takes place on 6 April 2027 at the CICAD (Abdou Diouf International Conference Centre) in Diamniadio, Dakar, Senegal."),
  },
  {
    question: t("Comment participer ?", "How can I take part?"),
    answer:
      t("NODE 51 s'adresse aux startups, investisseurs, décideurs publics, développeurs, chercheurs, entreprises et passionnés de tech africaine. La préinscription est gratuite et sans engagement. Les tarifs seront annoncés à l'ouverture de la billetterie.", "NODE 51 is for startups, investors, policy makers, developers, researchers, companies and anyone passionate about African tech. Pre-registration is free and non-binding. Prices will be announced when ticketing opens."),
  },
  {
    question: t("Comment devenir partenaire ?", "How do I become a partner?"),
    answer:
      t("Envoyez-nous votre demande via le formulaire de la section Partenariats ou à contact@node51.io. Notre équipe vous proposera un partenariat adapté à vos objectifs.", "Send us your request using the form in the Partnerships section or at contact@node51.io. Our team will suggest a partnership suited to your goals."),
  },
]

// Mise en page adaptée de 21st.dev/@prebuiltui/faq-sections, sur l'accordéon accessible du site.
export function FAQ() {
  const { t, href } = useLang()
  return (
    <section id="faq" className="py-16 lg:py-24 bg-background">
      <div className="flex flex-col gap-10 px-6 md:flex-row md:items-start md:gap-12 lg:gap-20 lg:px-12">
        {/* Le zoom masque les bandes unies de part et d'autre de la photo */}
        <div className="aspect-[3/4] w-full shrink-0 overflow-hidden rounded-2xl border border-border md:w-2/5 lg:w-1/3 lg:max-w-lg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={FAQ_IMAGE}
            alt={t("Jeune homme portant un casque VR — NODE 51", "Young man wearing a VR headset — NODE 51")}
            loading="lazy"
            className="h-full w-full origin-top scale-[1.3] object-cover"
          />
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-mono text-sm tracking-[0.3em] text-primary">FAQ</p>
          <h2 className="mt-3 text-3xl lg:text-7xl font-black text-foreground">
            {t("VOS QUESTIONS,", "YOUR QUESTIONS,")}
            <br />
            <span className="text-stroke text-primary">{t("NOS RÉPONSES", "ANSWERED")}</span>
          </h2>
          <p className="mt-4 mb-6 max-w-2xl text-base lg:text-lg text-muted-foreground">
            {t("L'essentiel pour préparer votre venue à Dakar le 6 avril 2027.", "The essentials for planning your trip to Dakar on 6 April 2027.")}
          </p>

          <Accordion type="single" collapsible defaultValue="item-0">
            {getFaqs(t).map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-white/15 last:border-b">
                <AccordionTrigger className="cursor-pointer py-5 text-base lg:text-lg font-bold text-foreground hover:text-primary hover:no-underline data-[state=open]:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="max-w-3xl pb-6 text-base leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <Link href={href("/faq")} className="mt-8 inline-block py-2 font-mono text-sm tracking-wider text-primary hover:underline">
            {t("VOIR TOUTES LES QUESTIONS →", "SEE ALL QUESTIONS →")}
          </Link>
        </div>
      </div>
    </section>
  )
}
