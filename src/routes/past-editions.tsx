import heroImgAssetUrl from "@/assets/lounge-friends.jpg?url";
const heroImgAsset = { url: heroImgAssetUrl };
const heroImg = heroImgAsset.url;
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download } from "lucide-react";
import communiqueEn from "@/assets/docs/Communique_Final_1330hrs_ACTD.docx?url";
import communiqueFr from "@/assets/docs/Communique_Final_1330hrs_ACTD_french.docx?url";
import { editionImages } from "@/lib/edition-images";
import { PageHero, Section } from "@/components/site/Bits";
import { trackAccent } from "@/lib/accents";
import {
  PAST_EDITIONS,
  PAST_EDITIONS_FR,
  RESOLUTIONS_2024,
  RESOLUTIONS_2024_FR,
} from "@/lib/conference";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/past-editions")({
  head: () => ({
    meta: [
      { title: "Past Editions · ACTCD 2021 and 2024" },
      {
        name: "description",
        content:
          "The 1st ACTCD (virtual, 2021) and the 2nd ACTCD (Accra, Ghana, 2024): themes, participation and the 2024 Accra Communiqué.",
      },
      { property: "og:title", content: "ACTCD Past Editions" },
      {
        property: "og:description",
        content: "Themes, participation and resolutions from the 2021 and 2024 editions of ACTCD.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PastEditions,
});

function PastEditions() {
  const { fr } = useLang();
  const editions = (fr ? PAST_EDITIONS_FR : PAST_EDITIONS).filter((e) => e.year !== "2027");
  const resolutions = fr ? RESOLUTIONS_2024_FR : RESOLUTIONS_2024;

  return (
    <>
      <PageHero
        image={heroImg}
        imgClassName="object-[center_65%] sm:object-[center_35%]"
        title={fr ? "Éditions passées" : "Past editions"}
      />
      <Section title={fr ? "2021 et 2024" : "2021 and 2024"}>
        <div className="grid gap-6 md:grid-cols-2">
          {editions.map((e, i) => (
            <div
              key={e.year}
              style={trackAccent(i + 1)}
              className="card-accent relative overflow-hidden rounded-sm border border-border p-8 card-hover"
            >
              <div className="card-rule absolute inset-x-0 top-0 h-1 bg-primary" />
              {editionImages[e.year] && (
                <img
                  src={editionImages[e.year]?.url}
                  alt={fr ? editionImages[e.year]?.altFr : editionImages[e.year]?.alt}
                  loading="lazy"
                  className="mb-6 aspect-[16/9] w-full object-contain"
                />
              )}
              <div className="card-label text-5xl font-bold text-primary">{e.year}</div>
              <p className="mt-3 font-semibold">{e.title}</p>
              <p className="text-sm text-muted-foreground">{e.dates}</p>
              <p className="mt-4 font-medium italic">“{e.theme}”</p>
              <p className="mt-3 text-sm text-foreground/80">{e.detail}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section
        title={fr ? "Communiqué d'Accra 2024" : "2024 Accra Communiqué"}
        className="border-t border-border/60"
      >
        <h3 className="mb-3 text-xl font-semibold">
          {fr ? "Principales résolutions — sélection" : "Selected key resolutions"}
        </h3>
        <p className="mb-6 max-w-3xl text-muted-foreground">
          {fr
            ? "Les points ci-dessous résument une sélection des résolutions adoptées à Accra. Téléchargez le communiqué complet pour consulter le préambule, toutes les résolutions et la conclusion."
            : "The points below summarise selected resolutions adopted in Accra. Download the full communiqué for the preamble, all resolutions and the conclusion."}
        </p>
        <ul className="grid gap-3 md:grid-cols-2">
          {resolutions.map((r) => (
            <li
              key={r}
              className="resolution-card flex items-start gap-4 rounded-sm border border-border bg-card p-5 text-foreground/85 card-hover"
            >
              <span className="pt-1">{r}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
          <a
            href={fr ? communiqueFr : communiqueEn}
            download={fr ? "Communique-ACTCD-2024-FR.docx" : "ACTCD-2024-Communique-EN.docx"}
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 font-semibold text-primary-foreground hover:opacity-90"
          >
            <Download className="size-4" />
            {fr ? "Télécharger le communiqué complet" : "Download full communiqué"}
            <span className="text-xs opacity-80">(Word)</span>
          </a>
          <Link
            to="/knowledge-hub"
            className="inline-flex items-center gap-2 font-semibold text-primary"
          >
            {fr ? "Rapports et communiqués" : "Reports and communiqués"}{" "}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Section>
    </>
  );
}
