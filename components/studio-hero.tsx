import Image from "next/image";
import Link from "next/link";
import { studios } from "../lib/brand";

const beams = [-36, -23, -9, 9, 23, 36];

export default function StudioHero() {
  return <section className="hero studio-hero" aria-labelledby="hero-title">
    <div className="studio-atmosphere" aria-hidden="true">
      <div className="studio-hex" />
      <div className="studio-beams">
        {beams.map(angle => <span key={angle} style={{ rotate: angle + "deg" }} />)}
      </div>
      <div className="studio-floor" />
    </div>
    <div className="studio-photo">
      <Image src="/images/graphene-coating.webp" alt="UltraShine technicians detailing a black Toyota in the workshop" fill preload sizes="(max-width: 800px) 100vw, 76vw" />
    </div>
    <div className="hero-copy">
      <p className="eyebrow hero-eyebrow">Auto detailing · Nepal</p>
      <h1 id="hero-title" tabIndex={-1}>Deep gloss.<br /><em>Lasting care.</em></h1>
      <p className="intro">Graphene coating, paint protection film and detailing in Kuleshwor and Bhaktapur.</p>
      <div className="actions"><Link className="button" href="#booking">Start your detail</Link><Link className="button outline" href="#work">See our work</Link></div>
    </div>
    <div className="hero-footer">
      <a className="hero-locations" href="#studios">{studios.length} studios <span aria-hidden="true">/</span> Kathmandu Valley</a>
      <a className="hero-scroll" href="#approach">Explore the process</a>
    </div>
  </section>;
}
