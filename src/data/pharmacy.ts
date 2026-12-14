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
  category:
    | "Dermocosmética"
    | "Solares y Natural"
    | "Infantil"
    | "Dental y Bienestar";
  subtitle: string;
  monogram: string;
  accentColor: string;
  logo: string;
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
  legalHolder: "Ldo. J. Ignacio Catalá Marrades (Col. 10495)",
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
    name: "Don Ignacio",
    role: "Farmacéutico Titular",
    bio: "Al frente de Farmacia Del Port, comprometido con ofrecer un consejo sanitario cercano y de confianza en Dénia.",
    initials: "DI",
    image: "/images/equipo/titular-ignacio-catala.jpeg",
  },
  {
    id: "ivan-manca",
    name: "Iván Manca",
    role: "Farmacéutico Adjunto",
    bio: "Atención farmacéutica personalizada, asesoramiento en medicamentos, ortopedia e infantil.",
    initials: "IM",
    image: "/images/equipo/equipo-miembro-5.jpeg",
  },
  {
    id: "manu",
    name: "Manu",
    role: "Gestión y Administración",
    bio: "Encargada de la gestión diaria, administración y coordinación para que todo funcione a la perfección en la farmacia.",
    initials: "MA",
    image: "/images/equipo/equipo-manu.jpeg",
  },
  {
    id: "carolina-durva",
    name: "Carolina Durvá",
    role: "Técnico en Farmacia",
    bio: "Dispensación, consejo farmacéutico cercano y atención diaria en mostrador.",
    initials: "CD",
    image: "/images/equipo/equipo-miembro-4.jpeg",
  },
  {
    id: "andrea-molto",
    name: "Andrea Moltó",
    role: "Técnico en Farmacia",
    bio: "Asesoramiento cercano en mostrador, dermocosmética y cuidado diario del paciente.",
    initials: "AM",
    image: "/images/equipo/equipo-miembro-3.jpeg",
  },
  {
    id: "maria-palomares",
    name: "María Palomares",
    role: "Técnico en Farmacia",
    bio: "Atención al público, nutrición, bienestar y preparación de encargos para recoger en farmacia.",
    initials: "MP",
    image: "/images/equipo/equipo-maria-palomares.jpg",
  },
];

export const SPACE_GALLERY: SpacePhoto[] = [
  {
    id: "fachada-principal",
    title: "Entrada principal · C/ del Marqués de Campo",
    caption:
      "Nuestra fachada principal en pleno centro de Dénia, amplia y luminosa.",
    image: "/images/espacio/fachada-marques-de-campo.jpeg",
  },
  {
    id: "entrada-directa",
    title: "Acceso directo desde Marqués de Campo",
    caption: "Puerta automática accesible con el logotipo del port · farmàcia.",
    image: "/images/espacio/entrada-principal.jpeg",
  },
  {
    id: "segunda-entrada",
    title: "Segunda entrada · Acceso rápido",
    caption:
      "Segunda puerta con zona reservada para usuarios de la farmacia (máx. 15 min).",
    image: "/images/espacio/segunda-entrada-calle.jpeg",
  },
  {
    id: "segunda-entrada-cruz",
    title: "Puerta trasera y cruz luminosa",
    caption: "Acceso cómodo desde la calle paralela para recogida rápida.",
    image: "/images/espacio/segunda-entrada-cruz.jpeg",
  },
  {
    id: "neon-muro",
    title: "Rincón Farmacia Del Port",
    caption: "Nuestro icónico muro vegetal con el rótulo luminoso de la farmacia.",
    image: "/images/espacio/neon-farmacia-del-port.jpeg",
  },
  {
    id: "escaparate",
    title: "Escaparate y placa de titularidad",
    caption: "Escaparate de temporada junto a la placa oficial de la farmacia.",
    image: "/images/espacio/escaparate-placa-titular.jpeg",
  },
  {
    id: "dermocosmetica",
    title: "Zona de Dermocosmética",
    caption:
      "Tratamientos faciales y corporales con firmas líderes como SkinCeuticals e ISDIN.",
    image: "/images/espacio/dermocosmetica-skinceuticals.jpeg",
  },
  {
    id: "ortopedia-infantil",
    title: "Ortopedia e Infantil",
    caption:
      "Todo para el cuidado del bebé, alimentación infantil, puericultura y ortopedia.",
    image: "/images/espacio/ortopedia-infantil.jpeg",
  },
  {
    id: "solares",
    title: "Solares y Fitoterapia",
    caption:
      "Fotoprotección para todo el año y aceites esenciales / fitoterapia natural.",
    image: "/images/espacio/solares-fitoterapia.jpeg",
  },
  {
    id: "dental",
    title: "Salud Bucodental",
    caption:
      "Higiene oral especializada para adultos y niños con asesoramiento farmacéutico.",
    image: "/images/espacio/salud-bucodental.jpeg",
  },
  {
    id: "nutricion-bienestar",
    title: "Nutrición, Deporte y Bienestar",
    caption:
      "Complementos nutricionales, vitaminas, cuidado capilar y punto de consulta.",
    image: "/images/espacio/nutricion-deporte-bienestar.jpeg",
  },
  {
    id: "interior-pilar",
    title: "Nuestro interior",
    caption:
      "Espacio moderno y acogedor pensado para que tu visita sea cómoda.",
    image: "/images/espacio/interior-pilar-peluches.jpeg",
  },
  {
    id: "solares-zarbees",
    title: "Zona de Solares y Bienestar Natural",
    caption:
      "Amplia selección de fotoprotección, fitoterapia y bienestar diario.",
    image: "/images/espacio/solares-zarbees.jpeg",
  },
  {
    id: "dental-detalle",
    title: "Cuidado Bucodental Especializado",
    caption:
      "Primeras marcas en cepillos, colutorios y pastas dentales.",
    image: "/images/espacio/dental-detalle-marcas.jpeg",
  },
];

