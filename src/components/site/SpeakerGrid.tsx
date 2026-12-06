import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import sp1AssetUrl from "@/assets/speaker-1.jpg?url";
const sp1Asset = { url: sp1AssetUrl };
const sp1 = sp1Asset.url;
import sp2AssetUrl from "@/assets/speaker-2.jpg?url";
const sp2Asset = { url: sp2AssetUrl };
const sp2 = sp2Asset.url;
import sp3AssetUrl from "@/assets/speaker-3.jpg?url";
const sp3Asset = { url: sp3AssetUrl };
const sp3 = sp3Asset.url;
import sp4AssetUrl from "@/assets/speaker-4.jpg?url";
const sp4Asset = { url: sp4AssetUrl };
const sp4 = sp4Asset.url;
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useLang } from "@/lib/i18n";

const SPEAKERS_EN = [
  {
    img: sp1,
    name: "Dr. Amina Wanjiru",
    role: "Public health leader",
    org: "Nairobi, Kenya",
    bio: "A public health physician with two decades of experience leading national tobacco control and NCD prevention programmes, with a focus on protecting young people from emerging nicotine products.",
  },
  {
    img: sp2,
    name: "Prof. Kwame Mensah",
    role: "Health economist",
    org: "Accra, Ghana",
    bio: "An economist whose research on tobacco taxation and domestic resource mobilisation has informed excise reforms in several African countries.",
  },
  {
    img: sp3,
    name: "Dr. Awa Diallo",
    role: "Tobacco control researcher",
    org: "Dakar, Senegal",
    bio: "A researcher working on surveillance of tobacco use and industry interference, and a champion of African-generated evidence for policy.",
  },
  {
    img: sp4,
    name: "Hon. Joseph Otieno",
    role: "Policy and governance",
    org: "Nairobi, Kenya",
    bio: "A legislator and governance advocate who has championed WHO FCTC Article 5.3 safeguards and multisectoral coordination.",
  },
];

const SPEAKERS_FR = [
  {
    img: sp1,
    name: "Dr. Amina Wanjiru",
    role: "Responsable de santé publique",
    org: "Nairobi, Kenya",
    bio: "Médecin de santé publique forte de deux décennies d'expérience à la tête de programmes nationaux de lutte antitabac et de prévention des MNT, avec un accent sur la protection des jeunes face aux nouveaux produits de la nicotine.",
  },
  {
    img: sp2,
    name: "Prof. Kwame Mensah",
    role: "Économiste de la santé",
    org: "Accra, Ghana",
    bio: "Économiste dont les recherches sur la fiscalité du tabac et la mobilisation des ressources intérieures ont éclairé des réformes des accises dans plusieurs pays africains.",
  },
  {
    img: sp3,
    name: "Dr. Awa Diallo",
    role: "Chercheuse en lutte antitabac",
    org: "Dakar, Sénégal",
    bio: "Chercheuse travaillant sur la surveillance du tabagisme et de l'ingérence de l'industrie, et défenseure des données produites en Afrique pour éclairer les politiques.",
  },
  {
    img: sp4,
    name: "Hon. Joseph Otieno",
    role: "Politique et gouvernance",
    org: "Nairobi, Kenya",
    bio: "Législateur et défenseur de la bonne gouvernance qui a porté les garde-fous de l'article 5.3 de la CCLAT de l'OMS et la coordination multisectorielle.",
  },
];

export function SpeakerGrid() {
  const { fr } = useLang();
  const speakers = fr ? SPEAKERS_FR : SPEAKERS_EN;
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {speakers.map((s) => (
        <Dialog key={s.name}>
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              type="button"
              className="speaker-profile group h-auto w-full flex-col items-stretch gap-0 whitespace-normal overflow-hidden p-0 rounded-sm bg-card text-left shadow-none transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <img
                src={s.img}
                alt={s.name}
                loading="lazy"
                width={768}
                height={1024}
                className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="speaker-panel p-5">
                <p className="font-semibold text-forest-foreground">{s.name}</p>
                <p className="text-sm text-forest-foreground/75">{s.role}</p>
                <p className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-lime-soft">
                  {fr ? "Voir le profil" : "View profile"}{" "}
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </p>
              </div>
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl overflow-hidden p-0 sm:rounded-sm">
            <div className="grid sm:grid-cols-[220px_1fr]">
              <img
                src={s.img}
                alt={s.name}
                className="h-64 w-full object-cover object-top sm:h-full"
              />
              <div className="p-7">
                <p className="eyebrow text-primary">{s.role}</p>
                <DialogTitle className="mt-2 text-2xl font-bold">{s.name}</DialogTitle>
                <p className="text-sm text-muted-foreground">{s.org}</p>
                <div className="mt-4 h-1 w-12 rounded-sm bg-lime-deep" />
                <DialogDescription className="mt-4 text-base leading-relaxed text-foreground/80">
                  {s.bio}
                </DialogDescription>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
