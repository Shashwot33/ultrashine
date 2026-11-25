"use client";

import { useState, type CSSProperties } from "react";
import { photos } from "../lib/photos";
import WorkshopImage from "./workshop-image";

export default function PaintComparison() {
  const [position, setPosition] = useState(50);

  return <section className="detail-tool" aria-labelledby="paint-comparison-title">
    <h3 id="paint-comparison-title">Before and after paint</h3>
    <p>Illustrative comparison using simulated swirls over the same workshop photo.</p>
    <div className="paint-comparison" style={{ "--split": position + "%" } as CSSProperties}>
      <WorkshopImage photo={photos.tata} sizes="(max-width: 800px) 90vw, 45vw" />
      <div className="paint-before" aria-hidden="true" />
      <div className="paint-handle" aria-hidden="true"><span>↔</span></div>
      <span className="paint-label paint-label-before" aria-hidden="true">Before</span>
      <span className="paint-label paint-label-after" aria-hidden="true">After</span>
      <input type="range" min={0} max={100} value={position} onChange={event => setPosition(event.currentTarget.valueAsNumber)}
        aria-label="Reveal the finished paint" aria-valuetext={(100 - position) + "% finished paint visible"} />
    </div>
  </section>;
}
