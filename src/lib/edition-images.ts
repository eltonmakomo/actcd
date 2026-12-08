import virtualPhoto from "@/assets/virtual-conference-2021.jpg.asset.json";
import accraPhoto from "@/assets/accra-conference-2024.jpg.asset.json";

// Absolute asset URLs also work when the site is run on another host.
const assetHost = "https://africa-tobacco-science-gathering.lovable.app";

export const editionImages: Record<string, { url: string; alt: string; altFr: string }> = {
  "2021": {
    url: `${assetHost}${virtualPhoto.url}`,
    alt: "Speakers joining the first ACTCD virtually in 2021, from the official conference report",
    altFr: "Intervenants participant en ligne à la première ACTCD en 2021, tiré du rapport officiel",
  },
  "2024": {
    url: `${assetHost}${accraPhoto.url}`,
    alt: "2024 Accra conference panel with ACTCD and ACBF logos on the stage backdrop",
    altFr: "Table ronde de la conférence d’Accra 2024 avec les logos ACTCD et ACBF sur le décor de scène",
  },
};