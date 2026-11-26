const editorial = (file: string, title: string, alt: string) => ({
  file: "editorial/" + file, title, alt, width: 760, height: 500,
});

export const editorialGallery = [
  editorial("silver", "Silver coupe under red lights", "Silver sports coupe in a dark studio with red light strips"),
  editorial("bronze", "Wheel and brake detail", "Close-up of a performance wheel and brake in a charcoal garage"),
  editorial("suv", "Black SUV in the wash bay", "Front of a black SUV in a dark wash bay"),
  editorial("burgundy", "Burgundy coupe in profile", "Burgundy vintage coupe against a black studio background"),
];

export const editorialProcess = [
  editorial("inspect", "Inspection lights", "A technician aiming an inspection light at graphite paint"),
  editorial("correct", "Machine polishing", "Machine polisher buffing a silver metallic door"),
  editorial("protect", "Coating application", "A gloved technician applying coating to a burgundy paint panel"),
];

export const comparisonPhoto = editorial("comparison", "Paint inspection", "Dark blue paint under a single inspection light");
