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
    <div className={`grid grid-cols-4 text-center ${compact ? "gap-2.5" : "gap-3"}`}>
      {units.map(([v, l]) => (
        <div
          key={l}
          className={`photo-panel rounded-sm ${compact ? "px-2.5 py-3 md:px-3.5 md:py-4" : "px-3 py-4"}`}
        >
          <div
            className={`font-bold tabular-nums ${compact ? "text-2xl md:text-4xl" : "text-3xl md:text-4xl"}`}
          >
            {now === null ? "—" : String(Math.round(v * p)).padStart(2, "0")}
          </div>
          <div
            className={`eyebrow mt-1 text-forest-foreground/75 ${compact ? "text-[0.72rem] md:text-[0.8rem]" : "text-[0.75rem]"}`}
          >
            {l}
          </div>
        </div>
      ))}
    </div>
  );
}
