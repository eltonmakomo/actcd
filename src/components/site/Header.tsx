import { Link } from "@tanstack/react-router";
import { Globe, Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";
import { useLang } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

export const NAV_EN = [
  { to: "/about", label: "About" },
  { to: "/program", label: "Program" },
  { to: "/speakers", label: "Speakers" },
  { to: "/knowledge-hub", label: "Resource Center" },
  { to: "/media", label: "Media" },
  { to: "/past-editions", label: "Past Editions" },
] as const;
export const NAV_FR = [
  { to: "/about", label: "À propos" },
  { to: "/program", label: "Programme" },
  { to: "/speakers", label: "Intervenants" },
  { to: "/knowledge-hub", label: "Ressources" },
  { to: "/media", label: "Médias" },
  { to: "/past-editions", label: "Éditions passées" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const { setLang, fr } = useLang();
  const nav = fr ? NAV_FR : NAV_EN;
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-card/80 bg-grad-glass shadow-sm backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-5 md:px-10">
        <Link
          to="/"
          aria-label="ACTCD 2027 home"
          onClick={() => setOpen(false)}
          className="shrink-0"
        >
          <Logo className="h-11 md:h-12" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="border-b border-transparent py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              activeProps={{ className: "border-primary text-primary" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:gap-4">
          <Button
            variant="ghost"
            aria-label={fr ? "Switch to English" : "Passer en français"}
            onClick={() => setLang(fr ? "en" : "fr")}
            className="hidden px-2 sm:inline-flex"
          >
            <Globe />
            {fr ? "EN" : "FR"}
          </Button>
          <Button asChild variant="gold" size="lg">
            <a
              href={`mailto:comms@theacbf.org?subject=${encodeURIComponent(fr ? "Inscription — ACTCD 2027" : "Registration — ACTCD 2027")}`}
            >
              {fr ? "S’inscrire" : "Register"}
              <ArrowUpRight />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="xl:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-border px-5 py-4 xl:hidden">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className="block border-b border-border py-3 text-base font-medium"
            >
              {n.label}
            </Link>
          ))}
          <div className="mt-4 flex gap-2">
            <Button
              variant={fr ? "ghost" : "default"}
              onClick={() => setLang("en")}
              aria-pressed={!fr}
            >
              EN
            </Button>
            <Button
              variant={fr ? "default" : "ghost"}
              onClick={() => setLang("fr")}
              aria-pressed={fr}
            >
              FR
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
