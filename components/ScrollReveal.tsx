"use client";
import { useEffect } from "react";

// What fades in on scroll. Add selectors here to animate more elements.
const TARGETS = "main h2, main .head p, main .reveal, main .split > *";

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        (e.target as HTMLElement).dataset.reveal = "in";
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px" });

    const scan = () => {
      document.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        // Only hide what is still below the screen, so nothing flickers on load
        if (el.dataset.reveal === "wait" || el.getBoundingClientRect().top > window.innerHeight) {
          el.dataset.reveal = "wait";
          io.observe(el);
        }
      });
    };
    scan();
    // Picks up new content after page changes and store filtering
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
  return null;
}
