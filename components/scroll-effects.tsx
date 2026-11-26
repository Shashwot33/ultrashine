"use client";

import { useEffect } from "react";
import gsap from "gsap";

export default function ScrollEffects() {
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const brandStrip = document.querySelector(".brand-strip");
      const heroLogo = document.querySelector<HTMLElement>(".ref-hero-logo");
      const homepage = document.querySelector<HTMLElement>(".ref-home");
      if (homepage) homepage.dataset.revealReady = "true";
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.target === heroLogo) {
            heroLogo.dataset.inView = String(entry.isIntersecting);
          } else if (entry.target === brandStrip) {
            entry.target.classList.toggle("brand-in-view", entry.isIntersecting);
          } else if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        }
      });
      const reveals = document.querySelectorAll("[data-reveal]");
      reveals.forEach(section => observer.observe(section));
      if (brandStrip) observer.observe(brandStrip);
      if (heroLogo) observer.observe(heroLogo);
      return () => {
        observer.disconnect();
        if (homepage) delete homepage.dataset.revealReady;
        brandStrip?.classList.remove("brand-in-view");
        if (heroLogo) delete heroLogo.dataset.inView;
        reveals.forEach(section => section.classList.remove("is-revealed"));
      };
    });
    media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const panels = document.querySelectorAll<HTMLElement>("[data-spotlight]");
      const move = (event: PointerEvent) => {
        const panel = event.currentTarget as HTMLElement;
        const bounds = panel.getBoundingClientRect();
        panel.style.setProperty("--light-x", event.clientX - bounds.left + "px");
        panel.style.setProperty("--light-y", event.clientY - bounds.top + "px");
      };
      panels.forEach(panel => panel.addEventListener("pointermove", move));
      return () => panels.forEach(panel => panel.removeEventListener("pointermove", move));
    });
    return () => media.revert();
  }, []);
  return null;
}
