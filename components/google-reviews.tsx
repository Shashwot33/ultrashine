"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { studios } from "../lib/brand";

import { listings } from "../lib/reviews";

type Review = { name: string; stars: number; service?: string; summary: string };
type Selection = { review: Review; studio: (typeof studios)[number] };
const featuredReviews = listings.flatMap(({ studio, reviews }) => reviews.map(review => ({ studio, review })));

function Rating({ stars }: { stars: number }) {
  return <span className="review-stars" role="img" aria-label={stars + " out of 5 stars"}>
    <span aria-hidden="true">{"★".repeat(stars)}<span>{"★".repeat(5 - stars)}</span></span>
  </span>;
}

export default function GoogleReviews({ title = "Google reviews." }: { title?: string }) {
  const [selection, setSelection] = useState<Selection | null>(null);
  const [visible, setVisible] = useState(false);
  const region = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const element = region.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (selection && !dialog.current?.open) dialog.current?.showModal();
  }, [selection]);

  return <section ref={region} className="reviews-section reviews-marquee" id="reviews" aria-labelledby="reviews-title" data-moving={visible && !selection}>
    <div className="reviews-heading">
      <p className="eyebrow">Customer feedback</p>
      <h2 id="reviews-title">{title}</h2>
    </div>
    <div className="review-row editorial-review-row">
      <div className="review-window">
        <div className="review-track">
          {[0, 1, 2].map(copy => <ul className="review-group" key={copy} aria-hidden={copy > 0 || undefined}>
            {featuredReviews.map(({ review, studio }) => <li key={review.name}>
              <button className="review-card" type="button" tabIndex={copy > 0 ? -1 : undefined} onClick={event => {
                opener.current = event.currentTarget;
                setSelection({ review, studio });
              }}>
                <span className="review-card-heading">
                  <Image src={"/images/review-" + review.avatar + ".webp"} className="review-avatar" alt="" width={43} height={43} loading="eager" unoptimized />
                  <span className="review-identity"><strong>{review.name}</strong><Rating stars={review.stars} /></span>
                  <span className="review-google" role="img" aria-label="Google">G</span>
                </span>
                {"service" in review && <span className="review-treatment">{review.service}</span>}
                <span className="review-snippet">{review.summary}</span>
              </button>
            </li>)}
          </ul>)}
        </div>
      </div>
    </div>
    <dialog className="review-dialog card" ref={dialog} aria-labelledby="review-dialog-title" onClose={() => {
      setSelection(null);
      opener.current?.focus({ preventScroll: true });
    }}>
      {selection && <>
        <h3 id="review-dialog-title">{selection.review.name}</h3>
        <Rating stars={selection.review.stars} />
        <p>{selection.review.summary}</p>
        <div className="actions">
          <a className="button" href={selection.studio.maps}>Read reviews on Google</a>
          <button type="button" className="button outline" onClick={() => dialog.current?.close()}>Close</button>
        </div>
      </>}
    </dialog>
  </section>;
}
