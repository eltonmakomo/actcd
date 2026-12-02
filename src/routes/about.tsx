import heroImgAsset from "@/assets/breakout-session-10.jpg.asset.json";
const heroImg = heroImgAsset.url;
import themeImgAsset from "@/assets/panel-session.jpg.asset.json";
const themeImg = themeImgAsset.url;
import objectivesImgAsset from "@/assets/africa-tobacco-day-2e-44-of-50.jpg.asset.json";
const objectivesImg = objectivesImgAsset.url;
import { ArrowRight, CalendarDays, Globe, Languages, MapPin, ShieldCheck } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Bits";
import {
  ARTICLE_53,
  ARTICLE_53_FR,
  CROSS_CUTTING,
  CROSS_CUTTING_FR,
  EVENT,
  EVENT_FR,
  OBJECTIVES,
  OBJECTIVES_FR,
  TRACKS,
  TRACKS_FR,
} from "@/lib/conference";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "About ACTCD 2027 · Theme, Objectives and Structure" },
      {
        name: "description",
        content:
          "Why Africa needs decisive tobacco control: the theme, goal, objectives, structure of the Africa Conference on Tobacco Control and Development.",
      },
      { property: "og:title", content: "About ACTCD 2027" },
      {
        property: "og:description",
        content: "Theme, rationale, objectives, and structure of ACTCD.",
      },
    ],
  }),
  component: About,
});

