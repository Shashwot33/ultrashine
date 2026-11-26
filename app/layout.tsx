import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/space-grotesk/latin-700.css";
import "@fontsource-variable/inter";
import "lenis/dist/lenis.css";
import { facebook, studios } from "../lib/brand";
import { services } from "../lib/services";
import SmoothScroll from "../components/smooth-scroll";
import { signOut } from "./login/actions";
import { requiresSiteAccess } from "../lib/site-access";
import "./globals.css";
import "./editorial.css";

export const metadata: Metadata = {
  title: { default: "UltraShine Nepal | Auto Detailing & Accessories", template: "%s | UltraShine Nepal" },
  description: "Auto detailing, graphene coating and paint protection from UltraShine in Kuleshwor and Bhaktapur.",
};

function Wordmark() {
  return <Link className="wordmark" href="/" aria-label="UltraShine Nepal home">
    <span className="wordmark-type" aria-hidden="true">Ultra<span>Shine</span></span>
    <span className="wordmark-caption" aria-hidden="true">Auto detailing</span>
  </Link>;
}

const navigation = [
  ["Approach", "/#approach"],
  ["Services", "/#services"],
  ["Our work", "/#work"],
  ["Studios", "/#studios"],
  ["Reviews", "/#reviews"],
] as const;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <header className="site-header" id="top">
      <Wordmark />
      <nav aria-label="Main navigation">
        {navigation.map(([label, href], index) => <Link key={href} href={href}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{label}</Link>)}
      </nav>
      <Link className="button compact" href="/booking">Book a detail</Link>
    </header>
    <main id="main">{children}</main>
    <SmoothScroll />
    <footer className="site-footer">
      <div><Wordmark /><p>Auto detailing &amp; accessories in Nepal.</p></div>
      <div><h2>Services</h2>{services.map(service => <Link key={service.id} href={"/services/" + service.id}>{service.name}</Link>)}</div>
      <div><h2>Studios</h2>{studios.map(studio => <a key={studio.name} href={"tel:" + studio.phone}>{studio.name} · {studio.display}</a>)}</div>
      <div><h2>Connect</h2><Link href="/contact">Contact</Link><Link href="/#reviews">Reviews</Link><a href={facebook}>Facebook</a>{requiresSiteAccess() && <form action={signOut}><button className="slide-signout" type="submit">Sign out</button></form>}</div>
      <a className="footer-top" href="#top">Back to top</a>
    </footer>
  </body></html>;
}
