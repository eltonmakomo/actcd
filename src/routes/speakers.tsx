import { createFileRoute } from "@tanstack/react-router";
import heroImgAsset from "@/assets/speakers-drive-group.jpg.asset.json";
const heroImg = `https://africa-tobacco-science-gathering.lovable.app${heroImgAsset.url}`;
import { PageHero, Section } from "@/components/site/Bits";
import { SpeakerGrid } from "@/components/site/SpeakerGrid";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/speakers")({
  head: () => ({
    meta: [
      { title: "Speakers · ACTCD 2027" },
      {
        name: "description",
        content:
          "Speakers at the 3rd Africa Conference on Tobacco Control and Development, 21–23 April 2027, Nairobi.",
      },
      { property: "og:title", content: "Speakers · ACTCD 2027" },
      { property: "og:description", content: "Meet the speakers of ACTCD 2027 in Nairobi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
  }),
  component: Speakers,
});

function Speakers() {
  const { fr } = useLang();
  return (
    <>
      <PageHero
        title={fr ? "Intervenants" : "Speakers"}
        image={heroImg}
        imgClassName="object-[center_15%]"
        className="speakers-hero"
      />
      <Section>
        <SpeakerGrid />
      </Section>
    </>
  );
}
