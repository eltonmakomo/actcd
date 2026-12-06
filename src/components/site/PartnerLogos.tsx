import { PARTNERS } from "@/lib/conference";

export function PartnerLogos({
  columns = "grid-cols-2 md:grid-cols-3 lg:grid-cols-6",
  height = "h-16",
  padded = true,
}: {
  columns?: string;
  height?: string;
  padded?: boolean;
}) {
  return (
    <div className={`grid gap-4 ${columns}`}>
      {PARTNERS.map((p) => (
        <div
          key={p.short}
          className={`group flex items-center justify-center rounded-sm border border-border bg-card bg-grad-cream p-6 card-hover ${padded ? "" : "p-4"}`}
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
