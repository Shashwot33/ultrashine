import Image from "next/image";
type WorkshopPhoto = { file: string; title: string; alt: string; width: number; height: number };

export default function WorkshopImage({ photo, sizes }: { photo: WorkshopPhoto; sizes: string }) {
  return <Image className="workshop-image" src={"/images/" + photo.file + ".webp"} alt={photo.alt} width={photo.width} height={photo.height} sizes={sizes} />;
}
