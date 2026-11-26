"use client";

import Link from "next/link";
import Image from "next/image";
import { useId, useState } from "react";
import { services } from "../lib/services";

const arranged = [
  { service: services[1], photo: "coating", spec: "Gloss and environmental protection" },
  { service: services[2], photo: "film", spec: "Clear film for high-impact areas" },
  { service: services[0], photo: "correction", spec: "Machine polishing" },
  { service: services[3], photo: "interior", spec: "Upholstery, trim and carpets" },
];

export default function ServiceIndex() {
  const [active, setActive] = useState(0);
  const panelId = useId();
  const count = String(arranged.length).padStart(2, "0");
  const current = arranged[active];

  return <div className="service-index">
    <figure className="service-image" id={panelId}>
      <div className="service-media">
        {arranged.map(({ service, photo }, index) => <div key={service.id} className="service-media-layer" data-active={index === active} aria-hidden={index !== active || undefined}>
          <Image src={"/images/treatments/" + photo + ".webp"} alt={service.name + " application illustration"} fill sizes="(max-width: 800px) 90vw, 52vw" />
        </div>)}
      </div>
      <figcaption className="service-media-caption">
        <span className="media-index" aria-live="polite">{String(active + 1).padStart(2, "0")} / {count}</span>
        <span>{current.service.name}</span>
      </figcaption>
    </figure>
    <div className="service-rows">
      {arranged.map(({ service }, index) => <div className="service-row" key={service.id} data-selected={index === active}>
        <h3><button type="button" aria-pressed={index === active} aria-controls={panelId} onPointerEnter={event => {
          if (event.pointerType === "mouse") setActive(index);
        }} onFocus={() => setActive(index)} onClick={() => setActive(index)}>
          <span className="service-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          {service.name}<span className="service-toggle" aria-hidden="true" />
        </button></h3>
      </div>)}
      <div className="service-panel" aria-live="polite">
        <p>{current.service.detail}</p><p className="spec-tag">{current.spec}</p>
        <Link className="text-link" href={"/services/" + current.service.id}>View service</Link>
      </div>
    </div>
  </div>;
}
