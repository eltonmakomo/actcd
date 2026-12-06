import { useEffect, useState } from "react";
import { EVENT } from "@/lib/conference";
import { useLang } from "@/lib/i18n";

export function Countdown({ compact = false }: { compact?: boolean }) {
  const { fr } = useLang();
  const [now, setNow] = useState<number | null>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    setNow(Date.now());
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setP(1);
    } else {
      const start = performance.now();
      let raf = 0;
      const tick = (t: number) => {
        const x = Math.min(1, (t - start) / 1600);
        setP(1 - Math.pow(1 - x, 3));
        if (x < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      const t = setInterval(() => setNow(Date.now()), 1000);
      return () => {
        clearInterval(t);
        cancelAnimationFrame(raf);
      };
    }
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = now === null ? 0 : Math.max(0, new Date(EVENT.startISO).getTime() - now);
  const labels = fr
    ? ["Jours", "Heures", "Minutes", "Secondes"]
    : ["Days", "Hours", "Minutes", "Seconds"];
  const units: [number, string][] = [
    [Math.floor(diff / 864e5), labels[0] ?? "Days"],
    [Math.floor((diff % 864e5) / 36e5), labels[1] ?? "Hours"],
    [Math.floor((diff % 36e5) / 6e4), labels[2] ?? "Minutes"],
    [Math.floor((diff % 6e4) / 1e3), labels[3] ?? "Seconds"],
  ];
  return (
    <div
      aria-label={fr ? "Compte à rebours de la conférence" : "Conference countdown"}
      className={`grid grid-cols-4 ${compact ? "gap-2.5 sm:gap-4" : "gap-3 text-center"}`}
    >
      {units.map(([v, l]) => (
        <div
          key={l}
          className={`photo-panel rounded-sm ${compact ? "media-stat min-w-0 px-2.5 py-4 sm:p-5" : "px-3 py-4"}`}
        >
          <div
            className={`font-bold leading-none tabular-nums ${compact ? "text-[32px] text-lime sm:text-[42px] md:text-[49px]" : "text-3xl md:text-4xl"}`}
          >
            {now === null ? "—" : String(Math.round(v * p)).padStart(2, "0")}
          </div>
          <div
            className={compact ? "mt-3 text-xs leading-snug text-forest-foreground sm:text-sm" : "eyebrow mt-1 text-[0.75rem] text-forest-foreground/75"}
          >
            {l}
          </div>
        </div>
      ))}
    </div>
  );
}
