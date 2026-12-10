import conceptUrl from "@/assets/docs/3rd_ACTD_Concept_Note_-_Abridged.docx?url";
const concept = { url: conceptUrl };
import agendaEnUrl from "@/assets/docs/ACTD_Agenda_English_Final_9_Nov_2024.docx?url";
const agendaEn = { url: agendaEnUrl };
import agendaFrUrl from "@/assets/docs/ACTD_Agenda_13-14_Nov_2024-27_FRENCH.docx?url";
const agendaFr = { url: agendaFrUrl };
// Too large to bundle (32 MB): served from the published site so the link works on any host.
import brandPointer from "@/assets/docs/ACTD_Branded_Materials_v19_2nd_ACTD.pdf.asset.json";
const brandUrl = `https://africa-tobacco-science-gathering.lovable.app${brandPointer.url}`;
const brand = { url: brandUrl };
import rep24Url from "@/assets/docs/ACTDC_Report_2024.pdf?url";
const rep24 = { url: rep24Url };
import rep24frUrl from "@/assets/docs/ACTDC_Report_French.pdf?url";
const rep24fr = { url: rep24frUrl };
import comEnUrl from "@/assets/docs/Communique_Final_1330hrs_ACTD.docx?url";
const comEn = { url: comEnUrl };
import comFrUrl from "@/assets/docs/Communique_Final_1330hrs_ACTD_french.docx?url";
const comFr = { url: comFrUrl };
import rep21Url from "@/assets/docs/Conference_Report_Final_Version_14_Feb_2022_1st_ACTD_ONLINE.docx?url";
const rep21 = { url: rep21Url };
import postUrl from "@/assets/docs/2nd_ACTD_Post-Assessment_Report_rev1.docx?url";
const post = { url: postUrl };
// CDN pointer served through the published host so it resolves on any host.
import hubPointer from "@/assets/hub-panel-four-wide.jpg.asset.json";
const heroImg = `https://africa-tobacco-science-gathering.lovable.app${hubPointer.url}`;
import { createFileRoute } from "@tanstack/react-router";
import { Download, FileText } from "lucide-react";
import { PageHero, Section } from "@/components/site/Bits";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/knowledge-hub")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Resource Center · ACTCD Reports, Communiqués and Resources" },
      {
        name: "description",
        content:
          "The 2027 concept note, reports from the 2021 and 2024 editions, the 2024 communiqué and agenda, and the post-assessment report — in English and French.",
      },
      { property: "og:title", content: "ACTCD Resource Center" },
      {
        property: "og:description",
        content: "Official documents and knowledge products of the Conference.",
      },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
  }),
  component: Hub,
});

type Doc = { title: string; note: string; files: { label: string; url: string }[] };

const AVAILABLE_EN: Doc[] = [
  {
    title: "Concept Note — 3rd ACTCD (abridged)",
    note: "2027 · Word",
    files: [{ label: "EN", url: concept.url }],
  },
  {
    title: "Report — 2nd ACTCD (2024, Accra)",
    note: "PDF",
    files: [
      { label: "EN", url: rep24.url },
      { label: "FR", url: rep24fr.url },
    ],
  },
  {
    title: "Communiqué — 2nd ACTCD (2024)",
    note: "Word",
    files: [
      { label: "EN", url: comEn.url },
      { label: "FR", url: comFr.url },
    ],
  },
  {
    title: "Agenda — 2nd ACTCD, 13–14 Nov 2024",
    note: "Word",
    files: [
      { label: "EN", url: agendaEn.url },
      { label: "FR", url: agendaFr.url },
    ],
  },
  {
    title: "Post-Assessment Report — 2nd ACTCD",
    note: "Word",
    files: [{ label: "EN", url: post.url }],
  },
  {
    title: "Branded materials — 2nd ACTCD",
    note: "PDF",
    files: [{ label: "View", url: brand.url }],
  },
  {
    title: "Report — 1st ACTCD (2021, virtual)",
    note: "Word",
    files: [{ label: "EN", url: rep21.url }],
  },
];

const AVAILABLE_FR: Doc[] = [
  {
    title: "Note conceptuelle — 3e ACTCD (abrégée)",
    note: "2027 · Word",
    files: [{ label: "EN", url: concept.url }],
  },
  {
    title: "Rapport — 2e ACTCD (2024, Accra)",
    note: "PDF",
    files: [
      { label: "EN", url: rep24.url },
      { label: "FR", url: rep24fr.url },
    ],
  },
  {
    title: "Communiqué — 2e ACTCD (2024)",
    note: "Word",
    files: [
      { label: "EN", url: comEn.url },
      { label: "FR", url: comFr.url },
    ],
  },
  {
    title: "Ordre du jour — 2e ACTCD, 13–14 nov. 2024",
    note: "Word",
    files: [
      { label: "EN", url: agendaEn.url },
      { label: "FR", url: agendaFr.url },
    ],
  },
  {
    title: "Rapport d'évaluation — 2e ACTCD",
    note: "Word",
    files: [{ label: "EN", url: post.url }],
  },
  {
    title: "Supports de marque — 2e ACTCD",
    note: "PDF",
    files: [{ label: "Voir", url: brand.url }],
  },
  {
    title: "Rapport — 1re ACTCD (2021, virtuelle)",
    note: "Word",
    files: [{ label: "EN", url: rep21.url }],
  },
];

function Hub() {
  const { fr } = useLang();
  const docs = fr ? AVAILABLE_FR : AVAILABLE_EN;

  return (
    <>
      <PageHero
        image={heroImg}
        imgClassName="object-[center_45%]"
        className="hub-hero"
        title={fr ? "Centre de ressources" : "Resource Center"}
      />
      <Section
        eyebrow="Documents"
        title={
          fr
            ? "Note conceptuelle, rapports et communiqués"
            : "Concept note, reports and communiqués"
        }
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {docs.map((d) => (
            <div
              key={d.title}
              className="group flex gap-4 rounded-sm border border-border bg-card p-6 card-hover"
            >
              <span className="card-icon flex size-12 shrink-0 items-center justify-center rounded-sm bg-secondary text-primary">
                <FileText />
              </span>
              <div>
                <p className="font-semibold">{d.title}</p>
                <p className="text-sm text-muted-foreground">{d.note}</p>
                <div className="mt-3 flex gap-2">
                  {d.files.map((f) => (
                    <a
                      key={f.label}
                      href={f.url}
                      download
                      className="inline-flex items-center gap-1 rounded-sm bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground hover:opacity-90"
                    >
                      <Download className="size-3" />
                      {f.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
