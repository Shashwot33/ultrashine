"use client";

import Link from "next/link";
import { useState } from "react";

const zones = [
  { name: "Front bumper", service: "paint-protection-film", detail: "Clear film helps shield this high-impact area from road grit and stone chips.", position: "bumper" },
  { name: "Hood", service: "paint-protection-film", detail: "Film covers the leading edge or full hood depending on your goals and the vehicle.", position: "hood" },
  { name: "Side mirrors", service: "paint-protection-film", detail: "Film can protect painted mirror caps from road debris and light scuffs.", position: "mirrors" },
  { name: "Roof", service: "ceramic-coating", detail: "Graphene coating adds gloss and helps protect paint exposed to sunlight and outdoor contaminants.", position: "roof" },
  { name: "Wheels", service: "ceramic-coating", detail: "Ask the studio about coating compatibility for your wheel finish and which surfaces can be treated.", position: "wheels" },
  { name: "Interior", service: "interior-detailing", detail: "Cleaning is matched to the seats, carpets and trim materials in your cabin.", position: "cabin" },
];

export default function ProtectionMap() {
  const [selected, select] = useState(0);
  const zone = zones[selected];

  return <section className="detail-tool protection-tool" data-spotlight aria-labelledby="protection-title">
    <h3 id="protection-title">Protection by panel</h3>
    <p>Select a panel to see what treatment fits.</p>
    <div className="protection-layout">
      <div className="protection-diagram">
        <div className="car-silhouette" aria-hidden="true"><div className="car-glass" /><div className="car-axles" /></div>
        {zones.map((item, index) => <button key={item.position} type="button" className={"hotspot hotspot-" + item.position}
          aria-label={item.name} aria-pressed={selected === index} onClick={() => select(index)}>{index + 1}</button>)}
      </div>
      <div>
        <div className="zone-buttons" aria-label="Car panels">
          {zones.map((item, index) => <button type="button" key={item.position} aria-pressed={selected === index} onClick={() => select(index)}>{item.name}</button>)}
        </div>
        <div className="zone-detail" aria-live="polite"><h4>{zone.name}</h4><p>{zone.detail}</p></div>
        <Link className="text-link" href={"/services/" + zone.service}>Explore the service</Link>
      </div>
    </div>
  </section>;
}
