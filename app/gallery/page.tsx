import { facebook } from "../../lib/brand";
import GalleryShowcase from "../../components/gallery-showcase";

export const metadata = { title: "Gallery" };

export default function Gallery() {
  return <section className="section interior">
    <p className="eyebrow">UltraShine Nepal</p>
    <h1>From the workshop.</h1>
    <GalleryShowcase />
    <a className="button outline" href={facebook + "/photos"}>More photos on Facebook</a>
  </section>;
}
