import Link from "next/link";
import { studios } from "../lib/brand";
import { editorialGallery, editorialProcess } from "../lib/editorial";
import HoverShowcase from "./hover-showcase";
import ScrollEffects from "../components/scroll-effects";
import EnquiryForm from "../components/enquiry-form";
import SiteEntrance from "../components/site-entrance";
import ServiceIndex from "../components/service-index";
import BrandStrip from "../components/brand-strip";
import WorkshopImage from "../components/workshop-image";
import GoogleReviews from "../components/google-reviews";
import PaintComparison from "../components/paint-comparison";
import QuoteEstimator from "../components/quote-estimator";
import StudioHero from "../components/studio-hero";

const stages = [
  { title: "Inspect", text: "Inspection lights reveal swirls, marks and uneven reflections. The paint condition determines what comes next.", spec: "Finish assessment", photo: editorialProcess[0] },
  { title: "Correct", text: "Machine polishing can restore clarity where the paint needs correction. The finish is checked under the lights as the work progresses.", spec: "Machine polishing", photo: editorialProcess[1] },
  { title: "Protect", text: "Graphene coating adds gloss and helps protect against outdoor exposure. Clear film gives high-impact areas an extra barrier against road debris.", spec: "Graphene coating or PPF", photo: editorialProcess[2] },
];

export default function WorkshopHome() {
  return <>
    <ScrollEffects />
    <SiteEntrance />
    <StudioHero />

    <WorkshopBrands />
    <WorkshopDetails />
    <WorkshopVisit />
    <GoogleReviews />
  </>;
}

export function WorkshopBrands() {
  return <>
    <section className="approach-intro" id="approach" aria-labelledby="approach-title">
      <div className="approach-intro-heading" data-reveal>
        <p className="eyebrow">Car brands in Nepal</p>
        <h2 id="approach-title">Our approach <em>to every car.</em></h2>
      </div>
      <BrandStrip />
      <div className="approach-intro-copy">
        <p>We inspect the paint first, then choose a finish and protection suited to your car and the roads you drive.</p>
        <Link className="button" href="#booking">Start your detail</Link>
      </div>
    </section>

  </>;
}

export function WorkshopDetails() {
  return <>
    <section className="section approach" aria-labelledby="process-title">
      <div className="approach-heading">
        <p className="eyebrow">The detailing process</p>
        <h2 id="process-title">It starts<br />with the paint.</h2>
        <p>We look at what the vehicle needs before choosing a treatment.</p>
      </div>
      <HoverShowcase label="Detailing process steps" branded items={stages.map(stage => ({
        title: stage.title, src: "/images/" + stage.photo.file + ".webp", alt: stage.photo.alt,
        description: stage.text, label: stage.spec,
      }))} />
    </section>

    <section className="section service-section" id="finish">
      <p className="eyebrow">Detailing and protection</p>
      <h2>Find your finish.</h2>
      <ServiceIndex />
    </section>

    <section className="section detail-lab" id="protection" aria-labelledby="detail-lab-title">
      <p className="eyebrow">Explore detailing</p>
      <h2 id="detail-lab-title">See what changes.</h2>
      <div className="detail-tools editorial-tools"><PaintComparison /><QuoteEstimator /></div>
    </section>

    <section className="section work-section" id="work">
      <div className="section-heading">
        <div><p className="eyebrow">From the workshop</p><h2>Under the lights.</h2></div>
        <Link className="button outline" href="/gallery">Visit the gallery</Link>
      </div>
      <div className="editorial-marquee"><div className="editorial-track">
        {[false, true].map(duplicate => <ul key={String(duplicate)} aria-hidden={duplicate || undefined}>
          {editorialGallery.map(photo => <li key={photo.file}>
            <Link href="/gallery" tabIndex={duplicate ? -1 : undefined}><WorkshopImage photo={photo} sizes="(max-width: 650px) 66vw, 27vw" /><span>{photo.title}</span></Link>
          </li>)}
        </ul>)}
      </div></div>
    </section>

  </>;
}

export function WorkshopVisit() {
  return <>
    <section className="section studio-band" id="studios">
      <div><p className="eyebrow">Visit UltraShine</p><h2>Find a studio.</h2></div>
      <StudioLocations />
    </section>

    <section className="section booking-layout home-booking" id="booking">
      <div><p className="eyebrow">Appointments</p><h2>Ready for a detail?</h2><p className="intro">Tell us about your vehicle and the services you’re considering.</p><Link href="/booking">Reserve an appointment time</Link></div>
      <EnquiryForm />
    </section>
  </>;
}

export function StudioLocations({ footer = false }: { footer?: boolean }) {
  return <div className="studio-list">
        {studios.map(studio => <div key={studio.name} className="editorial-location" data-spotlight data-reveal>
          <div className="editorial-map"><iframe className="studio-map-preview" title={studio.name + (footer ? " footer map" : " studio on Google Maps")} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" src={"https://www.google.com/maps?hl=en&q=" + studio.coordinates + "&z=16&output=embed"} /><span aria-hidden="true" /></div>
          <h3>{studio.name}</h3><p className="studio-coordinates">{studio.coordinates.replace(",", "° N, ")}° E</p>
          <a href={"tel:" + studio.phone}>{studio.display}</a><a className="studio-map" href={studio.maps}>Open in Google Maps</a>
        </div>)}
      </div>;
}
