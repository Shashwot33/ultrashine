"use client";

import { useEffect, useRef, useState } from "react";

const entranceKey = "apex-atelier-entered";

export default function ApexEntrance() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [progress, setProgress] = useState(0);

  function enter() {
    if (!dialog.current?.open) return;
    try { sessionStorage.setItem(entranceKey, "true"); } catch {}
    dialog.current.close();
    document.getElementById("apex-hero-title")?.focus({ preventScroll: true });
    window.dispatchEvent(new Event("apex:entered"));
  }

  useEffect(() => {
    const modal = dialog.current;
    if (!modal || location.hash) return;
    try { if (sessionStorage.getItem(entranceKey)) return; } catch {}
    modal.showModal();
    let disposed = false;
    let finished = 0;
    let visual = 0;
    let frame = 0;
    const hero = document.querySelector<HTMLImageElement>(".apex-hero-image");
    const tasks = [hero?.decode() ?? Promise.resolve(), document.fonts.ready];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = () => {
      if (disposed) return;
      const target = Math.round(finished / tasks.length * 100);
      visual = reduced ? target : Math.min(target, visual + 7);
      setProgress(visual);
      if (visual < target) frame = requestAnimationFrame(step);
      else frame = 0;
    };
    tasks.forEach(task => {
      const ready = () => { if (!disposed) { finished++; if (!frame) frame = requestAnimationFrame(step); } };
      void task.then(ready, ready);
    });
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      if (modal.open) modal.close();
    };
  }, []);

  return <dialog ref={dialog} className="apex-entrance" aria-labelledby="apex-entrance-title" data-lenis-prevent onCancel={event => { event.preventDefault(); enter(); }}>
    <div className="apex-entrance-top"><strong id="apex-entrance-title">APEX ATELIER</strong><span className="apex-mono">Studio calibration</span></div>
    <div className="apex-entrance-body">
      <p className="apex-kicker">Calibrating the inspection bay</p>
      <strong className="apex-entrance-count">{String(progress).padStart(3, "0")}%</strong>
      <progress value={progress} max={100} aria-label="Studio loading progress" />
      <button type="button" className="apex-cta" disabled={progress < 100} onClick={enter}>Enter studio bay</button>
    </div>
    <span className="apex-mono">Automotive detailing &amp; paint protection</span>
  </dialog>;
}
