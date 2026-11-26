"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Component, useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import ApexEntrance from "./entrance";
import ProtectionSuites from "./suites";
import { marques, stages } from "./catalog";
import type { SceneControls } from "./stage-scene";

const StageScene = dynamic(() => import("./stage-scene"), { ssr: false });
const motionQuery = "(min-width: 841px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)";

class SceneFallback extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function Telemetry() {
  const rail = useRef<HTMLElement>(null);
  const lane = useRef<HTMLDivElement>(null);
  const vehicle = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const track = rail.current;
    const surface = lane.current;
    const car = vehicle.current;
    const counter = label.current;
    if (!track || !surface || !car || !counter) return;
    let frame = 0;
    let maximum = 1;
    let travel = 0;
    let last = scrollY;
    let displayed = -1;
    const paint = () => {
      frame = 0;
      const position = scrollY;
      const progress = Math.max(0, Math.min(1, position / maximum));
      if (position !== last) track.dataset.direction = position > last ? "down" : "up";
      last = position;
      car.style.transform = `translate3d(0,${progress * travel}px,0)`;
      const depth = Math.round(progress * 100);
      if (depth !== displayed) counter.textContent = String(depth).padStart(3, "0") + "%";
      displayed = depth;
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const measure = () => {
      maximum = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      travel = Math.max(0, surface.clientHeight - car.offsetHeight - 8);
      queue();
    };
    const sizes = new ResizeObserver(measure);
    sizes.observe(document.body);
    sizes.observe(surface);
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", measure);
    measure();
    return () => {
      sizes.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", measure);
    };
  }, []);
  return <aside className="apex-telemetry" ref={rail} data-direction="down" aria-hidden="true">
    <span className="apex-mono">DEPTH</span><div className="apex-lane" ref={lane}><div className="apex-mini-car" ref={vehicle}><i /></div></div>
    <span className="apex-mono" ref={label}>000%</span>
  </aside>;
}

export default function ApexExperience() {
  const stage = useRef<HTMLElement>(null);
  const scene = useRef<SceneControls>({ progress: 0, invalidate: null });
  const animation = useRef<ScrollTrigger | null>(null);
  const smooth = useRef<Lenis | null>(null);
  const [active, setActive] = useState(0);
  const [sceneEnabled, setSceneEnabled] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const onReady = useCallback(() => setSceneReady(true), []);
  const onFailure = useCallback(() => setSceneReady(false), []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const element = stage.current;
    if (!element) return;
    const media = gsap.matchMedia();
    media.add(motionQuery, () => {
      setSceneEnabled(true);
      const lenis = new Lenis({ lerp: 0.14 });
      smooth.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (seconds: number) => lenis.raf(seconds * 1000);
      gsap.ticker.add(tick);
      const cursor = { progress: 0 };
      const story = gsap.to(cursor, {
        progress: 1, ease: "none", onUpdate: () => {
          const { progress } = cursor;
          scene.current.progress = progress;
          scene.current.invalidate?.();
          setActive(Math.min(2, Math.floor(progress * 3)));
          setScrolled(progress > 0.09);
        },
        scrollTrigger: { trigger: element, start: "top top", end: () => "+=" + innerHeight * 1.75, pin: true, scrub: 0.45, anticipatePin: 1 },
      });
      animation.current = story.scrollTrigger ?? null;
      return () => {
        animation.current = null;
        smooth.current = null;
        scene.current.invalidate = null;
        setSceneEnabled(false);
        setSceneReady(false);
        setScrolled(false);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    return () => media.revert();
  }, []);

  function selectStage(index: number) {
    const trigger = animation.current;
    if (trigger && smooth.current) {
      const offset = (trigger.end - trigger.start) * [0, 0.50, 0.84][index];
      smooth.current.scrollTo(trigger.start + offset, { duration: 0.85 });
    } else setActive(index);
  }

  const current = stages[active];
  return <div className="apex-site" id="apex-top">
    <ApexEntrance />
    <section className="apex-stage apx:relative" id="apex-studio" ref={stage} data-model={sceneEnabled && sceneReady && scrolled} aria-labelledby="apex-hero-title">
      <Image className="apex-hero-image" src="/images/apex/hero.webp" alt="" fill preload sizes="100vw" />
      {sceneEnabled && <div className="apex-scene" aria-hidden="true"><SceneFallback onFailure={onFailure}><StageScene controls={scene} onReady={onReady} /></SceneFallback></div>}
      <div className="apex-stage-shade" aria-hidden="true" />
      <header className="apex-header apex-wrap">
        <a className="apex-wordmark" href="#apex-top">APEX<span> ATELIER</span></a>
        <nav aria-label="Studio navigation">
          <a href="#apex-studio"><span>01</span> Studio</a>
          <a href="#apex-marques"><span>02</span> Marques</a>
          <a href="#apex-suites"><span>03</span> Protection suites</a>
        </nav>
        <a className="apex-header-link" href="#apex-suites">Explore suites <span aria-hidden="true">↗</span></a>
      </header>
      <div className="apex-hero-copy apex-wrap">
        <div className="apex-hero-text">
          <p className="apex-kicker"><i aria-hidden="true" /> Automotive detailing &amp; paint protection</p>
          <h1 id="apex-hero-title" tabIndex={-1}>{current.heading[0]}<br /><em>{current.heading[1]}</em></h1>
          <p className="apex-hero-detail">{current.detail}</p>
          <a href="#apex-suites" className="apex-cta">Explore protection suites <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="apex-stage-controls apex-wrap">
        <span className="apex-status apex-mono"><i aria-hidden="true" /> Studio bay <strong>{String(active + 1).padStart(2, "0")} / 03</strong></span>
        <div role="group" aria-label="Detailing process stages" className="apex-stage-buttons">
          {stages.map(({ name }, i) => <button key={name} type="button" onClick={() => selectStage(i)} aria-pressed={active === i}><span>0{i + 1}</span> {name}</button>)}
        </div>
        <span className="apex-scroll-hint apex-mono">Scroll to inspect <b aria-hidden="true">↓</b></span>
      </div>
    </section>
    <Telemetry />
    <section className="apex-marques apx:overflow-hidden" id="apex-marques" aria-labelledby="apex-marques-title">
      <div className="apex-wrap apex-marque-head"><h2 className="apex-kicker" id="apex-marques-title">Automotive marques</h2></div>
      <div className="apex-marque-window"><div className="apex-marque-track">
        {[false, true].map(duplicate => <ul key={String(duplicate)} aria-hidden={duplicate || undefined}>
          {marques.map(([name, slug]) => <li key={slug} className="apex-marque" style={{ "--marque-icon": `url("/images/apex/marques/${slug}.svg")` } as CSSProperties}><i aria-hidden="true" /><span>{name}</span></li>)}
        </ul>)}
      </div></div>
    </section>
    <ProtectionSuites />
    <footer className="apex-footer"><div className="apex-wrap">
      <a href="#apex-top" className="apex-wordmark">APEX<span> ATELIER</span></a>
      <span>Automotive detailing &amp; paint protection</span>
      <a className="apex-mono" href="#apex-top">Back to top ↑</a>
    </div></footer>
  </div>;
}
