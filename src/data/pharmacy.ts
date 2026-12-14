export interface OfferItem {
  id: string;
  title: string;
  category: "Dermocosmética" | "Solar" | "Cuidado diario" | "Infantil";
  badge: string;
  description: string;
  validUntil: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "Stethoscope"
    | "Sparkles"
    | "Pill"
    | "HeartPulse"
    | "Baby"
    | "Apple";
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
  image?: string;
}

export interface SpacePhoto {
  id: string;
  title: string;
  caption: string;
  image?: string;
}

export interface BrandItem {
  id: string;
  name: string;
  category: string;
}

export const PHARMACY_INFO = {
  name: "Farmacia Del Port",
  city: "Dénia",
  province: "Alicante",
  tagline: "Porque tu salud nos importa",
  description:
    "Porque tu salud nos importa. Atención farmacéutica cercana y personalizada en Dénia: ofertas, servicios de salud, dermocosmética y marcas de confianza.",
  address: "C/ del Marqués de Campo, 66, C, 03700 Dénia, Alicante",
  phone: "+34 966 022 036",
  phoneHref: "tel:+34966022036",
  whatsapp: "34601606157",
  email: "farmaciadelportdenia@gmail.com",
  schedule: [
    { days: "Lunes a Sábado", hours: "09:00 – 21:00" },
    { days: "Domingos", hours: "10:00 – 14:30 (hasta enero)" },
  ],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=C%2F+del+Marqu%C3%A9s+de+Campo%2C+66%2C+C%2C+03700+D%C3%A9nia%2C+Alicante",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=C%2F+del+Marqu%C3%A9s+de+Campo%2C+66%2C+03700+D%C3%A9nia%2C+Alicante&t=&z=17&ie=UTF8&iwloc=&output=embed",
  instagramUrl: "https://www.instagram.com/farmaciaelportdenia_/",
  instagramHandle: "@farmaciaelportdenia_",
  legalHolder: "Titular de Farmacia Del Port (Pendiente de completar)",
  nif: "00000000X (Pendiente)",
};

export const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Ofertas", href: "/ofertas" },
  { label: "Servicios", href: "/servicios" },
  { label: "Nuestro espacio", href: "/espacio" },
  { label: "Sobre nosotros", href: "/nosotros" },
  { label: "Marcas", href: "/marcas" },
  { label: "Contacto", href: "/contacto" },
];

export const OFFERS: OfferItem[] = [
  {
    id: "oferta-solar",
    title: "Pack Fotoprotección Facial + Corporal",
    category: "Solar",
    badge: "-20% dto.",
    description:
      "Protección solar de amplio espectro ideal para el clima de Dénia. Consulta disponibilidad de texturas en mostrador.",
    validUntil: "Hasta fin de mes",
  },
  {
    id: "oferta-dermo",
    title: "Rutina Hidratante y Antioxidante",
    category: "Dermocosmética",
    badge: "2ª ud. al 50%",
    description:
      "Selección de sérums y cremas dermatológicas con asesoramiento personalizado según tu tipo de piel.",
    validUntil: "Promoción mensual",
  },
  {
    id: "oferta-infantil",
    title: "Cuidado Diario Bebé y Mamá",
    category: "Infantil",
    badge: "-15% dto.",
    description:
      "Geles suaves, bálsamos y cremas protectoras testadas pediátricamente en formato ahorro.",
    validUntil: "Hasta fin de existencias",
  },
  {
    id: "oferta-diario",
    title: "Higiene Bucal y Cuidado Capilar",
    category: "Cuidado diario",
    badge: "Pack ahorro",
    description:
      "Promociones especiales en pastas, colutorios y tratamientos anticaída de temporada.",
    validUntil: "Promoción mensual",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "atencion",
    title: "Atención Farmacéutica",
    description:
      "Resolvemos tus dudas sobre medicación, posología e interacciones con un trato cercano y profesional.",
    iconName: "Stethoscope",
  },
  {
    id: "dermo",
    title: "Consejo en Dermocosmética",
    description:
      "Te ayudamos a elegir la rutina facial y corporal más adecuada para tu piel y época del año.",
    iconName: "Sparkles",
  },
  {
    id: "spd",
    title: "SPD (Pastillero Personalizado)",
    description:
      "Organización semanal de medicación para facilitar la adherencia al tratamiento con total seguridad.",
    iconName: "Pill",
  },
  {
    id: "tension",
    title: "Control de Tensión y Parámetros",
    description:
      "Seguimiento periódico de presión arterial y parámetros básicos de salud en nuestra zona privada.",
    iconName: "HeartPulse",
  },
  {
    id: "infantil",
    title: "Salud Infantil y Maternidad",
    description:
      "Acompañamiento en lactancia, alimentación infantil y cuidado de la piel del bebé.",
    iconName: "Baby",
  },
  {
    id: "nutricion",
    title: "Nutrición y Fitoterapia",
    description:
      "Asesoramiento en complementos alimenticios, defensas, descanso y bienestar diario.",
    iconName: "Apple",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "titular",
    name: "Nombre del Titular",
    role: "Farmacéutico Titular",
    bio: "Al frente de Farmacia Del Port, comprometido con ofrecer un consejo sanitario cercano y de confianza en Dénia.",
    initials: "FP",
  },
  {
    id: "adjunta-1",
    name: "Farmacéutica / Adjunta",
    role: "Especialista en Dermocosmética",
    bio: "Encargada del área de cuidado de la piel, rutinas faciales y fotoprotección personalizada.",
    initials: "FD",
  },
  {
    id: "tecnico-1",
    name: "Técnico en Farmacia",
    role: "Atención al Público y Encargos",
    bio: "Gestión ágil de encargos, parafarmacia y atención diaria en mostrador.",
    initials: "TF",
  },
];

export const SPACE_GALLERY: SpacePhoto[] = [
  {
    id: "fachada",
    title: "Nuestra fachada en Dénia",
    caption: "Espacio accesible y luminoso junto a la zona del puerto.",
  },
  {
    id: "mostrador",
    title: "Zona de atención farmacéutica",
    caption: "Trato cercano y privacidad para resolver cualquier consulta.",
  },
  {
    id: "dermo",
    title: "Rincón de dermocosmética",
    caption: "Selección cuidada de marcas dermatológicas y solares.",
  },
  {
    id: "infantil",
    title: "Área infantil y bienestar",
    caption: "Productos pensados para el cuidado diario de toda la familia.",
  },
];

export const BRANDS: BrandItem[] = [
  { id: "isdin", name: "ISDIN", category: "Fotoprotección y piel" },
  { id: "laroche", name: "La Roche-Posay", category: "Dermocosmética" },
  { id: "avene", name: "Eau Thermale Avène", category: "Pieles sensibles" },
  { id: "caudalie", name: "Caudalie", category: "Cosmética natural" },
  { id: "bioderma", name: "Bioderma", category: "Biología dermatológica" },
  { id: "vichy", name: "Vichy", category: "Cuidado facial y capilar" },
  { id: "martiderm", name: "MartiDerm", category: "Fórmulas dermatológicas" },
  { id: "cinfa", name: "Cinfa / Ns", category: "Salud y nutrición" },
];
