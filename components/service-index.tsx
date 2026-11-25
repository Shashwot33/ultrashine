"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { services } from "../lib/services";
import { photos } from "../lib/photos";
import WorkshopImage from "./workshop-image";

const arranged = [
  { service: services[1], photo: photos.bmw, spec: "Gloss and environmental protection" },
  { service: services[2], photo: photos.hyundai, spec: "Clear film for high-impact areas" },
  { service: services[0], photo: photos.redPolishing, spec: "Machine polishing" },
  { service: services[3], photo: photos.roof, spec: "Upholstery, trim and carpets" },
];

export default function ServiceIndex() {
  const [active, setActive] = useState(0);
  const panelId = useId();
  const count = String(arranged.length).padStart(2, "0");

  return <div className="service-index">
    <figure className="service-image">
      <div className="service-media">
        {arranged.map(({ service, photo }, index) => <div key={service.id} className="service-media-layer" data-active={index === active} aria-hidden={index !== active || undefined}>
          <WorkshopImage photo={photo} sizes="(max-width: 800px) 90vw, 38vw" />
        </div>)}
      </div>
      <figcaption className="service-media-caption">
        <span className="media-index" aria-live="polite">{String(active + 1).padStart(2, "0")} / {count}</span>
        <span>{arranged[active].service.id === "interior-detailing" ? "UltraShine workshop photo" : arranged[active].photo.title}</span>
      </figcaption>
    </figure>
    <div className="service-rows">
      {arranged.map(({ service, spec }, index) => <div className="service-row" key={service.id}>
        <h3><button type="button" aria-expanded={index === active} aria-controls={panelId + index} onClick={() => setActive(index)}>
          <span className="service-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          {service.name}<span className="service-toggle" aria-hidden="true" />
        </button></h3>
        <div className="service-panel" id={panelId + index} hidden={index !== active}>
          <p>{service.summary}</p><p className="spec-tag">{spec}</p><Link className="text-link" href={"/services/" + service.id}>View service</Link>
        </div>
      </div>)}
    </div>
  </div>;
}
