export const photos = {
  neta: { file: "neta-workshop", title: "Detailing a Neta in the studio", alt: "UltraShine technicians wiping the hood and front quarter of a gray Neta", width: 1280, height: 720 },
  roof: { file: "roof-care", title: "Working around the roof rails", alt: "A technician wiping around a roof rail with a green microfiber cloth", width: 1152, height: 1440 },
  mirror: { file: "mirror-care", title: "Detailing the mirror housing", alt: "A technician working along the edge of a white side mirror", width: 1152, height: 1440 },
  roofPolishing: { file: "roof-polishing", title: "Machine-polishing the roof", alt: "An UltraShine technician machine-polishing a white roof panel", width: 1152, height: 1440 },
  bmw: { file: "bmw-finish", title: "BMW under the inspection lights", alt: "White workshop light strips reflected across a glossy black BMW", width: 1280, height: 1600 },
  hyundai: { file: "hyundai-finish", title: "Hyundai paint finish", alt: "Bright inspection lights reflected in the hood of a white Hyundai", width: 1440, height: 1080 },
  panel: { file: "panel-polishing", title: "Polishing a silver panel", alt: "A machine polisher working on a silver rear quarter panel", width: 1280, height: 1600 },
  redPolishing: { file: "red-polishing", title: "Paint correction in progress", alt: "A polisher working below the side mirror of a red vehicle", width: 1280, height: 1600 },
  tata: { file: "tata-finish", title: "Tata hood under studio lights", alt: "Parallel lights reflected in a red hood above the Tata badge", width: 1280, height: 1600 },
  coating: { file: "coating-campaign", title: "UltraShine graphene coating campaign", alt: "UltraShine graphene coating artwork with a white SUV", width: 1280, height: 1280 },
  rain: { file: "rain-campaign", title: "Paint protection campaign", alt: "UltraShine campaign artwork about protecting paint from acid rain", width: 1280, height: 1280 },
} as const;

export const galleryPhotos = [photos.neta, photos.bmw, photos.hyundai, photos.redPolishing, photos.tata, photos.roofPolishing, photos.panel, photos.mirror, photos.roof];

export const servicePhotos = {
  "paint-correction": [photos.redPolishing, photos.panel],
  "ceramic-coating": [photos.neta, photos.coating, photos.rain],
  "paint-protection-film": [photos.hyundai],
  "interior-detailing": [],
  "express-wash": [],
  "full-wash": [],
  "wash-and-detail": [],
} as const;
