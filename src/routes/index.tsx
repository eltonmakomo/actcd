import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Download, MapPin } from "lucide-react";
import { Countdown } from "@/components/site/Countdown";
import heroAssetUrl from "@/assets/home-savanna.jpg?url";
const heroAsset = { url: heroAssetUrl };
const hero = heroAsset.url;
import delegatesAssetUrl from "@/assets/delegates-banner.jpg?url";
const delegatesAsset = { url: delegatesAssetUrl };
import plenaryAssetUrl from "@/assets/plenary.jpg?url";
const plenaryAsset = { url: plenaryAssetUrl };
const plenary = plenaryAsset.url;
import edition2021Asset from "@/assets/edition-2021-virtual.jpg.asset.json";
import edition2024Asset from "@/assets/edition-2024-group.jpg.asset.json";

// Absolute asset URL also works when the site is run on another host.
const assetHost = "https://africa-tobacco-science-gathering.lovable.app";

const editionImages: Record<string, { url: string; alt: string; altFr: string; pos?: string }> = {
  "2021": {
    url: `${assetHost}${edition2021Asset.url}`,
    alt: "A delegate joining the virtual first ACTCD edition from home, taking notes while participants appear on his laptop screen",
    altFr: "Un délégué participant à la première édition virtuelle de l’ACTCD depuis chez lui, prenant des notes pendant que les participants apparaissent sur l’écran de son ordinateur",
    // The photo is framed tightly above his head, so keep the crop on its top edge.
    pos: "center 0%",
  },
  "2024": {
    url: `${assetHost}${edition2024Asset.url}`,
    alt: "Six delegates holding the ACTCD 2024 photo frame at the second conference in Accra",
    altFr: "Six délégués tenant le cadre photo ACTCD 2024 à la deuxième conférence d’Accra",
  },
};
import conceptNoteUrl from "@/assets/docs/3rd_ACTD_Concept_Note_-_Abridged.docx?url";
const conceptNote = { url: conceptNoteUrl };
import gokLogoAssetUrl from "@/assets/partners/government-of-kenya.png?url";
const gokLogoAsset = { url: gokLogoAssetUrl };
const gokLogo = gokLogoAsset.url;
import acbfLogoAssetUrl from "@/assets/partners/acbf.png?url";
const acbfLogoAsset = { url: acbfLogoAssetUrl };
const acbfLogo = acbfLogoAsset.url;
import { SpeakerGrid } from "@/components/site/SpeakerGrid";
import { Section } from "@/components/site/Bits";
import { CountUp } from "@/components/site/CountUp";
import { PartnerLogos } from "@/components/site/PartnerLogos";
import {
  EVENT,
  EVENT_FR,
  HOME_IMPACT,
  HOME_IMPACT_FR,
  PAST_EDITIONS,
  PAST_EDITIONS_FR,
  TRACKS,
  TRACKS_FR,
} from "@/lib/conference";
import { useLang } from "@/lib/i18n";
import { trackAccent } from "@/lib/accents";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ACTCD 2027 · Africa Conference on Tobacco Control and Development" },
      {
        name: "description",
        content:
          "Protecting Africa's Future: Advancing Tobacco Control and Health Sovereignty. 21–23 April 2027, Nairobi, Kenya — hybrid, English and French.",
      },
      { property: "og:title", content: "ACTCD 2027 · Nairobi, 21–23 April 2027" },
      {
        property: "og:description",
        content:
          "The 3rd Africa Conference on Tobacco Control and Development. Register or download the concept note.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const { fr } = useLang();
  const ev = fr ? EVENT_FR : EVENT;
  const tracks = fr ? TRACKS_FR : TRACKS;
  const impact = fr ? HOME_IMPACT_FR : HOME_IMPACT;
  const editions = fr ? PAST_EDITIONS_FR : PAST_EDITIONS;

  const agenda = fr
    ? [
        {
          day: "Jour 1",
          date: "Mercredi 21 avril 2027",
          items: [
            { time: "Matin", label: "Inscription et ouverture officielle" },
            { time: "Midi", label: "Plénière d'ouverture : définition des priorités stratégiques" },
            { time: "Après-midi", label: "Discours liminaires" },
          ],
        },
        {
          day: "Jour 2",
          date: "Jeudi 22 avril 2027",
          items: [
            { time: "Matin", label: "Plénière quotidienne : panel de jusqu'à quatre intervenants" },
            { time: "Midi", label: "Sessions parallèles selon les cinq pistes" },
            { time: "Après-midi", label: "Sessions d'affiches électroniques" },
          ],
        },
        {
          day: "Jour 3",
          date: "Vendredi 23 avril 2027",
          items: [
            { time: "Matin", label: "Sessions parallèles selon les cinq pistes" },
            {
              time: "Midi",
              label: "Plénière de clôture : adoption de l'Appel à l'action continental",
            },
            { time: "Clôture", label: "Cérémonie de clôture" },
          ],
        },
      ]
    : [
        {
          day: "Day 1",
          date: "Wednesday 21 April 2027",
          items: [
            { time: "Morning", label: "Registration and official opening" },
            { time: "Midday", label: "Opening Plenary: framing the strategic priorities" },
            { time: "Afternoon", label: "Keynote addresses" },
          ],
        },
        {
          day: "Day 2",
          date: "Thursday 22 April 2027",
          items: [
            { time: "Morning", label: "Daily plenary: panel of up to four speakers" },
            { time: "Midday", label: "Parallel sessions under the five tracks" },
            { time: "Afternoon", label: "e-Poster sessions" },
          ],
        },
        {
          day: "Day 3",
          date: "Friday 23 April 2027",
          items: [
            { time: "Morning", label: "Parallel sessions under the five tracks" },
            {
              time: "Midday",
              label: "Closing Plenary: adoption of the Continental Call to Action",
            },
            { time: "Close", label: "Closing ceremony" },
          ],
        },
      ];

  return (
    <>
      <section className="conference-hero">
        <picture>
        <img
          src={hero}
          alt={
            fr
              ? "Savane africaine verdoyante sous un ciel nuageux, avec des acacias et des collines"
              : "Lush African savanna with acacia trees and hills under a dramatic cloudy sky"
          }
          className="conference-hero-image"
          fetchPriority="high"
          width={2560}
          height={1622}
        />
        </picture>
        <div className="photo-overlay absolute inset-0" />
        <div className="conference-hero-inner mx-auto max-w-7xl px-5 md:px-10">
          <div className="hero-edition">{fr ? "3e édition · 2027" : "3rd edition · 2027"}</div>
          <h1 className="hero-title">
            {fr
              ? "Conférence africaine sur la lutte antitabac et le développement"
              : "Africa Conference on Tobacco Control and Development"}
          </h1>
          <p className="hero-theme mt-5">{ev.theme}</p>
          <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3 text-base">
            <span className="flex items-center gap-2">
              <CalendarDays className="size-4" />
              {ev.dates}
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="size-4" />
              {ev.location} · {fr ? "Hybride" : "Hybrid"}
            </span>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="lime" size="lg">
              <a
                href={`mailto:comms@theacbf.org?subject=${encodeURIComponent(fr ? "Inscription — ACTCD 2027" : "Registration — ACTCD 2027")}`}
              >
                {fr ? "S'inscrire" : "Register"}
                <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="photo" size="lg">
              <a href={conceptNote.url} download>
                <Download />
                {fr ? "Télécharger la note conceptuelle" : "Download Concept Note"}
              </a>
            </Button>
          </div>
          <div className="mt-9 w-full max-w-2xl">
            <Countdown compact />
          </div>
        </div>
      </section>

      {/* Host logos */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 px-5 py-10 md:flex-row md:gap-16 md:px-10">
          <p className="eyebrow text-muted-foreground md:mr-4">
            {fr ? "Organisée par" : "Hosted by"}
          </p>
          <img
            src={gokLogo}
            alt={fr ? "Gouvernement du Kenya" : "Government of Kenya"}
            className="h-14 w-auto max-w-full object-contain"
          />
          <img
            src={acbfLogo}
            alt="The African Capacity Building Foundation (ACBF)"
            className="h-14 w-auto max-w-full object-contain"
          />
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-24 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-10 lg:gap-20">
          <div>
            <p className="eyebrow text-primary">
              {fr ? "À propos de la Conférence" : "About the Conference"}
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">
              {fr ? (
                <>
                  Une plateforme continentale pour{" "}
                  <span className="text-primary">l'action collective</span>
                </>
              ) : (
                <>
                  A continental platform for <span className="text-primary">collective action</span>
                </>
              )}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-foreground/80 md:text-lg">
              {fr
                ? "La 3e Conférence africaine sur la lutte antitabac et le développement réunit décideurs, chercheurs, responsables de santé publique, société civile, jeunes et partenaires de développement pour accélérer la lutte antitabac à travers le continent."
                : "The 3rd Africa Conference on Tobacco Control and Development brings together policymakers, researchers, public health leaders, civil society, youth and development partners to accelerate tobacco control across the continent."}
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-primary transition-all hover:gap-3"
            >
              {fr ? "Lire la suite" : "Read more"} <ArrowRight className="size-4" />
            </Link>
          </div>
          <figure className="group overflow-hidden rounded-sm card-hover">
            <img
              src={plenary}
              alt={fr ? "La salle plénière de la 2e ACTCD" : "The plenary room at the 2nd ACTCD"}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover card-zoom"
            />
          </figure>
        </div>
      </section>

      <Section
        eyebrow={fr ? "Pistes de la Conférence" : "Conference tracks"}
        title={fr ? "Thèmes et priorités" : "Themes and focus areas"}
        className="border-t border-border"
      >
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-6 lg:grid-cols-6">
          {tracks.map((t, i) => {
            const wide = i === tracks.length - 1;
            const span =
              i === 2
                ? "md:col-span-6 lg:col-span-2"
                : i <= 1
                  ? "md:col-span-3 lg:col-span-2"
                  : "md:col-span-3 lg:col-span-3";
            return (
              <article
                key={t.n}
                style={trackAccent(i)}
                className={cn(
                  "track-card rounded-sm border border-border bg-card p-6",
                  span,
                  wide && "lg:grid lg:content-center",
                )}
              >
                <div
                  className={
                    wide ? "lg:grid lg:grid-cols-2 lg:items-center lg:gap-8" : undefined
                  }
                >
                  <div>
                    <p className="eyebrow card-label text-primary">
                      {fr ? "Piste" : "Track"} 0{t.n}
                    </p>
                    <h3 className="mt-3 text-xl font-semibold">{t.title}</h3>
                  </div>
                  <p
                    className={cn(
                      "mt-3 text-base leading-relaxed text-muted-foreground",
                      wide && "lg:mt-0",
                    )}
                  >
                    {t.scope}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
       </Section>

      <section aria-labelledby="numbers-heading" className="border-y border-border bg-secondary/45 py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="numbers-heading" className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              {fr ? "L’ACTCD en chiffres" : "ACTCD in numbers"}
            </h2>
            <p className="eyebrow text-primary">2021 — 2024 — 2027</p>
          </div>
          <div className="mt-9 grid grid-cols-2 border-y border-border md:grid-cols-4">
            {impact.map((n) => (
              <div key={n.label} className="impact-stat">
                <p className="whitespace-nowrap text-[54px] font-medium leading-none tracking-tight text-primary sm:text-[64px] md:text-[68px] lg:text-[88px]">
                  <CountUp value={n.figure} />
                </p>
                <p className="mt-5 text-sm font-semibold leading-snug text-foreground md:text-base">
                  {n.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Speakers */}
      <Section title={fr ? "Intervenants vedettes" : "Featured Speakers"}>
        <SpeakerGrid />
        <div className="mt-6 flex justify-end">
          <Link
            to="/speakers"
            className="inline-flex items-center gap-2 font-semibold text-primary"
          >
            {fr ? "Voir tout" : "View all"} <ArrowRight className="size-4" />
          </Link>
        </div>
      </Section>

      {/* Agenda */}
      <Section title={fr ? "Ordre du jour" : "Agenda"} className="border-t border-border/60">
        <div className="grid gap-5 lg:grid-cols-3">
          {agenda.map((d) => (
            <div
              key={d.day}
              className="relative overflow-hidden rounded-sm border border-border bg-card p-6 card-hover lg:p-7"
            >
              <div className="card-rule absolute inset-x-0 top-0 h-1 bg-lime-deep" />
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <h3 className="text-2xl font-bold text-primary">{d.day}</h3>
                <p className="text-xs text-muted-foreground lg:text-sm">{d.date}</p>
              </div>
              <ul className="mt-5 divide-y divide-border">
                {d.items.map((it) => (
                  <li key={it.time} className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-4">
                    <span className="w-24 shrink-0 text-sm font-semibold text-primary">
                      {it.time}
                    </span>
                    <span className="text-sm leading-relaxed text-foreground/85">{it.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-6 flex justify-end">
          <Link to="/program" className="inline-flex items-center gap-2 font-semibold text-primary">
            {fr ? "Programme complet" : "Full program"} <ArrowRight className="size-4" />
          </Link>
        </div>
      </Section>

      {/* Past editions */}
      <section aria-labelledby="past-editions-heading" className="border-y border-border bg-lime-soft py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-8">
            <h2 id="past-editions-heading" className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              {fr ? "Éditions passées" : "Past editions"}
            </h2>
            <Link
              to="/past-editions"
              className="inline-flex w-fit items-center gap-3 border-b border-primary/60 pb-1 text-sm font-semibold text-primary"
            >
              {fr ? "Voir les éditions passées" : "View past editions"}
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div>
            {editions.filter((e) => e.year !== "2027").map((e, index) => {
              const image = editionImages[e.year];
              if (!image) return null;
              return (
                <article key={e.year} className="grid items-center gap-7 border-b border-border py-10 last:border-b-0 md:grid-cols-2 md:gap-14 md:py-12">
                  <figure className={`group overflow-hidden ${index % 2 ? "md:order-2" : ""}`}>
                    <img
                      src={image.url}
                      alt={fr ? image.altFr : image.alt}
                      loading="lazy"
                      style={image.pos ? { objectPosition: image.pos } : undefined}
                      className="aspect-[16/9] w-full object-cover card-zoom"
                    />
                  </figure>
                  <div className={index % 2 ? "md:order-1" : ""}>
                    <p className="text-6xl font-medium leading-none tracking-tight text-primary md:text-[88px]">{e.year}</p>
                    <h3 className="mt-5 text-xl font-bold">{e.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{e.dates}</p>
                    <blockquote className="mt-6 border-l border-bronze pl-5 text-base leading-relaxed text-foreground/85">
                      “{e.theme}”
                    </blockquote>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partners */}
      <Section title={fr ? "Nos partenaires" : "Our Partners"}>
        <PartnerLogos />
      </Section>
      <section
        aria-labelledby="join-heading"
        className="relative isolate overflow-hidden bg-forest py-20 text-forest-foreground md:py-28"
      >
        <img
          src={delegatesAsset.url}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="join-scrim absolute inset-0 -z-10" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-10">
          <div>
            <p className="eyebrow text-lime-soft">
              {fr ? "Conférence à venir · Hybride" : "Upcoming conference · Hybrid"}
            </p>
            <h2 id="join-heading" className="mt-3 text-3xl font-semibold md:text-4xl">
              {fr ? "Rejoignez-nous à l'ACTCD" : "Join us for the ACTCD"}
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-forest-foreground/85">
              {fr
                ? "En présentiel à Nairobi, avec possibilité de participation virtuelle, en anglais et en français."
                : "In person in Nairobi, with an option for virtual attendance, in English and French."}
            </p>
            <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-4 text-sm">
              <div>
                <dt className="text-forest-foreground/70">{fr ? "Dates" : "Dates"}</dt>
                <dd className="mt-1 font-semibold">{ev.dates}</dd>
                <dd className="mt-5">
                  <Button asChild variant="lime" size="lg">
                    <a
                      href={`mailto:comms@theacbf.org?subject=${encodeURIComponent(fr ? "Inscription — ACTCD 2027" : "Registration — ACTCD 2027")}`}
                    >
                      {fr ? "S'inscrire ici" : "Register Here"}
                      <ArrowRight />
                    </a>
                  </Button>
                </dd>
              </div>
              <div>
                <dt className="text-forest-foreground/70">{fr ? "Lieu" : "Location"}</dt>
                <dd className="mt-1 font-semibold">{ev.location}</dd>
              </div>
              <div>
                <dt className="text-forest-foreground/70">Format</dt>
                <dd className="mt-1 font-semibold">
                  {fr ? "Présentiel + virtuel" : "In person + Virtual"}
                </dd>
              </div>
              <div>
                <dt className="text-forest-foreground/70">{fr ? "Langues" : "Languages"}</dt>
                <dd className="mt-1 font-semibold">English · Français</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
