import { Button } from "@/components/ui/button";
import heroImgAssetUrl from "@/assets/program-conference-hall.jpg?url";
const heroImgAsset = { url: heroImgAssetUrl };
const heroImg = heroImgAsset.url;
import agendaImgAssetUrl from "@/assets/program-agenda.jpg?url";
const agendaImgAsset = { url: agendaImgAssetUrl };
const agendaImg = agendaImgAsset.url;
import sideImgAssetUrl from "@/assets/africa-tobacco-03-of-56.jpg?url";
const sideImgAsset = { url: sideImgAssetUrl };
const sideImg = sideImgAsset.url;
import exhibitAssetUrl from "@/assets/exhibit-presenter.jpg?url";
const exhibitAsset = { url: exhibitAssetUrl };
import eposterAssetUrl from "@/assets/eposter.jpg?url";
const eposterAsset = { url: eposterAssetUrl };
import { Lightbulb, Microscope, Award } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, Section } from "@/components/site/Bits";
import { CROSS_CUTTING, CROSS_CUTTING_FR, TRACKS, TRACKS_FR } from "@/lib/conference";
import { trackAccent } from "@/lib/accents";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/program")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Program · ACTCD 2027 Nairobi" },
      {
        name: "description",
        content:
          "Three days of plenaries, five tracks of parallel sessions, e-Posters, side events and exhibitions at ACTCD 2027.",
      },
      { property: "og:title", content: "ACTCD 2027 Program" },
      {
        property: "og:description",
        content: "Plenaries, five conference tracks, side events and exhibitions.",
      },
    ],
  }),
  component: Program,
});

const DAYS_EN = [
  {
    day: "Day 1",
    date: "21 April 2027",
    items: [
      "Registration",
      "Official opening",
      "Opening Plenary — framing the strategic priorities",
      "Keynote addresses",
    ],
  },
  {
    day: "Day 2",
    date: "22 April 2027",
    items: [
      "Daily plenary (panel of up to four speakers)",
      "Parallel sessions under the five tracks",
      "e-Poster sessions",
    ],
  },
  {
    day: "Day 3",
    date: "23 April 2027",
    items: [
      "Parallel sessions under the five tracks",
      "e-Poster sessions",
      "Closing Plenary",
      "Adoption of the Continental Call to Action",
      "Closing ceremony",
    ],
  },
];

const DAYS_FR = [
  {
    day: "Jour 1",
    date: "21 avril 2027",
    items: [
      "Inscription",
      "Ouverture officielle",
      "Plénière d'ouverture — définition des priorités stratégiques",
      "Discours liminaires",
    ],
  },
  {
    day: "Jour 2",
    date: "22 avril 2027",
    items: [
      "Plénière quotidienne (panel de jusqu'à quatre intervenants)",
      "Sessions parallèles selon les cinq pistes",
      "Sessions d'affiches électroniques",
    ],
  },
  {
    day: "Jour 3",
    date: "23 avril 2027",
    items: [
      "Sessions parallèles selon les cinq pistes",
      "Sessions d'affiches électroniques",
      "Plénière de clôture",
      "Adoption de l'Appel à l'action continental",
      "Cérémonie de clôture",
    ],
  },
];

