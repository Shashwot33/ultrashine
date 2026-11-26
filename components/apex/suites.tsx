"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { suites } from "./catalog";

export default function ProtectionSuites() {
  const [active, setActive] = useState(0);
  const media = useId();
  return <section className="apex-suites apex-wrap" id="apex-suites" aria-labelledby="apex-suites-title">
    <div className="apex-section-head">
      <div><p className="apex-kicker">Detailing &amp; protection</p><h2 id="apex-suites-title">Studio Protection Suites</h2></div>
      <span className="apex-mono">01 — 06</span>
    </div>
    <div className="apex-suite-layout">
      <div className="apex-suite-list">
        {suites.map((suite, i) => <div key={suite.photo} className="apex-suite-row" data-selected={active === i}>
          <h3><button type="button" aria-pressed={active === i} aria-controls={media} onPointerEnter={event => {
            if (event.pointerType === "mouse") setActive(i);
          }} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
            <span className="apex-mono">{String(i + 1).padStart(2, "0")}</span><span>{suite.name}</span><span aria-hidden="true">{active === i ? "−" : "+"}</span>
          </button></h3>
        </div>)}
        <div className="apex-suite-detail"><p>{suites[active].detail}</p><span className="apex-mono">{suites[active].spec}</span></div>
      </div>
      <figure className="apex-suite-media" id={media}>
        <div className="apex-photo-stack">
          {suites.map((suite, i) => <div key={suite.photo} className="apex-photo-layer" data-visible={i === active} aria-hidden={i !== active || undefined}>
            <Image src={"/images/apex/" + suite.photo + ".webp"} alt={suite.alt} fill sizes="(max-width: 840px) 92vw, 58vw" />
          </div>)}
        </div>
        <figcaption><span className="apex-mono">{String(active + 1).padStart(2, "0")} / 06</span><span>{suites[active].name}</span></figcaption>
      </figure>
    </div>
  </section>;
}
