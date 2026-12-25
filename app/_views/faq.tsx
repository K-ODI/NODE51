"use client"

import { localePath, tr, type Lang } from "@/lib/i18n"
import { Navigation } from "@/components/navigation"
import { PageHeader } from "@/components/page-header"
import { Footer } from "@/components/footer"
import { useState } from "react"
import Link from "next/link"

export function FaqView({ lang }: { lang: Lang }) {
  const t = tr(lang)
  const href = (path: string) => localePath(lang, path)
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqCategories = [
    {
      title: t("GÉNÉRAL", "GENERAL"),
      questions: [
        {
          q: t("Qu'est-ce que NODE 51 ?", "What is NODE 51?"),
          a: t("NODE 51 est un sommet panafricain dédié à la tech, à l'innovation et à la souveraineté numérique. Pour cette première édition, 1 500 participants sont attendus autour de 5 zones thématiques : IA, Blockchain, GreenTech, IoT/Quantum et Women in Tech.", "NODE 51 is a pan-African summit dedicated to tech, innovation and digital sovereignty. This first edition expects 1,500 participants across 5 thematic zones: AI, Blockchain, GreenTech, IoT/Quantum and Women in Tech."),
        },
        {
          q: t("Pourquoi le nom « NODE 51 » ?", "Why the name “NODE 51”?"),
          a: t("NODE 51 symbolise le nœud de connexion entre l'Afrique et le monde. Le « 5 » représente les 5 grandes régions africaines : Afrique du Nord, de l'Ouest, Centrale, de l'Est et Australe. Le « 1 », c'est le reste du monde. « 5 » & « 1 » → « 51 » — le point de convergence où l'Afrique entière se connecte au monde.", "NODE 51 symbolises the node connecting Africa and the world. The “5” stands for Africa's five main regions: North, West, Central, East and Southern Africa. The “1” is the rest of the world. Together they make “51”, the meeting point where all of Africa connects with the world."),
        },
        {
          q: t("Quand et où se déroule l'événement ?", "When and where does the event take place?"),
          a: t("NODE 51 se tiendra le 6 avril 2027 au CICAD (Centre International de Conférences Abdou Diouf) à Diamniadio, Dakar, Sénégal.", "NODE 51 takes place on 6 April 2027 at the CICAD (Abdou Diouf International Conference Centre) in Diamniadio, Dakar, Senegal."),
        },
      ],
    },
    {
      title: t("BILLETTERIE", "TICKETS"),
      questions: [
        {
          q: t("Comment m'inscrire ?", "How do I register?"),
          a: t("La préinscription est ouverte sur la page « Participer ». Elle est gratuite et sans engagement. Vous serez informé en priorité de l'ouverture de la billetterie. Trois formules sont prévues : pass standard, pass premium et pass VIP.", "Pre-registration is open on the “Take part” page. It is free and non-binding, and you will be told first when ticketing opens. Three options are planned: standard, premium and VIP passes."),
        },
        {
          q: t("Quels sont les tarifs prévus ?", "How much will tickets cost?"),
          a: t("Les tarifs ne sont pas encore fixés. Ils seront annoncés à l'ouverture de la billetterie et envoyés en priorité aux personnes préinscrites.", "Prices have not been set yet. They will be announced when ticketing opens and sent first to everyone who has pre-registered."),
        },
        {
          q: t("Y a-t-il des réductions pour les groupes ?", "Are there group discounts?"),
          a: t("Les conditions pour les délégations d'entreprises et les groupes universitaires seront annoncées avec les tarifs. Contactez-nous dès maintenant pour signaler votre besoin.", "Terms for company delegations and university groups will be announced along with the prices. Contact us now to let us know what you need."),
        },
      ],
    },
    {
      title: t("LIEU & ACCÈS", "VENUE & ACCESS"),
      questions: [
        {
          q: t("Comment se rendre au CICAD ?", "How do I get to the CICAD?"),
          a: t("Le CICAD est situé à Diamniadio, à environ 30 km de Dakar. On y accède par le Train Express Régional (TER) depuis Dakar, ou en voiture via l'autoroute à péage. Les informations sur les navettes seront publiées avant l'événement.", "The CICAD is in Diamniadio, about 30 km from Dakar. You can get there on the Regional Express Train (TER) from Dakar, or by car via the toll motorway. Shuttle information will be published before the event."),
        },
        {
          q: t("Y a-t-il un parking sur place ?", "Is there parking on site?"),
          a: t("Oui, le CICAD dispose d'un parking de 200 places. Nous vous conseillons de privilégier le TER.", "Yes, the CICAD has 200 parking spaces. We recommend taking the TER train where possible."),
        },
        {
          q: t("Quels hôtels recommandez-vous ?", "Which hotels do you recommend?"),
          a: t("Une sélection d'hébergements à Diamniadio et à Dakar sera publiée à l'ouverture de la billetterie.", "A selection of accommodation in Diamniadio and Dakar will be published when ticketing opens."),
        },
      ],
    },
    {
      title: t("PARTENARIATS", "PARTNERSHIPS"),
      questions: [
        {
          q: t("Comment devenir partenaire de NODE 51 ?", "How do I become a NODE 51 partner?"),
          a: t("Envoyez-nous votre demande via le formulaire de la section Partenariats de la page d'accueil, ou écrivez à contact@node51.io pour une proposition personnalisée.", "Send us your request using the form in the Partnerships section of the home page, or write to contact@node51.io for a tailored proposal."),
        },
        {
          q: t("Proposez-vous des partenariats médias ?", "Do you offer media partnerships?"),
          a: t("Oui, nous recherchons des partenaires médias africains et internationaux. Contactez contact@node51.io pour discuter des opportunités de collaboration.", "Yes, we are looking for African and international media partners. Contact contact@node51.io to discuss working together."),
        },
        {
          q: t("Quels sont les avantages des partenaires ?", "What do partners get?"),
          a: t("Selon le partenariat défini ensemble : visibilité sur scène, stand, invitations VIP, prises de parole. Chaque partenariat est construit autour de vos objectifs.", "Depending on the partnership we agree: on-stage visibility, a stand, VIP invitations and speaking slots. Each partnership is built around your goals."),
        },
      ],
    },
  ]

  let globalIndex = 0

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <PageHeader
        title={t("QUESTIONS FRÉQUENTES", "FREQUENTLY ASKED QUESTIONS")}
        subtitle={t("Tout ce que vous devez savoir sur NODE 51. Une question non listée ? Contactez-nous.", "Everything you need to know about NODE 51. Question not listed? Contact us.")}
        breadcrumb="FAQ"
      />

      <section className="px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-4xl mx-auto">
          {faqCategories.map((category, catIndex) => (
            <div key={catIndex} className="mb-12">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl font-black text-stroke text-primary">
                  {String(catIndex + 1).padStart(2, "0")}
                </span>
                <h2 className="text-xl font-black text-foreground">{category.title}</h2>
              </div>

              <div className="space-y-2">
                {category.questions.map((item, qIndex) => {
                  const currentGlobalIndex = globalIndex++
                  const isOpen = openIndex === currentGlobalIndex

                  return (
                    <div
                      key={qIndex}
                      className={`border transition-colors ${isOpen ? "border-primary bg-primary/5" : "border-border"}`}
                    >
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : currentGlobalIndex)}
                        aria-expanded={isOpen}
                        className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                      >
                        <span className={`font-bold transition-colors ${isOpen ? "text-primary" : "text-foreground"}`}>
                          {item.q}
                        </span>
                        <span
                          className={`text-2xl transition-transform ${isOpen ? "rotate-45 text-primary" : "text-muted-foreground"}`}
                        >
                          +
                        </span>
                      </button>

                      {isOpen && (
                        <div className="px-6 pb-6">
                          <p className="text-muted-foreground leading-relaxed">{item.a}</p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="max-w-4xl mx-auto mt-16 p-8 bg-card border border-border text-center">
          <h3 className="text-2xl font-black text-foreground mb-4">
            {t("VOUS N'AVEZ PAS TROUVÉ", "DIDN'T FIND")}
            <br />
            {t("VOTRE RÉPONSE ?", "YOUR ANSWER?")}
          </h3>
          <p className="text-muted-foreground mb-6">
            {t("Notre équipe est disponible pour répondre à toutes vos questions.", "Our team is available to answer all your questions.")}
          </p>
          <Link
            href={href("/#contact")}
            className="inline-block px-8 py-4 bg-primary text-primary-foreground font-mono text-sm tracking-wider hover:bg-primary/90 transition-colors"
          >
            {t("NOUS CONTACTER", "CONTACT US")}
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
