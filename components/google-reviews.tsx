"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { studios } from "../lib/brand";

const listings = [
  {
    studio: studios[0], rating: "4.6", total: 27,
    reviews: [
      { name: "Praveen Kumar M", avatar: "praveen", stars: 5, summary: "Praised the team’s courtesy and care while working on his vehicle." },
      { name: "Aryan Tibrewal", avatar: "aryan", stars: 5, summary: "Liked the pricing and how much fresher the team made an older car look." },
    ],
  },
  {
    studio: studios[1], rating: "3.4", total: 9,
    reviews: [
      { name: "Suresh Dhakal", avatar: "suresh", stars: 4, service: "Coating", summary: "Mentioned the coating service, friendly owners, and a pleasant workshop atmosphere." },
      { name: "GODSON", avatar: "godson", stars: 1, summary: "Reported feeling overlooked when other vehicles arrived and was unhappy with the customer service." },
    ],
  },
];

type Review = { name: string; stars: number; service?: string; summary: string };
type Selection = { review: Review; studio: (typeof studios)[number] };

function Rating({ stars }: { stars: number }) {
  return <span className="review-stars" role="img" aria-label={stars + " out of 5 stars"}>
    <span aria-hidden="true">{"★".repeat(stars)}<span>{"★".repeat(5 - stars)}</span></span>
  </span>;
}

export default function GoogleReviews() {
  const [selection, setSelection] = useState<Selection | null>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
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

  return <section ref={region} className="reviews-section reviews-marquee" id="reviews" aria-labelledby="reviews-title" data-moving={visible && !selection && !paused}>
    <div className="reviews-heading">
      <p className="eyebrow">Customer feedback</p>
      <h2 id="reviews-title">Google reviews.</h2>
      <p>Selected summaries from Google Maps. Ratings checked 25 November 2026.</p>
      <button className="review-pause" type="button" onClick={() => setPaused(value => !value)}>{paused ? "Resume review motion" : "Pause review motion"}</button>
    </div>
    {listings.map(({ studio, rating, total, reviews }) => <div className="review-row" key={studio.name}>
      <div className="review-row-heading">
        <h3>{studio.name}</h3>
        <a href={studio.maps}>{rating} / 5 · {total} Google reviews</a>
      </div>
      <div className="review-window">
        <div className="review-track">
          {[false, true].map(duplicate => <ul className="review-group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
            {reviews.map(review => <li key={review.name}>
              <button className="review-card" type="button" tabIndex={duplicate ? -1 : undefined} onClick={event => {
                opener.current = event.currentTarget;
                setSelection({ review, studio });
              }}>
                <span className="review-card-heading">
                  <Image src={"/images/review-" + review.avatar + ".webp"} className="review-avatar" alt="" width={43} height={43} loading="eager" unoptimized />
                  <span className="review-identity"><strong>{review.name}</strong><Rating stars={review.stars} /></span>
                  <span className="review-google" role="img" aria-label="Google">G</span>
                </span>
                <span className="review-treatment">{"service" in review ? review.service : studio.name + " studio"}</span>
                <span className="review-snippet">{review.summary}</span>
              </button>
            </li>)}
          </ul>)}
        </div>
      </div>
    </div>)}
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
