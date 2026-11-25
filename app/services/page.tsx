import ServiceIndex from "../../components/service-index";

export const metadata = { title: "Services" };

export default function Services() {
  return <section className="section interior service-section">
    <p className="eyebrow">UltraShine treatments</p>
    <h1>Detailing and protection.</h1>
    <ServiceIndex />
  </section>;
}
