import Link from "next/link";
import { studios } from "../../lib/brand";

export const metadata = { title: "Contact" };

export default function Contact() {
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  return <section className="section interior"><h1>Contact UltraShine</h1>
    <p className="intro">Tell us about your vehicle and the finish you’re after.</p>
    <div className="studio-list">{studios.map(studio => <div key={studio.name}><h2>{studio.name}</h2><a href={"tel:" + studio.phone}>{studio.display}</a></div>)}</div>
    <div className="actions">
      {whatsapp && /^\d{7,15}$/.test(whatsapp) && <a className="button outline" href={"https://wa.me/" + whatsapp}>WhatsApp</a>}
      {email && <a className="button outline" href={"mailto:" + email}>Email us</a>}
      <Link className="button" href="/booking">Book a detail</Link>
    </div>
  </section>;
}
