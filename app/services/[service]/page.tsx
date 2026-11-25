import Link from "next/link";
import { notFound } from "next/navigation";
import { graphenePost } from "../../../lib/brand";
import { services } from "../../../lib/services";
import { servicePhotos } from "../../../lib/photos";
import WorkshopImage from "../../../components/workshop-image";
import WaterBeading from "../../../components/water-beading";

type Props = { params: Promise<{ service: string }> };

export function generateStaticParams() {
  return services.map(service => ({ service: service.id }));
}

export async function generateMetadata({ params }: Props) {
  const { service: id } = await params;
  const service = services.find(item => item.id === id);
  return { title: service?.name, description: service?.summary };
}

export default async function Service({ params }: Props) {
  const { service: id } = await params;
  const service = services.find(item => item.id === id);
  if (!service) notFound();
  return <section className="section interior">
    <p className="eyebrow">Our services</p><h1>{service.name}</h1>
    <p className="intro">{service.summary}</p><p>{service.detail}</p>
    <Link className="button" href={"/booking?service=" + service.id}>Book this service</Link>
    {service.id === "ceramic-coating" && <div className="actions">
      <a className="button outline" href="tel:+9779810356711">Call for a free consultation</a>
      <a className="button outline" href={graphenePost}>View UltraShine’s coating post</a>
    </div>}
    {servicePhotos[service.id].length > 0 && <div className="photo-grid service-photos">
      {servicePhotos[service.id].map(photo => <figure key={photo.file}>
        <WorkshopImage photo={photo} sizes="(max-width: 560px) 90vw, (max-width: 800px) 45vw, 30vw" />
        <figcaption>{photo.title}</figcaption>
      </figure>)}
    </div>}
    {service.id === "ceramic-coating" && <div className="coating-water-demo"><WaterBeading /></div>}
  </section>;
}