export const BRANDS: BrandItem[] = [
  {
    id: "skinceuticals",
    name: "SkinCeuticals",
    category: "Dermocosmética",
    subtitle: "Alta cosmética médico-estética y antioxidantes",
    monogram: "SC",
    accentColor: "#111817",
    logo: "/images/marcas/skinceuticals.png",
  },
  {
    id: "isdin",
    name: "ISDIN / ISDINCEUTICS",
    category: "Dermocosmética",
    subtitle: "Fotoprotección, cuidado facial y corporal",
    monogram: "IS",
    accentColor: "#0d8a72",
    logo: "/images/marcas/isdin.png",
  },
  {
    id: "cantabria",
    name: "Cantabria Labs · Heliocare",
    category: "Solares y Natural",
    subtitle: "Fotoprotección oral y tópica, Endocare",
    monogram: "CL",
    accentColor: "#d97706",
    logo: "/images/marcas/cantabria.png",
  },
  {
    id: "avene",
    name: "Eau Thermale Avène",
    category: "Dermocosmética",
    subtitle: "Cuidado dermatológico para pieles sensibles",
    monogram: "AV",
    accentColor: "#e11d48",
    logo: "/images/marcas/avene.png",
  },
  {
    id: "caudalie",
    name: "Caudalie",
    category: "Solares y Natural",
    subtitle: "Cosmética natural y tratamientos faciales",
    monogram: "CA",
    accentColor: "#7c3aed",
    logo: "/images/marcas/caudalie.png",
  },
  {
    id: "pranarom",
    name: "Pranarôm",
    category: "Solares y Natural",
    subtitle: "Aromaterapia científica y aceites esenciales",
    monogram: "PR",
    accentColor: "#059669",
    logo: "/images/marcas/pranarom.png",
  },
  {
    id: "suavinex",
    name: "Suavinex",
    category: "Infantil",
    subtitle: "Puericultura, biberones, chupetes y cosmética bebé",
    monogram: "SX",
    accentColor: "#0284c7",
    logo: "/images/marcas/suavinex.png",
  },
  {
    id: "mushie",
    name: "Mushie",
    category: "Infantil",
    subtitle: "Menaje y accesorios de diseño para bebés",
    monogram: "MU",
    accentColor: "#b45309",
    logo: "/images/marcas/mushie.png",
  },
  {
    id: "vitis",
    name: "Vitis · Perio-Aid",
    category: "Dental y Bienestar",
    subtitle: "Higiene bucodental diaria y encías",
    monogram: "VT",
    accentColor: "#0f766e",
    logo: "/images/marcas/vitis.png",
  },
  {
    id: "oralb",
    name: "Oral-B",
    category: "Dental y Bienestar",
    subtitle: "Cepillos eléctricos y cuidado dental avanzado",
    monogram: "OB",
    accentColor: "#2563eb",
    logo: "/images/marcas/oralb.png",
  },
  {
    id: "epaplus",
    name: "Epaplus",
    category: "Dental y Bienestar",
    subtitle: "Colágeno, articulaciones y nutrición deportiva",
    monogram: "EP",
    accentColor: "#16a34a",
    logo: "/images/marcas/epaplus.png",
  },
  {
    id: "vitry",
    name: "Vitry",
    category: "Dermocosmética",
    subtitle: "Manicura, pedicura y accesorios de belleza",
    monogram: "VY",
    accentColor: "#334155",
    logo: "/images/marcas/vitry.png",
  },
  {
    id: "zarbees",
    name: "Zarbee's",
    category: "Solares y Natural",
    subtitle: "Jarabes y bienestar natural para garganta e inmunidad",
    monogram: "ZB",
    accentColor: "#ca8a04",
    logo: "/images/marcas/zarbees.png",
  },
  {
    id: "bion3",
    name: "Bion3 · Lactoflora",
    category: "Dental y Bienestar",
    subtitle: "Probióticos, vitaminas y defensas diarias",
    monogram: "B3",
    accentColor: "#dc2626",
    logo: "/images/marcas/bion3.png",
  },
];

export const BRAND_CORNERS = [
  {
    id: "corner-dermo",
    title: "Dermocosmética · SkinCeuticals & ISDIN",
    brands: "SkinCeuticals, ISDINCEUTICS, Avène",
    image: "/images/espacio/dermocosmetica-skinceuticals.jpeg",
  },
  {
    id: "corner-solares",
    title: "Solares & Natural · Heliocare, Caudalie & Pranarôm",
    brands: "Heliocare, Caudalie, Pranarôm, Zarbee's",
    image: "/images/espacio/solares-fitoterapia.jpeg",
  },
  {
    id: "corner-infantil",
    title: "Infantil & Puericultura · Suavinex & Mushie",
    brands: "Suavinex, Mushie, NAN, Dodot",
    image: "/images/espacio/ortopedia-infantil.jpeg",
  },
  {
    id: "corner-dental",
    title: "Salud Bucodental · Vitis, Perio-Aid & Oral-B",
    brands: "Vitis, Perio-Aid, Bexident, Oral-B",
    image: "/images/espacio/salud-bucodental.jpeg",
  },
];
