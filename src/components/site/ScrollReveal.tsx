import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

const TARGETS =
  "main section h2, main section article, main section .speaker-profile, main section [data-reveal], main .page-intro > * > *";

/** Fades page blocks in as they scroll into view; re-runs on every page change. */
export function ScrollReveal() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS)).filter(
      (el) => !el.closest(".conference-hero"),
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("is-visible");
          io.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => {
      const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
      const i = Math.min(siblings.indexOf(el), 6);
      el.style.setProperty("--reveal-delay", `${Math.max(i, 0) * 70}ms`);
      el.classList.add("reveal");
      io.observe(el);
    });
    return () => {
      io.disconnect();
      els.forEach((el) => el.classList.remove("reveal", "is-visible"));
    };
  }, [pathname]);
  return null;
}
