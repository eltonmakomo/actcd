import { PARTNERS } from "@/lib/conference";

/* Tiles grow to fill whatever row they land in, so the strip always spans the
   full container width instead of leaving an empty column at the end. */
export function PartnerLogos({
  height = "h-16",
  padded = true,
}: {
  height?: string;
  padded?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-5 md:gap-6">
      {PARTNERS.map((p) => (
        <div
          key={p.short}
          className={`group partner-tile flex min-w-0 grow shrink basis-[140px] items-center justify-center rounded-sm bg-card p-6 card-hover sm:basis-[200px] ${padded ? "" : "p-4"}`}
        >
          <img
            src={p.logo}
            alt={p.name}
            loading="lazy"
            className={`${height} w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.06]`}
          />
        </div>
      ))}
    </div>
  );
}
