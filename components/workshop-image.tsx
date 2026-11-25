import Image from "next/image";
import type { photos } from "../lib/photos";

export default function WorkshopImage({ photo, sizes }: { photo: typeof photos[keyof typeof photos]; sizes: string }) {
  return <Image className="workshop-image" src={"/images/" + photo.file + ".webp"} alt={photo.alt} width={photo.width} height={photo.height} sizes={sizes} />;
}
