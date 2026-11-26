import Image from "next/image";
import Link from "next/link";
import { facebook, studios } from "../lib/brand";
import { services } from "../lib/services";
import { requiresSiteAccess } from "../lib/site-access";
import ScrollEffects from "../components/scroll-effects";
import SiteEntrance from "../components/site-entrance";
import GoogleReviews from "../components/google-reviews";
import { StudioLocations, WorkshopBrands, WorkshopDetails, WorkshopVisit } from "../components/workshop-home";
import HomeNavigation from "../components/home-navigation";
import HoverShowcase from "../components/hover-showcase";
import "./reference-home.css";

const cards = [
  { service: services[1], image: "coating", alt: "Applying graphene coating with a suede pad" },
  { service: services[2], image: "film", alt: "Applying clear paint protection film with a squeegee" },
  { service: services[0], image: "correction", alt: "Machine polishing a red paint panel" },
  { service: services[3], image: "interior", alt: "Using a detailing brush on dashboard vents" },
];

const washOptions = [
  { service: services[4], benefits: ["Exterior wash", "Wheel-face rinse", "Hand dry"] },
  { service: services[5], benefits: ["Exterior and wheel cleaning", "Cabin vacuum", "Interior glass cleaning"] },
  { service: services[6], benefits: ["Full-service wash", "Cabin surface wipe-down", "Exterior trim care"] },
];

const washMenu = [
  { service: services[4], image: "editorial/suv", alt: "A dark SUV in a wash bay" },
  { service: services[5], image: "treatments/wash", alt: "A technician rinsing foam from an SUV" },
  { service: services[3], image: "treatments/interior", alt: "A detailing brush cleaning a dashboard vent" },
  { service: services[6], image: "treatments/correction", alt: "A technician refining a painted panel" },
  { service: services[1], image: "treatments/coating", alt: "Coating being applied to a painted panel" },
];
export default function Home() {
  const configuredWhatsApp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const publicWhatsApp = /^\d{7,15}$/.test(configuredWhatsApp) ? configuredWhatsApp : "";
  return <div className="ref-home" id="home">
    <ScrollEffects />
    <SiteEntrance />
    <HomeNavigation showSignOut={requiresSiteAccess()} />

    <section className="ref-hero" aria-labelledby="hero-title">
      <h1 className="ref-sr" id="hero-title" tabIndex={-1}>UltraShine Nepal</h1>
      <div className="ref-hero-logo" aria-hidden="true">
        <Image src="/images/editorial/ultrashine-mark.webp" alt="" width={934} height={350} preload />
      </div>
    </section>

    <section className="ref-section" id="services" aria-labelledby="ref-services-title">
      <h2 id="ref-services-title" className="ref-cards-title" data-reveal>Expert Car Detailing: From Luxury Brands to Your Everyday Ride in Nepal</h2>
      <div className="ref-service-cards">
        {cards.map(({ service, image, alt }) => <article key={service.id} data-reveal>
          <Image src={"/images/treatments/" + image + ".webp"} alt={alt} fill sizes="(max-width: 650px) 48vw, 24vw" />
          <Link className="ref-card-book" href={"/booking?service=" + service.id} aria-label={"Book " + service.name}>Book Now</Link>
          <div className="ref-card-copy"><h3><Link href={"/services/" + service.id}>{service.name}</Link></h3><p>{service.detail}</p></div>
        </article>)}
      </div>
    </section>

    <section className="ref-section ref-wash" id="washing" aria-labelledby="ref-wash-title">
      <div data-reveal>
        <h2 id="ref-wash-title">Professional Washing and Car Cleaning</h2>
        <p>Visit the UltraShine Washing Center for an exterior wash, a cabin refresh, or extra attention to wheels and trim.</p>
        <ul className="ref-checks">
          <li>Express exterior washing</li><li>Full-service wash and cabin vacuum</li>
          <li>Interior detailing</li><li>Paint correction and protection</li>
        </ul>
      </div>
      <Image src="/images/treatments/wash.webp" alt="AI illustration of an UltraShine technician rinsing foam from an SUV" width={1350} height={900} sizes="(max-width: 650px) 94vw, 48vw" />
    </section>

    <section className="ref-section ref-service-menu" aria-labelledby="ref-menu-title">
      <h2 id="ref-menu-title" data-reveal>Services we provide</h2>
      <p>Explore the wash and detailing services available for your vehicle.</p>
      <HoverShowcase label="Wash and detailing services" action="Book this service ↗" items={washMenu.map(({ service, image, alt }) => ({
        title: service.name, src: "/images/" + image + ".webp", alt,
        description: service.detail, href: "/booking?service=" + service.id,
      }))} />
      <dl className="ref-stats">
        <div><dt>{studios.length}</dt><dd>Studios in Kathmandu Valley</dd></div>
        <div><dt>{washOptions.length}</dt><dd>Wash packages</dd></div>
        <div><dt>{cards.length}</dt><dd>Detailing treatments</dd></div>
      </dl>
    </section>

    <section className="ref-section ref-packages" id="packages" aria-labelledby="ref-packages-title">
      <h2 id="ref-packages-title">Choose Your Package</h2>
      <div className="ref-package-grid">
        {washOptions.map(({ service, benefits }) => <article key={service.id} data-reveal data-spotlight>
          <h3>{service.name}</h3><p>{service.summary}</p>
          <ul className="ref-checks">{benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul>
          <Link className="ref-button" href={"/booking?service=" + service.id}>Book This Wash</Link>
        </article>)}
      </div>
    </section>

    <WorkshopBrands />
    <WorkshopDetails />
    <WorkshopVisit />

    <GoogleReviews title="Our happy clients" />

    <footer className="ref-footer renewed-footer">
      <div className="footer-identity">
        <Link href="/" aria-label="UltraShine home"><Image src="/images/editorial/ultrashine-mark.webp" alt="UltraShine Auto Detailing" width={240} height={90} /></Link>
        <div className="footer-socials">
          <a href={facebook}>Facebook ↗</a>
          <a href={process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/explore/search/keyword/?q=UltraShine%20Nepal"}>{process.env.NEXT_PUBLIC_INSTAGRAM_URL ? "Instagram" : "Find on Instagram"} ↗</a>
          <a href={"https://wa.me/" + (publicWhatsApp || studios[0].phone.slice(1))}>WhatsApp ↗</a>
        </div>
      </div>
      <div className="footer-locations"><h2>Find a studio</h2><StudioLocations footer /></div>
      <div className="footer-utility"><Link href="/booking">Book an appointment ↗</Link><Link href="/contact">Contact UltraShine ↗</Link><a href="#home">Back to top ↑</a></div>
    </footer>
  </div>;
}
