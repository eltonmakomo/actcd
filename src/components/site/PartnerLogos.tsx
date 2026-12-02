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
          className={`flex items-center justify-center rounded-sm bg-card p-6 shadow-none transition  hover:shadow-none ${padded ? "" : "p-4"}`}
        >
          <img
            src={p.logo}
            alt={p.name}
            loading="lazy"
            className={`${height} w-auto max-w-full object-contain`}
          />
        </div>
      ))}
    </div>
  );
}
