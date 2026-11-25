import Link from "next/link";
import { graphenePost, studios } from "../lib/brand";
import { photos } from "../lib/photos";
import ScrollEffects from "../components/scroll-effects";
import EnquiryForm from "../components/enquiry-form";
import SiteEntrance from "../components/site-entrance";
import ServiceIndex from "../components/service-index";
import BrandStrip from "../components/brand-strip";
import WorkshopImage from "../components/workshop-image";
import GoogleReviews from "../components/google-reviews";
import PaintComparison from "../components/paint-comparison";
import ProtectionMap from "../components/protection-map";
import StudioSequence from "../components/studio-sequence";
import QuoteEstimator from "../components/quote-estimator";
import WaterBeading from "../components/water-beading";
import StudioHero from "../components/studio-hero";

const stages = [
  { title: "Inspect", text: "Inspection lights reveal swirls, marks and uneven reflections. The paint condition determines what comes next.", spec: "Finish assessment", photo: photos.bmw },
  { title: "Correct", text: "Machine polishing can restore clarity where the paint needs correction. The finish is checked under the lights as the work progresses.", spec: "Machine polishing", photo: photos.panel },
  { title: "Protect", text: "Graphene coating adds gloss and helps protect against outdoor exposure. Clear film gives high-impact areas an extra barrier against road debris.", spec: "Graphene coating or PPF", photo: photos.neta },
];

export default function Home() {
  return <>
    <ScrollEffects />
    <SiteEntrance />
    <StudioHero />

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

    <section className="section approach" aria-labelledby="process-title">
      <div className="approach-heading">
        <p className="eyebrow">The detailing process</p>
        <h2 id="process-title">It starts<br />with the paint.</h2>
        <p>We look at what the vehicle needs before choosing a treatment.</p>
      </div>
      <div className="approach-stage-window">
        <div className="approach-stages">
          {stages.map((stage, index) => <article className="stage-story" key={stage.title}>
            <div className="stage-photo">
              <WorkshopImage photo={stage.photo} sizes="(max-width: 800px) 92vw, (max-width: 1600px) 55vw, 880px" />
            </div>
            <div className="stage-copy"><p className="media-index">{String(index + 1).padStart(2, "0")} / 03</p><h3>{stage.title}</h3><p>{stage.text}</p><p className="spec-tag">{stage.spec}</p></div>
          </article>)}
        </div>
      </div>
    </section>

    <section className="section service-section" id="services">
      <p className="eyebrow">Detailing and protection</p>
      <h2>Find your finish.</h2>
      <ServiceIndex />
    </section>

    <section className="section coating-feature" data-reveal>
      <figure>
        <WorkshopImage photo={photos.neta} sizes="(max-width: 800px) 90vw, 49vw" />
        <figcaption>{photos.neta.title}</figcaption>
      </figure>
      <div>
        <p className="eyebrow">Featured treatment</p><h2>Graphene coating.</h2>
        <p>Bring out the depth of your paint and help protect it from sunlight and everyday environmental contaminants.</p>
        <div className="actions"><Link className="button" href="/services/ceramic-coating">Coating details</Link><a className="button outline" href="#protection">Try the demos</a></div>
        <a className="text-link coating-source" href={graphenePost}>Original campaign post</a>
      </div>
    </section>

    <section className="section detail-lab" id="protection" aria-labelledby="detail-lab-title">
      <p className="eyebrow">Explore detailing</p>
      <h2 id="detail-lab-title">See what changes.</h2>
      <div className="detail-tools">
        <PaintComparison />
        <WaterBeading />
      </div>
      <StudioSequence />
      <div className="detail-tools">
        <ProtectionMap />
        <QuoteEstimator />
      </div>
    </section>

    <section className="section work-section" id="work">
      <div className="section-heading">
        <div><p className="eyebrow">From the workshop</p><h2>Under the lights.</h2></div>
        <Link className="button outline" href="/gallery">Visit the gallery</Link>
      </div>
      <div className="photo-grid work-motion">
        {[photos.bmw, photos.hyundai, photos.tata].map(photo => <figure key={photo.file} data-reveal>
          <Link href="/gallery"><WorkshopImage photo={photo} sizes="(max-width: 560px) 90vw, (max-width: 800px) 45vw, 30vw" /></Link>
          <figcaption>{photo.title}</figcaption>
        </figure>)}
      </div>
    </section>

    <section className="section studio-band" id="studios">
      <div><p className="eyebrow">Visit UltraShine</p><h2>Find a studio.</h2></div>
      <div className="studio-list">
        {studios.map(studio => <div key={studio.name}><h3>{studio.name}</h3><a href={"tel:" + studio.phone}>{studio.display}</a><a className="studio-map" href={studio.maps}>Open in Google Maps</a></div>)}
      </div>
    </section>

    <section className="section booking-layout home-booking" id="booking">
      <div><p className="eyebrow">Appointments</p><h2>Ready for a detail?</h2><p className="intro">Tell us about your vehicle and the services you’re considering.</p><Link href="/booking">Reserve an appointment time</Link></div>
      <EnquiryForm />
    </section>
    <GoogleReviews />
  </>;
}
