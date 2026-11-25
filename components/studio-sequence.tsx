"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { photos } from "../lib/photos";
import WorkshopImage from "./workshop-image";

const frames = 72;
const width = 1280;
const height = 720;

export default function StudioSequence() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = section.current;
    const output = canvas.current;
    const image = host?.querySelector("img");
    const context = output?.getContext("2d", { alpha: false });
    if (!host || !output || !image || !context) return;

    let currentFrame = -1;
    const draw = (frame: number) => {
      if (frame === currentFrame || !image.complete || !image.naturalWidth) return;
      currentFrame = frame;
      const light = frame / (frames - 1);
      context.drawImage(image, 0, 0, width, height);
      context.fillStyle = "rgba(7, 9, 14, " + (0.73 * (1 - light)) + ")";
      context.fillRect(0, 0, width, height);

      const beam = context.createRadialGradient(width * (.16 + light * .69), height * .26, 18, width * (.16 + light * .69), height * .26, width * .61);
      beam.addColorStop(0, "rgba(194, 221, 255, " + (0.20 * Math.sin(Math.PI * light)) + ")");
      beam.addColorStop(1, "rgba(194, 221, 255, 0)");
      context.fillStyle = beam;
      context.fillRect(0, 0, width, height);
      output.classList.add("sequence-ready");
      if (counter.current) counter.current.textContent = String(frame + 1).padStart(2, "0") + " / " + frames;
    };

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(min-width: 801px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)", () => {
      let progress = 0;
      const render = () => draw(Math.round(progress * (frames - 1)));
      const trigger = ScrollTrigger.create({
        trigger: host,
        start: "top 75%",
        end: "bottom 30%",
        onUpdate: self => { progress = self.progress; render(); },
        onRefresh: self => { progress = self.progress; render(); },
      });
      image.addEventListener("load", render);
      render();
      return () => {
        trigger.kill();
        image.removeEventListener("load", render);
        output.classList.remove("sequence-ready");
        currentFrame = -1;
        if (counter.current) counter.current.textContent = "";
      };
    });
    return () => media.revert();
  }, []);

  return <section ref={section} className="studio-sequence" aria-labelledby="light-sequence-title">
    <div className="section-heading">
      <div><p className="eyebrow">Studio lighting demo</p><h3 id="light-sequence-title">See how the light changes the finish.</h3></div>
      <span ref={counter} className="media-index" aria-hidden="true" />
    </div>
    <div className="sequence-frame">
      <WorkshopImage photo={photos.neta} sizes="(max-width: 800px) 90vw, 87vw" />
      <canvas width={width} height={height} ref={canvas} aria-hidden="true" />
    </div>
  </section>;
}
