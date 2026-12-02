import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useLang } from "@/lib/i18n";

export function PageHero({
  title,
  children,
  image,
  imgClassName = "object-center",
}: {
  title: ReactNode;
  children?: ReactNode;
  image?: string;
  imgClassName?: string;
  minH?: string;
}) {
  const { fr } = useLang();
  return (
    <section className={`page-intro ${image ? "page-intro-photo" : ""}`}>
      {image && (
        <img src={image} alt="" aria-hidden className={`page-intro-image ${imgClassName}`} />
      )}
      {image && <div className="photo-overlay absolute inset-0" />}
      <div className="relative mx-auto w-full max-w-7xl px-5 py-16 md:px-10 md:py-20">
        <nav aria-label={fr ? "Fil d'Ariane" : "Breadcrumb"} className="mb-5">
          <ol className="flex flex-wrap items-center gap-2 text-sm">
            <li>
              <Link to="/">{fr ? "Accueil" : "Home"}</Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="size-3.5" />
            </li>
            <li aria-current="page">{title}</li>
          </ol>
        </nav>
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight md:text-5xl">{title}</h1>
        {children}
      </div>
    </section>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  children,
  className = "",
  center = false,
}: {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  children: ReactNode;
  className?: string;
  center?: boolean;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 md:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        {eyebrow && (
          <p className={`eyebrow text-primary ${center ? "text-center" : ""}`}>{eyebrow}</p>
        )}
        {title && (
          <h2
            className={`mt-2 max-w-3xl text-3xl font-semibold leading-tight md:text-4xl ${center ? "mx-auto text-center" : ""}`}
          >
            {title}
          </h2>
        )}
        <div className={title ? "mt-9 md:mt-12" : ""}>{children}</div>
      </div>
    </section>
  );
}
