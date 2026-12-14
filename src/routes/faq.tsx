import heroImgAssetUrl from "@/assets/nairobi.jpg?url";
const heroImgAsset = { url: heroImgAssetUrl };
const heroImg = heroImgAsset.url;
import sideImgAssetUrl from "@/assets/evening-guest.jpg?url";
const sideImgAsset = { url: sideImgAssetUrl };
const sideImg = sideImgAsset.url;
import type { ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageHero, Section } from "@/components/site/Bits";
import { ARTICLE_53, ARTICLE_53_FR, REGISTRATION_URL } from "@/lib/conference";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "FAQs · ACTCD 2027" },
      {
        name: "description",
        content:
          "Answers to common questions about dates, format, languages, abstracts and partnerships at ACTCD 2027.",
      },
      { property: "og:title", content: "ACTCD 2027 FAQs" },
      { property: "og:description", content: "Frequently asked questions about the Conference." },
    ],
  }),
  component: FAQ,
});

const QA_EN: [string, ReactNode][] = [
  [
    "When and where is the Conference?",
    "21–23 April 2027 in Nairobi, Kenya, held in person with an option for virtual attendance.",
  ],
  ["Which languages are used?", "English and French, with simultaneous interpretation."],
  [
    "How do I register?",
    <>
      Registration for in-person and virtual participation is handled through Whova.{" "}
      <a
        href={REGISTRATION_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-primary underline underline-offset-4"
      >
        Open the registration page
      </a>
      .
    </>,
  ],
  ["When does the call for abstracts open?", "October or November 2026."],
  [
    "Who convenes the Conference?",
    "The African Capacity Building Foundation, with the Ministry of Health of Kenya, the African Union Commission, the Africa CDC, WHO AFRO, the FCTC Secretariat and other partners.",
  ],
  ["Does the Conference accept industry sponsorship?", ARTICLE_53],
];

const QA_FR: [string, ReactNode][] = [
  [
    "Quand et où se tient la Conférence ?",
    "Les 21–23 avril 2027 à Nairobi, au Kenya, en présentiel avec une option de participation en ligne.",
  ],
  ["Quelles langues sont utilisées ?", "L'anglais et le français, avec interprétation simultanée."],
  [
    "Comment m'inscrire ?",
    <>
      L'inscription pour une participation en personne ou en ligne se fait sur Whova.{" "}
      <a
        href={REGISTRATION_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-primary underline underline-offset-4"
      >
        Ouvrir la page d'inscription
      </a>
      .
    </>,
  ],
  ["Quand l'appel à résumés ouvre-t-il ?", "En octobre ou novembre 2026."],
  [
    "Qui convoque la Conférence ?",
    "The African Capacity Building Foundation, avec le ministère de la Santé du Kenya, la Commission de l'Union africaine, Africa CDC, l'OMS AFRO, le Secrétariat de la CCLAT et d'autres partenaires.",
  ],
  ["La Conférence accepte-t-elle des parrainages de l'industrie ?", ARTICLE_53_FR],
];

function FAQ() {
  const { fr } = useLang();
  const qa = fr ? QA_FR : QA_EN;

  return (
    <>
      <PageHero image={heroImg} imgClassName="object-[center_12%]" title={fr ? "FAQ" : "FAQs"} />
      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-5">
          <Accordion type="single" collapsible className="lg:col-span-3">
            {qa.map(([q, a]) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger className="text-left text-lg font-semibold">{q}</AccordionTrigger>
                <AccordionContent className="text-base text-foreground/80">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <figure className="group relative overflow-hidden rounded-sm card-hover lg:col-span-2">
            <img
              src={sideImg}
              alt={
                fr
                  ? "Un invité à la réception de clôture de la 2e ACTCD, Accra 2024"
                  : "A guest at the closing reception of the 2nd ACTCD, Accra 2024"
              }
              loading="lazy"
              className="aspect-[4/3] w-full object-cover object-top transition duration-700 card-zoom"
            />
            <div className="absolute inset-x-0 bottom-0 h-1 bg-primary" />
          </figure>
        </div>
      </Section>
    </>
  );
}
