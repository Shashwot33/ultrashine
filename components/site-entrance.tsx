"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const entranceKey = "ultrashine-studio-entrance";
let enteredInMemory = false;

export default function SiteEntrance() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [progress, setProgress] = useState(0);

  function enter() {
    if (!dialog.current?.open) return;
    enteredInMemory = true;
    try { sessionStorage.setItem(entranceKey, "seen"); } catch {}
    dialog.current.close();
    document.getElementById("hero-title")?.focus({ preventScroll: true });
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }

  useEffect(() => {
    const modal = dialog.current;
    if (!modal || location.hash || window.scrollY > 0 || enteredInMemory) return;
    try { if (sessionStorage.getItem(entranceKey)) return; } catch {}
    modal.showModal();
    let active = true;
    const images = Array.from(document.querySelectorAll<HTMLImageElement>(".studio-photo img, .ref-hero-logo img"));
    const tasks = [...images.map(image => image.decode()), document.fonts.ready];
    let done = 0;
    let shown = 0;
    let frame = 0;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = () => {
      const target = Math.round(done / tasks.length * 100);
      shown = reduced ? target : Math.min(shown + 5, target);
      setProgress(shown);
      frame = shown < target ? requestAnimationFrame(step) : 0;
    };
    const finish = () => {
      if (!active) return;
      done += 1;
      if (!frame) frame = requestAnimationFrame(step);
    };
    tasks.forEach(task => { void task.then(finish, finish); });

    return () => {
      active = false;
      cancelAnimationFrame(frame);
      if (modal.open) modal.close();
    };
  }, []);

  return <dialog ref={dialog} className="site-entrance" aria-labelledby="entrance-title" data-lenis-prevent onCancel={event => { event.preventDefault(); enter(); }}>
    <div className="entrance-top">
      <span id="entrance-title"><i aria-hidden="true" />UltraShine / Detailing Studio</span>
      <span>Bay calibration</span>
    </div>
    <div className="entrance-inner">
      <p className="entrance-kicker">Initializing studio</p>
      <div className="entrance-counter"><strong>{String(progress).padStart(3, "0")}%</strong><span>Graphene coating &amp; PPF</span></div>
      <div className="entrance-progress" role="progressbar" aria-label="Studio assets loaded" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
        <span style={{ width: progress + "%" }} />
      </div>
      <div className="entrance-actions">
        <button type="button" onClick={enter} disabled={progress < 100}>Enter Studio Bay</button>
        <span role="status">{progress === 100 ? "Studio ready" : "Preparing the studio…"}</span>
      </div>
    </div>
    <div className="entrance-bottom"><span>Scroll-controlled studio tour</span><span>UltraShine Nepal</span></div>
  </dialog>;
}
