"use client";

import { useState } from "react";
import WorkshopImage from "./workshop-image";
import { photos } from "../lib/photos";

export default function WaterBeading() {
  const [active, setActive] = useState(false);

  return <section className="detail-tool water-tool" aria-labelledby="water-tool-title">
    <h3 id="water-tool-title">Watch water bead</h3>
    <p>Illustration of how water can bead and roll off a treated panel.</p>
    <button type="button" className="water-frame" aria-pressed={active} onClick={() => setActive(value => !value)}>
      <WorkshopImage photo={photos.tata} sizes="(max-width: 800px) 90vw, 45vw" />
      <span className="droplet droplet-a" aria-hidden="true" /><span className="droplet droplet-b" aria-hidden="true" />
      <span className="droplet droplet-c" aria-hidden="true" /><span className="droplet droplet-d" aria-hidden="true" />
      <span className="water-label">{active ? "Reset water demo" : "Try the water demo"}</span>
    </button>
  </section>;
}
