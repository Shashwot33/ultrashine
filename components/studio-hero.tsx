import Image from "next/image";
import Link from "next/link";
import { studios } from "../lib/brand";
import { services } from "../lib/services";

export default function StudioHero() {
  return <div className="home-opening">
    <section className="hero studio-hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">Detailing &amp; paint protection</p>
        <h1 id="hero-title" tabIndex={-1}>A better finish.<br /><em>Built to last.</em></h1>
        <p className="intro">Graphene coating, paint protection film and detailing in Kuleshwor and Bhaktapur.</p>
        <div className="actions"><Link className="button" href="#booking">Book a detail <span aria-hidden="true">↗</span></Link><Link className="hero-service-link" href="#services">Explore services <span aria-hidden="true">↓</span></Link></div>
      </div>
      <figure className="studio-photo">
        <Image src="/images/graphene-coating.webp" alt="UltraShine technicians detailing a black Toyota in the workshop" fill preload sizes="(max-width: 800px) 94vw, 55vw" />
        <figcaption><span>Inside the UltraShine workshop</span><a href="#studios">{studios.length} studios in Kathmandu Valley ↗</a></figcaption>
      </figure>
    </section>
    <nav className="home-service-links" aria-label="Detailing services">
      {services.map(service => <Link key={service.id} href={"/services/" + service.id}>
        {service.name}<span aria-hidden="true">↗</span>
      </Link>)}
    </nav>
  </div>;
}
