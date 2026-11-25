"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import type { CarMotion } from "../lib/highway-car";

export default function SiteHighway() {
  const route = usePathname();
  const road = useRef<HTMLDivElement>(null);
  const car = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const model = useRef<((motion: CarMotion) => void) | null>(null);
  const motion = useRef<CarMotion>({ distance: 0, horizontal: false, direction: 1 });

  useEffect(() => {
    const track = road.current;
    const vehicle = car.current;
    const laneFill = fill.current;
    const progressLabel = label.current;
    if (!track || !vehicle || !laneFill || !progressLabel) return;

    const horizontal = window.matchMedia("(max-width: 800px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pending = 0;
    let lastPercent = -1;
    let lastY = window.scrollY;

    const update = () => {
      pending = 0;
      const page = document.scrollingElement;
      const distance = page ? page.scrollHeight - page.clientHeight : 0;
      const scrollY = window.scrollY;
      const progress = distance > 0 ? Math.max(0, Math.min(1, scrollY / distance)) : 0;
      const axis = horizontal.matches ? "X" : "Y";
      const available = horizontal.matches ? track.clientWidth - vehicle.offsetWidth : track.clientHeight - vehicle.offsetHeight;
      const travel = progress * Math.max(0, available - 10);
      const direction = Math.abs(scrollY - lastY) < .25 ? motion.current.direction : scrollY > lastY ? 1 : -1;
      lastY = scrollY;
      motion.current = { distance: travel, horizontal: horizontal.matches, direction };
      vehicle.style.transform = "translate" + axis + "(" + travel + "px)";
      laneFill.style.transform = "scale" + axis + "(" + progress + ")";
      model.current?.(motion.current);
      const percent = Math.round(progress * 100);
      if (percent !== lastPercent) {
        progressLabel.textContent = percent + "%";
        lastPercent = percent;
      }
    };

    const queueUpdate = () => {
      if (!pending) pending = requestAnimationFrame(update);
    };
    const syncMotion = () => {
      if (reduce.matches) {
        cancelAnimationFrame(pending);
        pending = 0;
        vehicle.style.removeProperty("transform");
        laneFill.style.removeProperty("transform");
        progressLabel.textContent = "";
        lastPercent = -1;
      } else {
        queueUpdate();
      }
    };
    const onScroll = () => { if (!reduce.matches) queueUpdate(); };
    const observer = new ResizeObserver(onScroll);
    observer.observe(document.body);
    observer.observe(track);
    window.addEventListener("scroll", onScroll, { passive: true });
    reduce.addEventListener("change", syncMotion);
    syncMotion();

    return () => {
      cancelAnimationFrame(pending);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      reduce.removeEventListener("change", syncMotion);
    };
  }, [route]);

  useEffect(() => {
    const layer = canvas.current;
    const vehicle = car.current;
    if (!layer || !vehicle) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active = true;
    let loading = false;
    let renderer: ReturnType<typeof import("../lib/highway-car")["createHighwayCar"]> | undefined;

    const showPhoto = () => {
      model.current = null;
      delete vehicle.dataset.model;
    };
    const setupModel = async () => {
      if (preference.matches || renderer || loading) return;
      loading = true;
      try {
        const { createHighwayCar } = await import("../lib/highway-car");
        if (!active || preference.matches) return;
        renderer = createHighwayCar(layer);
        renderer.render(motion.current);
        model.current = renderer.render;
        vehicle.dataset.model = "ready";
      } catch {
        showPhoto();
      } finally {
        loading = false;
      }
    };

    layer.addEventListener("webglcontextlost", showPhoto);
    preference.addEventListener("change", setupModel);
    void setupModel();
    return () => {
      active = false;
      showPhoto();
      renderer?.dispose();
      layer.removeEventListener("webglcontextlost", showPhoto);
      preference.removeEventListener("change", setupModel);
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(min-width: 801px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ lerp: .15, syncTouch: false });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      return () => { gsap.ticker.remove(tick); lenis.destroy(); };
    });
    return () => media.revert();
  }, []);

  return <aside className="site-highway" aria-hidden="true">
    <div className="highway-road" ref={road}>
      <span className="highway-progress" ref={fill} />
      <div className="highway-car" ref={car}>
        <Image src="/images/highway-toyota.webp" alt="" width={84} height={68} loading="eager" unoptimized />
        <canvas className="highway-car-canvas" ref={canvas} width={100} height={100} />
      </div>
    </div>
    <span className="highway-percent" ref={label}>0%</span>
  </aside>;
}
