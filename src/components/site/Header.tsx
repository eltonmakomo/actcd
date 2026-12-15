import { Link } from "@tanstack/react-router";
import { Globe, Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";
import { Logo } from "./Logo";
import { useLang } from "@/lib/i18n";
import { REGISTRATION_URL } from "@/lib/conference";
import { Button } from "@/components/ui/button";
import logoVertical from "@/assets/actcd-logo-vertical.jpg";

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

/* ------------------------------------------------------------------ */
/* Page loader: "Sunburst"                                             */
/* Two counter-rotating rings of rays around the conference logo.     */
/* Pure CSS/SVG animation; JS only decides when to hide it.           */
/* ------------------------------------------------------------------ */

const LOADER_MIN_MS = 1600; // shortest time the loader stays visible
const LOADER_FADE_MS = 600; // keep in sync with the CSS transition below

type LoaderPhase = "loading" | "leaving" | "done";

// Becomes true after the first full page load, so the loader does not
// replay if the Header remounts during client-side navigation.
let loaderHasShown = false;

function PageLoader() {
  const { fr } = useLang();
  const [phase, setPhase] = useState<LoaderPhase>(() => (loaderHasShown ? "done" : "loading"));

  useEffect(() => {
    if (phase === "done") return;

    const startedAt = performance.now();
    let hideTimer: number | undefined;
    let removeTimer: number | undefined;

    const finish = () => {
      const wait = Math.max(0, LOADER_MIN_MS - (performance.now() - startedAt));
      hideTimer = window.setTimeout(() => {
        loaderHasShown = true;
        setPhase("leaving");
        removeTimer = window.setTimeout(() => setPhase("done"), LOADER_FADE_MS);
      }, wait);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(hideTimer);
      window.clearTimeout(removeTimer);
    };
    // Runs once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Lock page scroll while the loader is on screen.
  useEffect(() => {
    if (phase === "done") return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      className="actcd-loader"
      data-phase={phase}
      role="status"
      aria-live="polite"
      aria-label={fr ? "Chargement" : "Loading"}
      style={{ "--actcd-fade": `${LOADER_FADE_MS}ms` } as CSSProperties}
    >
      <style>{loaderCss}</style>

      <div className="actcd-loader__burst">
        <svg
          className="actcd-loader__svg"
          viewBox="0 0 200 200"
          aria-hidden="true"
          focusable="false"
        >
          <circle className="actcd-loader__ring actcd-loader__ring--outer" cx="100" cy="100" r="90" />
          <circle className="actcd-loader__ring actcd-loader__ring--inner" cx="100" cy="100" r="68" />
        </svg>
        <div className="actcd-loader__logo">
          <img src={logoVertical} alt="" decoding="sync" draggable={false} />
        </div>
      </div>

      <span className="actcd-loader__caption">
        {fr ? "3e édition · 2027" : "3rd edition · 2027"}
      </span>
    </div>
  );
}

const loaderCss = `
.actcd-loader {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 22px;
  background: #ffffff;
  color: #123d22;
  opacity: 1;
  transition: opacity var(--actcd-fade, 600ms) ease, visibility var(--actcd-fade, 600ms) ease;
}
.actcd-loader[data-phase="leaving"] {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

.actcd-loader__burst {
  position: relative;
  width: clamp(190px, 42vw, 250px);
  aspect-ratio: 1;
}
.actcd-loader__svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

/* Rings of rays: dashes on a circle read as radial ticks */
.actcd-loader__ring {
  fill: none;
  transform-origin: 100px 100px;
  transform-box: view-box;
}
.actcd-loader__ring--outer {
  stroke: #1f7a3a;
  stroke-dasharray: 2.8 6.625;
  stroke-width: 14;
  animation: actcd-cw 10s linear infinite, actcd-breathe-a 2.6s ease-in-out infinite;
}
.actcd-loader__ring--inner {
  stroke: #e3a82b;
  stroke-dasharray: 3 7.68;
  stroke-width: 6;
  animation: actcd-ccw 8s linear infinite, actcd-breathe-b 2.6s ease-in-out infinite;
}

/* Logo in the center of the spirals */
.actcd-loader__logo {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 54%;
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 0 0 1px rgba(31, 122, 58, 0.14);
}
.actcd-loader__logo img {
  width: 74%;
  height: 74%;
  object-fit: contain;
  animation: actcd-pulse 2.6s ease-in-out infinite;
}

.actcd-loader__caption {
  font-size: 0.8rem;
  letter-spacing: 0.08em;
  opacity: 0.75;
}

@keyframes actcd-cw { to { transform: rotate(360deg); } }
@keyframes actcd-ccw { to { transform: rotate(-360deg); } }
@keyframes actcd-breathe-a {
  0%, 100% { stroke-width: 14; }
  50% { stroke-width: 6; }
}
@keyframes actcd-breathe-b {
  0%, 100% { stroke-width: 6; }
  50% { stroke-width: 11; }
}
@keyframes actcd-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.04); }
}

@media (prefers-reduced-motion: reduce) {
  .actcd-loader__ring--outer,
  .actcd-loader__ring--inner,
  .actcd-loader__logo img {
    animation: none;
  }
}
`;

export function Header() {
  const [open, setOpen] = useState(false);
  const { setLang, fr } = useLang();
  const nav = fr ? NAV_FR : NAV_EN;
  return (
    <>
      {/* Rendered outside <header> because its backdrop-blur would trap a fixed overlay */}
      <PageLoader />
      <header className="sticky top-0 z-50 border-b border-border/70 bg-card/80 shadow-sm backdrop-blur-xl backdrop-saturate-150">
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
            <Button asChild variant="conference" size="lg">
              <a href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer">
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
    </>
  );
}