export type CategoryName =
  | "Climatisation"
  | "Lave-linge"
  | "Réfrigération"
  | "Cuisine"
  | "TV & Image"
  | "Petit électroménager";

export type Product = {
  slug: string;
  name: string;
  category: CategoryName;
  brand: string;
  image: string;
  images: string[];
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  description: string;
  specs: { label: string; value: string }[];
  inStock: boolean;
};

export const CATEGORY_IMAGE: Record<CategoryName, string> = {
  Climatisation: "/products/clim.jpg",
  "Lave-linge": "/products/lave.jpg",
  Réfrigération: "/products/hero.jpg",
  Cuisine: "/products/cuisine.jpg",
  "TV & Image": "/products/tv.jpg",
  "Petit électroménager": "/products/cuisine.jpg",
};

export const CATEGORIES: { name: CategoryName; slug: string; blurb: string }[] = [
  { name: "Climatisation", slug: "climatisation", blurb: "Climatiseurs inverter" },
  { name: "Lave-linge", slug: "lave-linge", blurb: "Lavage & séchage" },
  { name: "Réfrigération", slug: "refrigeration", blurb: "Froid & conservation" },
  { name: "Cuisine", slug: "cuisine", blurb: "Cuisson & four" },
  { name: "TV & Image", slug: "tv-image", blurb: "Smart TV & écrans" },
  {
    name: "Petit électroménager",
    slug: "petit-electromenager",
    blurb: "Au quotidien",
  },
];

export function categoryBySlug(slug: string): CategoryName | undefined {
  return CATEGORIES.find((c) => c.slug === slug)?.name;
}

export function slugForCategory(name: CategoryName): string {
  return CATEGORIES.find((c) => c.name === name)?.slug ?? "";
}

export function formatDA(n: number): string {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " DA";
}

type Seed = Omit<Product, "image" | "images"> & {
  image?: string;
  images?: string[];
};

