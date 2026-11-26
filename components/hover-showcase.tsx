"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";

export type ShowcaseItem = {
  title: string;
  src: string;
  alt: string;
  description: string;
  label?: string;
  href?: string;
};

export default function HoverShowcase({ items, label, action, branded = false }: {
  items: ShowcaseItem[];
  label: string;
  action?: string;
  branded?: boolean;
}) {
  const [active, select] = useState(0);
  const preview = useId();
  const current = items[active];
  return <div className="service-index hover-showcase">
    <div className="service-rows">
      <div role="group" aria-label={label}>
        {items.map((item, index) => <div className="service-row" key={item.title} data-selected={active === index}>
          <h3><button type="button" aria-pressed={active === index} aria-controls={preview}
            onPointerEnter={event => { if (event.pointerType === "mouse") select(index); }}
            onFocus={() => select(index)} onClick={() => select(index)}>
            <span className="service-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            {item.title}<span className="service-toggle" aria-hidden="true" />
          </button></h3>
        </div>)}
      </div>
      <div className="service-panel">
        <p>{current.description}</p>
        {current.label && <p className="spec-tag">{current.label}</p>}
        {current.href && <Link className="text-link" href={current.href}>{action}</Link>}
      </div>
    </div>
    <figure className="service-image" id={preview}>
      <div className="service-media">
        {items.map((item, index) => <div className="service-media-layer" key={item.title} data-active={active === index} aria-hidden={active !== index || undefined}>
          <Image src={item.src} alt={item.alt} fill sizes="(max-width: 800px) 90vw, 54vw" />
        </div>)}
        {branded && <Image className="showcase-badge" src="/images/editorial/ultrashine-mark.webp" alt="UltraShine" width={150} height={56} />}
      </div>
      <figcaption className="service-media-caption"><span className="media-index">0{active + 1} / 0{items.length}</span><span>{current.title}</span></figcaption>
    </figure>
  </div>;
}