function About() {
  const { fr } = useLang();
  const tracks = fr ? TRACKS_FR : TRACKS;
  const crossCutting = fr ? CROSS_CUTTING_FR : CROSS_CUTTING;
  const objectives = fr ? OBJECTIVES_FR : OBJECTIVES;

  const ev = fr ? EVENT_FR : EVENT;
  const details = [
    { icon: CalendarDays, label: fr ? "Dates" : "Dates", value: ev.dates },
    { icon: MapPin, label: fr ? "Lieu" : "Location", value: ev.location },
    {
      icon: Globe,
      label: fr ? "Format" : "Format",
      value: fr ? "Hybride" : "Hybrid",
      note: fr ? "Participation en présentiel et virtuelle" : "In-person and virtual participation",
    },
    {
      icon: Languages,
      label: fr ? "Langues" : "Languages",
      value: fr ? "Anglais et français" : "English & French",
    },
  ];

  return (
    <>
      <PageHero
        title={fr ? "À propos de la Conférence" : "About the conference"}
        image={heroImg}
        imgClassName="object-[center_15%]"
      />

      <Section id="about">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="border-l-4 border-accent pl-4 text-2xl font-bold text-forest md:text-3xl">
              {fr ? "Détails de l'événement" : "Event details"}
            </h2>
            <ul className="mt-8 divide-y divide-border">
              {details.map(({ icon: Icon, label, value, note }) => (
                <li key={label} className="flex gap-4 py-5">
                  <Icon className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs font-semibold uppercase  text-muted-foreground">
                      {label}
                    </p>
                    <p className="mt-1 font-semibold text-forest">{value}</p>
                    {note && <p className="mt-1 text-sm text-muted-foreground">{note}</p>}
                  </div>
                </li>
              ))}
            </ul>
            <figure className="relative mt-6 overflow-hidden rounded-sm">
              <img
                src={themeImg}
                alt={
                  fr
                    ? "Panélistes lors d'une session de la 2e ACTCD, Accra 2024"
                    : "Panellists at a session of the 2nd ACTCD, Accra 2024"
                }
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 photo-overlay p-5 text-forest-foreground">
                <span className="text-xs font-semibold uppercase  text-accent">ACTCD 2027</span>
                <p className="font-semibold">{ev.location}</p>
              </figcaption>
            </figure>
          </div>
          <div>
            <h2 className="border-l-4 border-accent pl-4 text-2xl font-bold text-forest md:text-3xl">
              {fr ? "À propos de l'ACTCD" : "About ACTCD"}
            </h2>
            <div className="mt-8 space-y-5 leading-relaxed text-foreground/80">
              {fr ? (
                <>
                  <p>
                    Deux décennies après l'entrée en vigueur de la Convention-cadre de l'OMS pour la
                    lutte antitabac, l'Afrique a réalisé de réels progrès : 44 des 47 pays de la
                    Région africaine de l'OMS ont ratifié la Convention. L'environnement continue
                    d'évoluer avec les nouveaux produits de la nicotine, l'ingérence de l'industrie,
                    le commerce illicite et des financements limités.
                  </p>
                  <p>
                    L'Afrique compte la population la plus jeune du monde, avec plus de 60 % de ses
                    habitants âgés de moins de 25 ans. L'urbanisation rapide, la mise en œuvre
                    inégale des politiques et le marketing agressif de l'industrie créent les
                    conditions d'une hausse du tabagisme en l'absence d'action décisive. The African
                    Capacity Building Foundation convoque la Conférence en tant qu'agence
                    spécialisée de l'Union africaine pour le développement des capacités, dans la
                    continuité de la première édition de 2021 et de la deuxième à Accra, au Ghana,
                    en 2024.
                  </p>
                  <p>
                    Le thème traduit la nécessité de consolider les acquis africains de la lutte
                    antitabac tout en inscrivant celle-ci dans la volonté du continent d'affirmer sa
                    souveraineté sanitaire. La souveraineté sanitaire signifie renforcer la capacité
                    de l'Afrique à déterminer, financer et mettre en œuvre ses priorités de santé
                    publique dans l'intérêt public, grâce à des institutions capables, à une
                    élaboration des politiques protégée des intérêts commerciaux, à des données
                    produites en Afrique et à un financement intérieur durable.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Two decades after the WHO Framework Convention on Tobacco Control entered into
                    force, Africa has made real progress, with 44 of the 47 countries in the WHO
                    African Region having ratified the Convention. The environment continues to
                    shift through emerging nicotine products, industry interference, illicit trade
                    and constrained financing.
                  </p>
                  <p>
                    Africa holds the world's youngest population, with more than 60% of its people
                    under the age of 25. Rapid urbanization, uneven policy implementation and
                    aggressive industry marketing create conditions for a rise in tobacco use
                    without decisive action. The African Capacity Building Foundation convenes the
                    Conference as the African Union's specialized agency for capacity development,
                    building on the first edition in 2021 and the second in Accra, Ghana, in 2024.
                  </p>
                  <p>
                    The theme reflects the need to secure Africa's tobacco control gains while
                    positioning tobacco control within the continent's drive for health sovereignty.
                    Health sovereignty means strengthening Africa's capacity to determine, finance
                    and implement its public health priorities in the public interest, through
                    capable institutions, policymaking protected from commercial interests,
                    African-generated evidence and sustainable domestic financing.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tracks.map((t) => (
            <li
              key={t.n}
              className="rounded-sm border border-border bg-card p-6 transition  hover:shadow-none"
            >
              <span className="text-xs font-semibold uppercase  text-primary">
                {fr ? `Piste ${t.n}` : `Track ${t.n}`}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-forest">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.scope}</p>
            </li>
          ))}
          <li className="rounded-sm border border-border bg-card p-6">
            <span className="text-xs font-semibold uppercase  text-primary">
              {fr ? "Thèmes transversaux" : "Cross-cutting themes"}
            </span>
            <div className="mt-3 flex flex-wrap gap-2">
              {crossCutting.map((c) => (
                <span key={c} className="rounded-sm bg-secondary px-3 py-1 text-sm font-medium">
                  {c}
                </span>
              ))}
            </div>
          </li>
        </ul>
      </Section>

      <Section
        id="objectives"
        className="border-t border-border/60"
        eyebrow={fr ? "Objectif général et objectifs" : "Goal and objectives"}
        title={
          fr
            ? "Renforcer le leadership, les données et les capacités durables de l'Afrique"
            : "Strengthen African leadership, evidence and sustainable capacity"
        }
      >
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <p className="text-foreground/75">
            {fr
              ? "L'objectif général est de renforcer le leadership, les données et les capacités durables de l'Afrique en matière de lutte antitabac, comme contribution à la protection de l'avenir de l'Afrique et à l'avancement de la souveraineté sanitaire."
              : "The overall goal is to strengthen African leadership, evidence and sustainable capacity for tobacco control as a contribution to protecting Africa's future and advancing health sovereignty."}
          </p>
          <figure className="group relative overflow-hidden rounded-sm shadow-none transition  hover:shadow-none">
            <img
              src={objectivesImg}
              alt={
                fr
                  ? "Une déléguée présentant au pupitre lors de la 2e ACTCD, Accra 2024"
                  : "A delegate presenting at the podium during the 2nd ACTCD, Accra 2024"
              }
              loading="lazy"
              className="aspect-[16/10] w-full object-cover transition duration-700 "
            />
            <div className="absolute inset-x-0 bottom-0 h-1 bg-primary" />
          </figure>
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-2">
          {objectives.map((o, i) => (
            <li
              key={i}
              className="flex gap-5 rounded-sm border border-border bg-card p-7 shadow-none transition  hover:shadow-none"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-primary font-bold text-primary-foreground">
                {i + 1}
              </span>
              <p className="text-foreground/85">{o}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section
        id="organizers"
        center
        eyebrow={fr ? "Organisateurs et partenaires" : "Organizers and partners"}
        title={fr ? "Qui convoque l'ACTCD" : "Who convenes ACTCD"}
        className="border-t border-border/60 bg-muted/50"
      >
        <div className="mx-auto max-w-3xl overflow-hidden rounded-sm border border-border bg-card shadow-none">
          <div className="h-1.5 bg-primary" />
          <div className="px-8 py-12 text-center md:px-14 md:py-16">
            <span className="mx-auto flex size-14 items-center justify-center rounded-sm bg-accent/15 text-primary">
              <ShieldCheck className="size-7" />
            </span>
            <p className="mt-7 text-xl leading-relaxed font-medium text-foreground/85 md:text-2xl">
              {fr ? ARTICLE_53_FR : ARTICLE_53}
            </p>
            <div className="mt-9 border-t border-border pt-7">
              <Link
                to="/legal"
                hash="article-5-3"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3"
              >
                {fr ? "Lire la déclaration Article 5.3" : "Read the Article 5.3 statement"}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
