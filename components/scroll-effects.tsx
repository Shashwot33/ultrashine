"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ScrollEffects() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const brandStrip = document.querySelector(".brand-strip");
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.target === brandStrip) {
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
      return () => {
        observer.disconnect();
        brandStrip?.classList.remove("brand-in-view");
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
    media.add("(min-width: 801px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)", () => {
      const viewport = document.querySelector<HTMLElement>(".approach-stage-window");
      const track = viewport?.querySelector<HTMLElement>(".approach-stages");
      if (!viewport || !track) return;

      viewport.classList.add("stage-scroll");
      const distance = () => track.scrollWidth - viewport.clientWidth;
      const workMotion = gsap.timeline({
        scrollTrigger: { trigger: ".work-motion", start: "top 95%", end: "bottom 15%", scrub: true },
        defaults: { ease: "none" },
      });
      gsap.utils.toArray<HTMLElement>(".work-motion img").forEach((photo, index) => {
        const pan = index === 1 ? -6 : 5;
        workMotion.fromTo(photo, { xPercent: -pan, yPercent: -2, scale: 1.16 }, {
          xPercent: pan, yPercent: 2, scale: 1.16,
        }, 0);
      });
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: viewport,
          start: "top 10%",
          end: () => "+=" + distance(),
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        viewport.classList.remove("stage-scroll");
      };
    });
    return () => media.revert();
  }, []);
  return null;
}
