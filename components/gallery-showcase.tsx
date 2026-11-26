"use client";

import { useState } from "react";
import { editorialGallery as galleryPhotos } from "../lib/editorial";
import WorkshopImage from "./workshop-image";

export default function GalleryShowcase() {
  const [active, setActive] = useState(0);
  const photo = galleryPhotos[active];
  const formatIndex = (index: number) => String(index).padStart(2, "0");

  return <div className="gallery-showcase">
    <figure className="gallery-preview">
      <a className="gallery-frame" href={"/images/" + photo.file + ".webp"} aria-label={"View original size: " + photo.title}>
        <WorkshopImage key={photo.file} photo={photo} sizes="(max-width: 800px) 90vw, 58vw" />
      </a>
      <figcaption className="service-media-caption">
        <span className="media-index" aria-live="polite">{formatIndex(active + 1)} / {formatIndex(galleryPhotos.length)}</span>
        <span>{photo.title}</span>
      </figcaption>
    </figure>
    <ul className="gallery-index" aria-label="Choose a workshop photo">
      {galleryPhotos.map((item, index) => <li key={item.file}>
        <button type="button" aria-pressed={active === index} onClick={() => setActive(index)} onFocus={() => setActive(index)} onPointerEnter={event => {
          if (event.pointerType === "mouse") setActive(index);
        }}>
          <span className="media-index" aria-hidden="true">{formatIndex(index + 1)}</span>{item.title}
        </button>
      </li>)}
    </ul>
  </div>;
}
