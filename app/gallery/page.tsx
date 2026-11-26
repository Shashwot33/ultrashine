import GalleryShowcase from "../../components/gallery-showcase";

export const metadata = { title: "Gallery" };

export default function Gallery() {
  return <section className="section interior editorial-gallery-page">
    <p className="eyebrow">UltraShine Nepal</p>
    <h1>Under the lights.</h1>
    <p>AI-generated studies of paint, reflections and finish.</p>
    <GalleryShowcase />
  </section>;
}