function Program() {
  const [active, setActive] = useState(0);
  const { fr } = useLang();
  const days = fr ? DAYS_FR : DAYS_EN;
  const tracks = fr ? TRACKS_FR : TRACKS;
  const crossCutting = fr ? CROSS_CUTTING_FR : CROSS_CUTTING;
  const sideEvents = fr
    ? ["Espace d'exposition : innovations, résultats de recherche et bonnes pratiques"]
    : ["Exhibition area: innovations, research findings and best practices"];

  return (
    <>
      <PageHero
        image={heroImg}
        imgClassName="object-[center_20%]"
        className="program-hero"
        title={fr ? "Programme" : "Program"}
      />
      <Section id="agenda" title={fr ? "Ordre du jour" : "Agenda"}>
        <div role="tablist" className="flex flex-wrap gap-2 border-b border-border pb-4">
          {days.map((d, i) => (
            <Button
              key={d.day}
              role="tab"
              variant={active === i ? "conference" : "outline"}
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className="h-auto min-h-11 px-6 py-2.5 text-sm font-semibold whitespace-normal"
            >
              {d.day} · {d.date}
            </Button>
          ))}
        </div>
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-5">
          <ol className="border-l-2 border-primary/20 pl-8 lg:col-span-3">
            {days[active]?.items.map((it) => (
              <li
                key={it}
                className="group relative mb-4 rounded-sm border border-border bg-card p-5 shadow-none animate-rise card-hover"
              >
                <span className="card-dot absolute -left-[2.6rem] top-6 size-4 rounded-sm border-4 border-background bg-lime-deep" />
                <span className="font-medium">{it}</span>
              </li>
            ))}
          </ol>
          <figure className="group relative overflow-hidden rounded-sm card-hover lg:col-span-2">
            <img
              src={agendaImg}
              alt={
                fr
                  ? "Délégués en discussion à la 2e ACTCD, Accra 2024"
                  : "Delegates in discussion at the 2nd ACTCD, Accra 2024"
              }
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition duration-700 card-zoom"
            />
            <div className="absolute inset-x-0 bottom-0 h-1 bg-primary" />
          </figure>
        </div>
      </Section>
      <Section
        eyebrow={fr ? "Plénières et segments de haut niveau" : "Plenaries and high-level segments"}
        title={fr ? "Là où les engagements se prennent" : "Where commitments are made"}
        className="border-t border-border/60"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-sm border border-forest-foreground/25 bg-forest bg-grad-forest p-8 text-forest-foreground plenary-card">
            <h3 className="plenary-title text-2xl font-semibold text-forest-foreground">
              {fr ? "Plénière d'ouverture" : "Opening Plenary"}
            </h3>
            <span aria-hidden="true" className="plenary-rule" />
            <p className="mt-4 text-forest-foreground/85">
              {fr
                ? "Réunit des ministres, de hauts responsables de la Commission de l'Union africaine et d'Africa CDC, des représentants de l'OMS et des leaders de la société civile pour définir les priorités stratégiques."
                : "Brings together ministers, senior officials of the African Union Commission and the Africa CDC, WHO representatives and civil society leaders to frame the strategic priorities."}
            </p>
          </div>
          <div className="rounded-sm border border-primary-foreground/25 bg-primary bg-grad-forest p-8 text-primary-foreground plenary-card">
            <h3 className="plenary-title text-2xl font-semibold">
              {fr ? "Plénière de clôture" : "Closing Plenary"}
            </h3>
            <span aria-hidden="true" className="plenary-rule" />
            <p className="mt-4 text-primary-foreground/90">
              {fr
                ? "Consolide les résultats, adopte les recommandations clés et scelle les engagements à travers un Appel à l'action continental."
                : "Consolidates the outcomes, adopts key recommendations and secures commitments through a Continental Call to Action."}
            </p>
          </div>
        </div>
      </Section>
      <Section
        eyebrow={fr ? "Pistes de la Conférence" : "Conference tracks"}
        title={
          fr
            ? "Sessions simultanées, présentations orales et affiches électroniques"
            : "Simultaneous sessions, oral presentations and digital e-Posters"
        }
      >
        <div className="space-y-4">
          {tracks.map((t, i) => (
            <article
              id={`track-${t.n}`}
              key={t.n}
              style={trackAccent(i)}
              className="card-accent scroll-mt-28 grid gap-4 rounded-sm border border-border bg-card p-7 card-hover md:grid-cols-[6rem_1fr]"
            >
              <span className="card-label text-5xl font-bold text-primary">0{t.n}</span>
              <div>
                <h3 className="text-xl font-semibold">{t.title}</h3>
                <p className="mt-2 text-muted-foreground">{t.scope}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          {fr ? "Thèmes transversaux : " : "Cross-cutting themes: "}
          {crossCutting.join(", ")}.
        </p>
      </Section>
      <Section
        id="side-events"
        title={fr ? "Expositions" : "Exhibitions"}
        className="border-t border-border/60"
      >
        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-12">
          <figure className="group relative overflow-hidden rounded-sm">
            <img
              src={sideImg}
              alt={
                fr
                  ? "Trois délégués dans la salle de conférence de la 2e ACTCD"
                  : "Three delegates in the conference hall at the 2nd ACTCD"
              }
              loading="lazy"
              className="h-full min-h-80 w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 h-1 bg-primary" />
          </figure>
          <div className="flex flex-col gap-8">
            <p className="border-l-4 border-lime-deep pl-5 text-xl font-semibold leading-snug md:text-2xl">
              {sideEvents[0]}
            </p>
            <ul className="grid gap-4 sm:grid-cols-3">
              {(fr
                ? [
                    [Lightbulb, "Innovations"],
                    [Microscope, "Résultats de recherche"],
                    [Award, "Bonnes pratiques"],
                  ]
                : [
                    [Lightbulb, "Innovations"],
                    [Microscope, "Research findings"],
                    [Award, "Best practices"],
                  ]
              ).map(([Icon, label]) => {
                const I = Icon as typeof Lightbulb;
                return (
                  <li
                    key={label as string}
                    data-reveal
                    className="card-hover rounded-sm border border-border bg-card p-5"
                  >
                    <span className="card-icon flex size-10 items-center justify-center rounded-sm bg-lime-soft text-primary">
                      <I className="size-5" />
                    </span>
                    <p className="mt-4 font-semibold">{label as string}</p>
                  </li>
                );
              })}
            </ul>
            <div className="grid grid-cols-2 gap-4">
              {[
                [exhibitAsset.url, fr ? "Un intervenant lors de la 2e ACTCD" : "A presenter at the 2nd ACTCD"],
                [eposterAsset.url, fr ? "Délégués en séance plénière lors de la 2e ACTCD" : "Delegates in a plenary session at the 2nd ACTCD"],
              ].map(([src, alt]) => (
                <div key={src} className="group overflow-hidden rounded-sm">
                  <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