const SEED: Seed[] = [
  {
    slug: "climatiseur-inverter-12000-btu",
    name: "Climatiseur Inverter 12000 BTU — Classe A++",
    category: "Climatisation",
    brand: "Cobra",
    price: 89900,
    oldPrice: 119900,
    rating: 4.8,
    reviews: 214,
    badge: "Best-seller",
    description:
      "Climatiseur split mural à technologie inverter : refroidissement rapide, fonctionnement silencieux et faible consommation. Idéal pour une pièce de 20 à 25 m².",
    specs: [
      { label: "Puissance", value: "12000 BTU" },
      { label: "Type", value: "Split mural inverter" },
      { label: "Classe énergétique", value: "A++" },
      { label: "Surface conseillée", value: "20–25 m²" },
    ],
    inStock: true,
  },
  {
    slug: "climatiseur-inverter-18000-btu",
    name: "Climatiseur Inverter 18000 BTU — Chaud / Froid",
    category: "Climatisation",
    brand: "Condor",
    price: 124900,
    oldPrice: 149900,
    rating: 4.7,
    reviews: 143,
    description:
      "Réversible chaud et froid pour un confort toute l'année. Compresseur inverter durable et filtre antibactérien.",
    specs: [
      { label: "Puissance", value: "18000 BTU" },
      { label: "Mode", value: "Chaud / Froid" },
      { label: "Classe énergétique", value: "A+" },
      { label: "Surface conseillée", value: "30–40 m²" },
    ],
    inStock: true,
  },
  {
    slug: "climatiseur-9000-btu",
    name: "Climatiseur 9000 BTU — Compact",
    category: "Climatisation",
    brand: "Iris",
    price: 69900,
    oldPrice: 79900,
    rating: 4.6,
    reviews: 98,
    description:
      "Solution compacte et économique pour chambres et petits bureaux. Installation simple et entretien facile.",
    specs: [
      { label: "Puissance", value: "9000 BTU" },
      { label: "Type", value: "Split mural" },
      { label: "Classe énergétique", value: "A" },
      { label: "Surface conseillée", value: "12–18 m²" },
    ],
    inStock: true,
  },
  {
    slug: "lave-linge-frontal-8kg-inverter",
    name: "Lave-linge frontal 8 kg — Inverter silencieux",
    category: "Lave-linge",
    brand: "Beko",
    price: 64500,
    oldPrice: 74900,
    rating: 4.9,
    reviews: 168,
    badge: "Best-seller",
    description:
      "Moteur inverter silencieux et durable, 15 programmes de lavage et essorage jusqu'à 1200 tr/min.",
    specs: [
      { label: "Capacité", value: "8 kg" },
      { label: "Essorage", value: "1200 tr/min" },
      { label: "Programmes", value: "15" },
      { label: "Classe énergétique", value: "A+++" },
    ],
    inStock: true,
  },
  {
    slug: "lave-linge-10kg",
    name: "Lave-linge frontal 10,5 kg — EcoBubble",
    category: "Lave-linge",
    brand: "Samsung",
    price: 84900,
    oldPrice: 99000,
    rating: 4.7,
    reviews: 77,
    description:
      "Grande capacité pour les familles, technologie bulles pour un lavage en profondeur même à basse température.",
    specs: [
      { label: "Capacité", value: "10,5 kg" },
      { label: "Essorage", value: "1400 tr/min" },
      { label: "Programmes", value: "12" },
      { label: "Classe énergétique", value: "A+++" },
    ],
    inStock: true,
  },
  {
    slug: "lave-linge-semi-auto-7kg",
    name: "Lave-linge semi-automatique 7 kg",
    category: "Lave-linge",
    brand: "Condor",
    price: 32900,
    oldPrice: 38000,
    rating: 4.5,
    reviews: 210,
    badge: "Promo",
    description:
      "Deux cuves, lavage et essorage séparés. Robuste, économique et facile à utiliser.",
    specs: [
      { label: "Capacité", value: "7 kg" },
      { label: "Type", value: "Semi-automatique" },
      { label: "Cuves", value: "Double" },
      { label: "Garantie", value: "2 ans" },
    ],
    inStock: true,
  },
  {
    slug: "refrigerateur-combine-350l-no-frost",
    name: "Réfrigérateur combiné 350 L — No Frost",
    category: "Réfrigération",
    brand: "LG",
    price: 109900,
    oldPrice: 129900,
    rating: 4.8,
    reviews: 121,
    description:
      "Technologie No Frost sans givre, froid réparti uniformément et grande capacité de conservation.",
    specs: [
      { label: "Capacité", value: "350 L" },
      { label: "Type", value: "Combiné" },
      { label: "Froid", value: "No Frost" },
      { label: "Classe énergétique", value: "A+" },
    ],
    inStock: true,
  },
  {
    slug: "refrigerateur-side-by-side-550l",
    name: "Réfrigérateur Side-by-Side 550 L",
    category: "Réfrigération",
    brand: "Samsung",
    price: 219900,
    oldPrice: 259000,
    rating: 4.9,
    reviews: 64,
    badge: "Premium",
    description:
      "Format américain spacieux avec distributeur d'eau, froid ventilé et écran de contrôle tactile.",
    specs: [
      { label: "Capacité", value: "550 L" },
      { label: "Type", value: "Side-by-Side" },
      { label: "Distributeur", value: "Eau & glaçons" },
      { label: "Classe énergétique", value: "A++" },
    ],
    inStock: true,
  },
  {
    slug: "congelateur-armoire-200l",
    name: "Congélateur armoire 200 L",
    category: "Réfrigération",
    brand: "Brandt",
    price: 74900,
    oldPrice: 84900,
    rating: 4.6,
    reviews: 53,
    description:
      "Grande capacité de congélation, 6 tiroirs transparents et alarme de température.",
    specs: [
      { label: "Capacité", value: "200 L" },
      { label: "Tiroirs", value: "6" },
      { label: "Autonomie", value: "20 h" },
      { label: "Classe énergétique", value: "A+" },
    ],
    inStock: false,
  },
  {
    slug: "cuisiniere-4-feux-four",
    name: "Cuisinière 4 feux avec four — Allumage auto",
    category: "Cuisine",
    brand: "Brandt",
    price: 52000,
    oldPrice: 61000,
    rating: 4.8,
    reviews: 131,
    description:
      "Quatre brûleurs gaz, four spacieux avec gril et allumage automatique. Sécurité thermocouple.",
    specs: [
      { label: "Foyers", value: "4 gaz" },
      { label: "Four", value: "Gaz + gril" },
      { label: "Allumage", value: "Automatique" },
      { label: "Sécurité", value: "Thermocouple" },
    ],
    inStock: true,
  },
  {
    slug: "four-encastrable-70l",
    name: "Four encastrable 70 L — Multifonction",
    category: "Cuisine",
    brand: "Bosch",
    price: 44900,
    oldPrice: 52000,
    rating: 4.7,
    reviews: 89,
    description:
      "Four électrique multifonction avec chaleur tournante, nettoyage facile et minuterie électronique.",
    specs: [
      { label: "Volume", value: "70 L" },
      { label: "Type", value: "Électrique" },
      { label: "Fonctions", value: "8" },
      { label: "Classe énergétique", value: "A" },
    ],
    inStock: true,
  },
  {
    slug: "hotte-aspirante-90cm",
    name: "Hotte aspirante 90 cm — Inox",
    category: "Cuisine",
    brand: "Beko",
    price: 21900,
    oldPrice: 26000,
    rating: 4.5,
    reviews: 72,
    description:
      "Aspiration puissante, 3 vitesses et éclairage LED. Finition inox élégante.",
    specs: [
      { label: "Largeur", value: "90 cm" },
      { label: "Débit", value: "600 m³/h" },
      { label: "Vitesses", value: "3" },
      { label: "Éclairage", value: "LED" },
    ],
    inStock: true,
  },
  {
    slug: "smart-tv-4k-55",
    name: 'Smart TV 4K UHD 55" — HDR10',
    category: "TV & Image",
    brand: "Hisense",
    price: 79900,
    oldPrice: 94900,
    rating: 4.7,
    reviews: 96,
    badge: "Nouveau",
    description:
      "Dalle 4K UHD avec HDR10, système Smart TV fluide et son immersif. Idéale pour le salon.",
    specs: [
      { label: "Diagonale", value: '55" (139 cm)' },
      { label: "Résolution", value: "4K UHD" },
      { label: "HDR", value: "HDR10" },
      { label: "Système", value: "Smart TV" },
    ],
    inStock: true,
  },
  {
    slug: "smart-tv-4k-65",
    name: 'Smart TV 4K 65" — Cadre fin',
    category: "TV & Image",
    brand: "TCL",
    price: 119900,
    oldPrice: 139000,
    rating: 4.8,
    reviews: 58,
    description:
      "Grand écran 65 pouces au design sans bord, idéal pour une expérience cinéma à la maison.",
    specs: [
      { label: "Diagonale", value: '65" (164 cm)' },
      { label: "Résolution", value: "4K UHD" },
      { label: "HDR", value: "Dolby Vision" },
      { label: "Système", value: "Google TV" },
    ],
    inStock: true,
  },
  {
    slug: "tv-led-hd-32",
    name: 'TV LED HD 32" — Compacte',
    category: "TV & Image",
    brand: "Condor",
    price: 24900,
    oldPrice: 29900,
    rating: 4.4,
    reviews: 304,
    badge: "Best-seller",
    description:
      "Téléviseur LED HD parfait pour la chambre ou la cuisine. Connectique complète HDMI / USB.",
    specs: [
      { label: "Diagonale", value: '32" (81 cm)' },
      { label: "Résolution", value: "HD 1366×768" },
      { label: "Connectique", value: "2 HDMI · USB" },
      { label: "Garantie", value: "2 ans" },
    ],
    inStock: true,
  },
  {
    slug: "micro-ondes-25l",
    name: "Micro-ondes 25 L — Gril",
    category: "Petit électroménager",
    brand: "Samsung",
    price: 16900,
    oldPrice: 19900,
    rating: 4.5,
    reviews: 188,
    description:
      "Micro-ondes avec fonction gril, 6 niveaux de puissance et minuterie. Capacité familiale 25 L.",
    specs: [
      { label: "Capacité", value: "25 L" },
      { label: "Puissance", value: "900 W" },
      { label: "Fonction", value: "Micro-ondes + gril" },
      { label: "Niveaux", value: "6" },
    ],
    inStock: true,
  },
  {
    slug: "robot-patissier-1000w",
    name: "Robot pâtissier 1000 W — Bol 5 L",
    category: "Petit électroménager",
    brand: "Brandt",
    price: 18900,
    oldPrice: 22900,
    rating: 4.6,
    reviews: 140,
    description:
      "Robot pâtissier puissant avec bol inox 5 L, 3 accessoires et 8 vitesses. Pour pâtisseries réussies.",
    specs: [
      { label: "Puissance", value: "1000 W" },
      { label: "Bol", value: "5 L inox" },
      { label: "Vitesses", value: "8" },
      { label: "Accessoires", value: "Fouet · crochet · batteur" },
    ],
    inStock: true,
  },
];

// Stand-in showroom photos used to fill product galleries until real
// per-product angles are added. Replace a product's `images: [...]` in the
// seed with its own photos and these fallbacks are skipped.
const GALLERY_FILL = [
  "/products/hero.jpg",
  "/products/cuisine.jpg",
  "/products/clim.jpg",
  "/products/lave.jpg",
  "/products/tv.jpg",
];

export const PRODUCTS: Product[] = SEED.map((s) => {
  const image = s.image ?? CATEGORY_IMAGE[s.category];
  const images =
    s.images && s.images.length > 0
      ? s.images
      : [image, ...GALLERY_FILL.filter((g) => g !== image)].slice(0, 3);
  return { ...s, image, images };
});

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function relatedProducts(product: Product, limit = 4): Product[] {
  return PRODUCTS.filter(
    (p) => p.category === product.category && p.slug !== product.slug
  ).slice(0, limit);
}

export const FEATURED: Product[] = PRODUCTS.filter((p) => p.badge).slice(0, 8);
