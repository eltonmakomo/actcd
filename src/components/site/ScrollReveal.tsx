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
    const animations: Animation[] = [];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
          const i = Math.min(siblings.indexOf(el), 6);
          // Animate without changing React-owned attributes: a lazy route may
          // still be hydrating when the root layout's effect runs.
          animations.push(el.animate(
            [
              { opacity: 0, transform: "translateY(22px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { duration: 700, delay: Math.max(i, 0) * 70, easing: "ease-out", fill: "backwards" },
          ));
          io.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => {
      io.observe(el);
    });
    return () => {
      io.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, [pathname]);
  return null;
}
