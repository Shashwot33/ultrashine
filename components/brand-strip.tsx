import Image from "next/image";

const brands = [
  ["Toyota", "toyota"],
  ["Hyundai", "hyundai"],
  ["Kia", "kia"],
  ["Suzuki", "suzuki"],
  ["Tata Motors", "tata"],
  ["MG", "mg"],
  ["Nissan", "nissan"],
  ["Ford", "ford"],
] as const;

export default function BrandStrip() {
  return <div className="brand-strip" aria-label="Car brands available in Nepal">
    <div className="brand-window">
      <div className="brand-track">
        {[false, true].map(duplicate => <ul key={String(duplicate)} className="brand-group" aria-hidden={duplicate || undefined}>
          {brands.map(([name, file]) => <li key={file}>
            <Image src={"/brands/" + file + ".svg"} alt={name} width={72} height={72} unoptimized />
          </li>)}
        </ul>)}
      </div>
    </div>
  </div>;
}
