export const stages = [
  { name: "Inspect", heading: ["Precision", "under light."], detail: "A directional inspection light reveals swirls, marks and variations in the paint." },
  { name: "Correct", heading: ["Refine every", "reflection."], detail: "A measured polishing process levels visible defects and sharpens the finish." },
  { name: "Protect", heading: ["Preserve", "the finish."], detail: "Choose graphene ceramic coating or paint protection film based on the finish and coverage you need." },
] as const;

export const suites = [
  { name: "10H Graphene Ceramic Coating", photo: "graphene", alt: "A technician applying ceramic coating to a glossy black hood", detail: "Gloss enhancement and environmental protection for paint prepared under inspection lights.", spec: "Gloss finish · Exterior paint" },
  { name: "Paint Protection Film", photo: "film", alt: "A technician fitting clear paint protection film on a graphite fender", detail: "Clear film for exposed surfaces, with coverage planned around how you use the vehicle.", spec: "Full front or full body" },
  { name: "Multi-Stage Paint Correction", photo: "polish", alt: "An orbital polisher working on red paint", detail: "Machine polishing tailored to the paint’s condition, with inspection between passes.", spec: "Machine polishing · Paint assessment" },
  { name: "Interior Atelier Detail", photo: "interior", alt: "Dark sports coupe cockpit with leather and brushed-metal trim", detail: "Material-specific cleaning and care for leather, fabric, trim and touchpoints.", spec: "Cabin · Material-specific care" },
  { name: "Wheel & Caliper Care", photo: "wheel", alt: "A graphite alloy wheel and brake caliper under studio lighting", detail: "Detailed cleaning of wheels and calipers, with protective coatings assessed for compatible finishes.", spec: "Wheels · Brake calipers" },
  { name: "Stealth Satin PPF", photo: "satin", alt: "Close-up of a graphite coupe in a satin finish", detail: "Satin film for a softer reflection and discreet protection across the exterior.", spec: "Satin finish · Full body" },
] as const;

export const marques = [
  ["Porsche", "porsche"], ["McLaren", "mclaren"], ["Ferrari", "ferrari"], ["Lamborghini", "lamborghini"],
  ["Aston Martin", "astonmartin"], ["Mercedes-AMG", "amg"], ["Audi RS", "audi"], ["Rolls-Royce", "rollsroyce"],
] as const;
