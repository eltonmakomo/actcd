import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useLang } from "@/lib/i18n";

export function PageHero({
  title,
  children,
  image,
  imageWidth,
  imageHeight,
  imgClassName = "object-top",
  gradient = false,
  className = "",
}: {
  title: ReactNode;
  children?: ReactNode;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imgClassName?: string;
  minH?: string;
  gradient?: boolean;
  className?: string;
}) {
  const { fr } = useLang();
  return (
    <section
      className={`page-intro ${image ? "page-intro-photo" : ""} ${
        gradient && !image ? "page-intro-gradient" : ""
      } ${className}`}
    >
      {image && (
        <img src={image} alt="" aria-hidden fetchPriority="high" width={imageWidth} height={imageHeight} className={`page-intro-image ${imgClassName}`} />
      )}
      {image && <div className="photo-overlay absolute inset-0" />}
      {gradient && !image && (
        <div
          aria-hidden
          className="animate-spin-slow bg-swirl pointer-events-none absolute -left-28 -bottom-36 size-[26rem] rounded-full opacity-20 -z-10"
        />
      )}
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
        <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">{title}</h1>
        <span aria-hidden className="mt-5 block h-1 w-16 bg-lime" />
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
            className={`mt-2 max-w-3xl text-3xl font-bold leading-tight md:text-4xl ${center ? "mx-auto text-center" : ""}`}
          >
            {title}
          </h2>
        )}
        <div className={title ? "mt-9 md:mt-12" : ""}>{children}</div>
      </div>
    </section>
  );
}
