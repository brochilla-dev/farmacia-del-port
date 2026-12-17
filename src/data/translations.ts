import type { Lang } from "@/context/LanguageContext";

export const NAV_LABELS: Record<Lang, Record<string, string>> = {
  es: {
    "/": "Inicio",
    "/ofertas": "Ofertas",
    "/servicios": "Servicios",
    "/espacio": "Nuestro espacio",
    "/nosotros": "Sobre nosotros",
    "/marcas": "Marcas",
    "/contacto": "Contacto",
    call: "Llamar",
    cta: "Consúltanos",
    ctaMobile: "Enviar consulta o encargo",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    languageLabel: "Idioma",
  },
  en: {
    "/": "Home",
    "/ofertas": "Offers",
    "/servicios": "Services",
    "/espacio": "Our space",
    "/nosotros": "About us",
    "/marcas": "Brands",
    "/contacto": "Contact",
    call: "Call",
    cta: "Ask us",
    ctaMobile: "Send enquiry or order",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    languageLabel: "Language",
  },
};

export const HERO_TEXT: Record<
  Lang,
  {
    badge: string;
    headingPrefix: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    hoursTitle: string;
    hoursSubtitle: string;
    careTitle: string;
    careSubtitle: string;
    ordersTitle: string;
    ordersSubtitle: string;
    mapQuestion: string;
    mapAction: string;
    statYearsValue: string;
    statYearsLabel: string;
    statBrandsValue: string;
    statBrandsLabel: string;
    statHoursValue: string;
    statHoursLabel: string;
  }
> = {
  es: {
    badge: "+20 años de experiencia · C/ del Marqués de Campo, 66, Dénia",
    headingPrefix: "Cuidamos de tu salud con cercanía en",
    description:
      "Porque tu salud nos importa. Atención farmacéutica cercana y personalizada en Dénia: ofertas, servicios de salud, dermocosmética y marcas de confianza.",
    ctaPrimary: "Enviar consulta o encargo",
    ctaSecondary: "Ver promociones y ofertas",
    hoursTitle: "L–S 09:00–21:00",
    hoursSubtitle: "Dom 10:00–14:30",
    careTitle: "Trato cercano",
    careSubtitle: "Consejo farmacéutico",
    ordersTitle: "Encargos rápidos",
    ordersSubtitle: "Recogida en farmacia",
    mapQuestion: "¿Necesitas llegar ahora?",
    mapAction: "Abrir mapa",
    statYearsValue: "+20",
    statYearsLabel: "AÑOS DE EXPERIENCIA",
    statBrandsValue: "+50",
    statBrandsLabel: "MARCAS DE PRIMER NIVEL",
    statHoursValue: "L–D",
    statHoursLabel: "HORARIO AMPLIO",
  },
  en: {
    badge: "20+ years of experience · C/ del Marqués de Campo, 66, Dénia",
    headingPrefix: "Personalised healthcare and advice at",
    description:
      "Because your health matters to us. Friendly, expert pharmaceutical care in the heart of Dénia: seasonal offers, health services, dermocosmetics and trusted brands.",
    ctaPrimary: "Send enquiry or order",
    ctaSecondary: "View promotions & offers",
    hoursTitle: "Mon–Sat 09:00–21:00",
    hoursSubtitle: "Sun 10:00–14:30",
    careTitle: "Friendly care",
    careSubtitle: "Expert pharmacist advice",
    ordersTitle: "Quick orders",
    ordersSubtitle: "Collect in-store",
    mapQuestion: "Need directions right now?",
    mapAction: "Open map",
    statYearsValue: "20+",
    statYearsLabel: "YEARS EXPERIENCE",
    statBrandsValue: "50+",
    statBrandsLabel: "TOP-TIER BRANDS",
    statHoursValue: "M–Sun",
    statHoursLabel: "EXTENDED HOURS",
  },
};

export const HOME_TEXT: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    subtitle: string;
    goPrefix: string;
    cards: Array<{
      href: string;
      title: string;
      description: string;
    }>;
  }
> = {
  es: {
    eyebrow: "Descubre la farmacia",
    heading: "¿Qué estás buscando hoy?",
    subtitle:
      "Navega por cada apartado para conocer nuestras promociones, servicios, equipo o ponerte en contacto directo con nosotros.",
    goPrefix: "Ir a",
    cards: [
      {
        href: "/ofertas",
        title: "Promociones y Ofertas",
        description:
          "Promociones de temporada, packs de ahorro y dermocosmética para recoger en farmacia.",
      },
      {
        href: "/servicios",
        title: "Servicios Farmacéuticos",
        description:
          "Atención personalizada, consejo dermocosmético, SPD, control de tensión y nutrición.",
      },
      {
        href: "/espacio",
        title: "Nuestro Espacio",
        description:
          "Recorre nuestras instalaciones en C/ del Marqués de Campo, 66, en Dénia.",
      },
      {
        href: "/nosotros",
        title: "Sobre Nosotros y Equipo",
        description:
          "Conoce al equipo de Farmacia Del Port y nuestra forma cercana de cuidar tu salud.",
      },
      {
        href: "/marcas",
        title: "Marcas de Confianza",
        description:
          "Laboratorios líderes en dermocosmética, fotoprotección y bienestar diario.",
      },
      {
        href: "/contacto",
        title: "Contacto y Encargos",
        description:
          "Escríbenos tus dudas o encarga un producto para recogerlo sin esperas.",
      },
    ],
  },
  en: {
    eyebrow: "Explore the pharmacy",
    heading: "What are you looking for today?",
    subtitle:
      "Browse each section to discover our promotions, health services, team, or get in touch with us directly.",
    goPrefix: "Go to",
    cards: [
      {
        href: "/ofertas",
        title: "Promotions & Offers",
        description:
          "Seasonal deals, value packs and dermocosmetics available for in-store collection.",
      },
      {
        href: "/servicios",
        title: "Pharmacy Services",
        description:
          "Personalised care, skincare advice, blister packs (SPD), blood pressure checks and nutrition.",
      },
      {
        href: "/espacio",
        title: "Our Space",
        description:
          "Take a look inside our pharmacy at C/ del Marqués de Campo, 66 in Dénia.",
      },
      {
        href: "/nosotros",
        title: "About Us & Team",
        description:
          "Meet the Farmacia Del Port team and learn about our friendly approach to your health.",
      },
      {
        href: "/marcas",
        title: "Trusted Brands",
        description:
          "Leading laboratories in dermocosmetics, sun protection and everyday wellbeing.",
      },
      {
        href: "/contacto",
        title: "Contact & Orders",
        description:
          "Send us your questions or reserve a product to collect without waiting.",
      },
    ],
  },
};

export const OFFERS_TEXT: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    subtitle: string;
    allLabel: string;
    ctaLabel: string;
    categories: Record<string, string>;
    items: Record<
      string,
      { title: string; badge: string; description: string; validUntil: string }
    >;
  }
> = {
  es: {
    eyebrow: "Promociones y ofertas",
    heading: "Ofertas destacadas en farmacia",
    subtitle:
      "Promociones disponibles directamente en mostrador. No realizamos venta online, pero puedes consultarnos disponibilidad o reservar tu encargo para recogerlo.",
    allLabel: "Todas",
    ctaLabel: "Consultar o reservar",
    categories: {
      Dermocosmética: "Dermocosmética",
      Solar: "Solar",
      Infantil: "Infantil",
      "Cuidado diario": "Cuidado diario",
    },
    items: {
      "oferta-solar": {
        title: "Pack Fotoprotección Facial + Corporal",
        badge: "-20% dto.",
        description:
          "Protección solar de amplio espectro ideal para el clima de Dénia. Consulta disponibilidad de texturas en mostrador.",
        validUntil: "Hasta fin de mes",
      },
      "oferta-dermo": {
        title: "Rutina Hidratante y Antioxidante",
        badge: "2ª ud. al 50%",
        description:
          "Selección de sérums y cremas dermatológicas con asesoramiento personalizado según tu tipo de piel.",
        validUntil: "Promoción mensual",
      },
      "oferta-infantil": {
        title: "Cuidado Diario Bebé y Mamá",
        badge: "-15% dto.",
        description:
          "Geles suaves, bálsamos y cremas protectoras testadas pediátricamente en formato ahorro.",
        validUntil: "Hasta fin de existencias",
      },
      "oferta-diario": {
        title: "Higiene Bucal y Cuidado Capilar",
        badge: "Pack ahorro",
        description:
          "Promociones especiales en pastas, colutorios y tratamientos anticaída de temporada.",
        validUntil: "Promoción mensual",
      },
    },
  },
  en: {
    eyebrow: "Promotions & offers",
    heading: "Featured pharmacy offers",
    subtitle:
      "Promotions available directly at our counter. We do not sell online, but you can ask about availability or reserve products for in-store collection.",
    allLabel: "All",
    ctaLabel: "Enquire or reserve",
    categories: {
      Dermocosmética: "Dermocosmetics",
      Solar: "Sun care",
      Infantil: "Baby & Kids",
      "Cuidado diario": "Daily care",
    },
    items: {
      "oferta-solar": {
        title: "Face + Body Sun Protection Pack",
        badge: "20% off",
        description:
          "Broad-spectrum sun protection ideal for the Dénia climate. Ask us about textures at the counter.",
        validUntil: "Until end of month",
      },
      "oferta-dermo": {
        title: "Hydrating & Antioxidant Routine",
        badge: "2nd item 50% off",
        description:
          "Curated selection of dermatological serums and creams with personalised advice for your skin type.",
        validUntil: "Monthly promotion",
      },
      "oferta-infantil": {
        title: "Baby & Mum Daily Care",
        badge: "15% off",
        description:
          "Gentle washes, balms and protective creams, paediatrically tested in value sizes.",
        validUntil: "While stocks last",
      },
      "oferta-diario": {
        title: "Oral Hygiene & Hair Care",
        badge: "Value pack",
        description:
          "Special offers on toothpastes, mouthwashes and seasonal anti-hair-loss treatments.",
        validUntil: "Monthly promotion",
      },
    },
  },
};

export const SERVICES_TEXT: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: Record<string, { title: string; description: string }>;
  }
> = {
  es: {
    eyebrow: "Servicios farmacéuticos",
    heading: "Cómo te ayudamos cada día",
    subtitle:
      "Más allá de la dispensación, te acompañamos en tu bienestar con servicios personalizados en nuestra farmacia de Dénia.",
    items: {
      atencion: {
        title: "Atención Farmacéutica",
        description:
          "Resolvemos tus dudas sobre medicación, posología e interacciones con un trato cercano y profesional.",
      },
      dermo: {
        title: "Consejo en Dermocosmética",
        description:
          "Te ayudamos a elegir la rutina facial y corporal más adecuada para tu piel y época del año.",
      },
      spd: {
        title: "SPD (Pastillero Personalizado)",
        description:
          "Organización semanal de medicación para facilitar la adherencia al tratamiento con total seguridad.",
      },
      tension: {
        title: "Control de Tensión y Parámetros",
        description:
          "Seguimiento periódico de presión arterial y parámetros básicos de salud en nuestra zona privada.",
      },
      infantil: {
        title: "Salud Infantil y Maternidad",
        description:
          "Acompañamiento en lactancia, alimentación infantil y cuidado de la piel del bebé.",
      },
      nutricion: {
        title: "Nutrición y Fitoterapia",
        description:
          "Asesoramiento en complementos alimenticios, defensas, descanso y bienestar diario.",
      },
    },
  },
  en: {
    eyebrow: "Pharmacy services",
    heading: "How we help you every day",
    subtitle:
      "Beyond dispensing medication, we support your health and wellbeing with personalised services in our Dénia pharmacy.",
    items: {
      atencion: {
        title: "Pharmaceutical Care",
        description:
          "We answer your questions about prescriptions, dosage and interactions with friendly, expert advice.",
      },
      dermo: {
        title: "Dermocosmetics Advice",
        description:
          "We help you choose the right facial and body skincare routine for your skin and the season.",
      },
      spd: {
        title: "Weekly Blister Packs (SPD)",
        description:
          "Weekly medication organisation to make daily treatment adherence safe and effortless.",
      },
      tension: {
        title: "Blood Pressure & Health Checks",
        description:
          "Regular blood pressure monitoring and basic health checks in our private consultation area.",
      },
      infantil: {
        title: "Baby & Maternity Care",
        description:
          "Support with breastfeeding, infant nutrition and gentle baby skincare.",
      },
      nutricion: {
        title: "Nutrition & Phytotherapy",
        description:
          "Guidance on food supplements, immunity, sleep and everyday wellbeing.",
      },
    },
  },
};

export const SPACE_TEXT: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: Record<string, { title: string; caption: string }>;
  }
> = {
  es: {
    eyebrow: "Nuestro espacio",
    heading: "Conoce la farmacia por dentro y por fuera",
    subtitle:
      "Contamos con dos entradas en Dénia (acceso principal por C/ del Marqués de Campo, 66 y segunda puerta con zona reservada para usuarios) y distintas áreas especializadas para atenderte mejor.",
    items: {
      "fachada-principal": {
        title: "Entrada principal · C/ del Marqués de Campo",
        caption:
          "Nuestra fachada principal en pleno centro de Dénia, amplia y luminosa.",
      },
      "entrada-directa": {
        title: "Acceso directo desde Marqués de Campo",
        caption:
          "Puerta automática accesible con el logotipo del port · farmàcia.",
      },
      "segunda-entrada": {
        title: "Segunda entrada · Acceso para clientes",
        caption:
          "Nuestra segunda puerta en la calle paralela, con cruz luminosa y zona reservada para clientes (máx. 15 min).",
      },
      "neon-muro": {
        title: "Rincón Farmacia Del Port",
        caption:
          "Nuestro icónico muro vegetal con el rótulo luminoso de la farmacia.",
      },
      escaparate: {
        title: "Nuestro escaparate",
        caption: "Escaparate de temporada en C/ del Marqués de Campo.",
      },
      dermocosmetica: {
        title: "Zona de Dermocosmética",
        caption:
          "Tratamientos faciales y corporales con firmas líderes como SkinCeuticals e ISDIN.",
      },
      "ortopedia-infantil": {
        title: "Ortopedia e Infantil",
        caption:
          "Todo para el cuidado del bebé, alimentación infantil, puericultura y ortopedia.",
      },
      solares: {
        title: "Solares y Fitoterapia",
        caption:
          "Fotoprotección para todo el año y aceites esenciales / fitoterapia natural.",
      },
      dental: {
        title: "Salud Bucodental",
        caption:
          "Higiene oral especializada para adultos y niños con asesoramiento farmacéutico.",
      },
      "nutricion-bienestar": {
        title: "Nutrición, Deporte y Bienestar",
        caption:
          "Complementos nutricionales, vitaminas, cuidado capilar y punto de consulta.",
      },
      "interior-pilar": {
        title: "Nuestro interior",
        caption:
          "Espacio moderno y acogedor pensado para que tu visita sea cómoda.",
      },
      "solares-zarbees": {
        title: "Zona de Solares y Bienestar Natural",
        caption:
          "Amplia selección de fotoprotección, fitoterapia y bienestar diario.",
      },
      "dental-detalle": {
        title: "Cuidado Bucodental Especializado",
        caption:
          "Primeras marcas en cepillos, colutorios y pastas dentales.",
      },
    },
  },
  en: {
    eyebrow: "Our space",
    heading: "Explore our pharmacy inside and out",
    subtitle:
      "We have two customer entrances in Dénia (main entrance on C/ del Marqués de Campo, 66 and a second entrance with a 15-minute customer parking zone) plus dedicated specialist areas.",
    items: {
      "fachada-principal": {
        title: "Main entrance · C/ del Marqués de Campo",
        caption:
          "Our bright, spacious main frontage right in the centre of Dénia.",
      },
      "entrada-directa": {
        title: "Direct access from Marqués de Campo",
        caption: "Step-free automatic door featuring the del port · farmàcia logo.",
      },
      "segunda-entrada": {
        title: "Second entrance · Customer access",
        caption:
          "Our back entrance on the parallel street with an illuminated cross and 15-min reserved customer zone.",
      },
      "neon-muro": {
        title: "Farmacia Del Port feature wall",
        caption: "Our signature botanical green wall with illuminated neon sign.",
      },
      escaparate: {
        title: "Our window display",
        caption: "Seasonal window display on C/ del Marqués de Campo.",
      },
      dermocosmetica: {
        title: "Dermocosmetics Area",
        caption:
          "Facial and body skincare featuring leading brands such as SkinCeuticals and ISDIN.",
      },
      "ortopedia-infantil": {
        title: "Orthopaedics & Baby Care",
        caption:
          "Everything for baby care, infant nutrition, childcare and orthopaedics.",
      },
      solares: {
        title: "Sun Care & Phytotherapy",
        caption:
          "Year-round sun protection, essential oils and natural phytotherapy.",
      },
      dental: {
        title: "Oral Health",
        caption:
          "Specialist oral hygiene for adults and children with pharmacist advice.",
      },
      "nutricion-bienestar": {
        title: "Nutrition, Sport & Wellbeing",
        caption:
          "Nutritional supplements, vitamins, hair care and consultation point.",
      },
      "interior-pilar": {
        title: "Inside the pharmacy",
        caption:
          "A modern, welcoming space designed for a comfortable visit.",
      },
      "solares-zarbees": {
        title: "Sun Care & Natural Wellbeing",
        caption:
          "Wide selection of sunscreens, herbal remedies and daily wellbeing.",
      },
      "dental-detalle": {
        title: "Specialist Oral Care",
        caption: "Top brands in toothbrushes, mouthwashes and toothpastes.",
      },
    },
  },
};

export const ABOUT_TEXT: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    p1: string;
    p2: string;
    teamEyebrow: string;
    teamHeading: string;
    values: Array<{ title: string; description: string }>;
    members: Record<string, { role: string; bio: string }>;
  }
> = {
  es: {
    eyebrow: "Sobre nosotros",
    heading: "Cercanía familiar y rigor farmacéutico en Dénia",
    p1: "En Farmacia Del Port creemos en la farmacia de siempre: escuchar primero, explicar con claridad y recomendar solo lo que realmente necesitas.",
    p2: "Situados en plena C/ del Marqués de Campo, 66, acompañamos cada día a nuestros vecinos y visitantes de Dénia con un equipo cercano, formado y comprometido con tu bienestar.",
    teamEyebrow: "Nuestro equipo",
    teamHeading: "Las personas que cuidan de ti cada día",
    values: [
      {
        title: "Trato cercano y familiar",
        description:
          "Te escuchamos con calma para darte una recomendación clara, honesta y adaptada a lo que necesitas.",
      },
      {
        title: "Rigor farmacéutico",
        description:
          "Equipo titulado y especializado en atención farmacéutica, dermocosmética, ortopedia e infantil.",
      },
      {
        title: "En el corazón de Dénia",
        description:
          "Dos accesos cómodos en C/ del Marqués de Campo, 66 y horario amplio de lunes a domingo.",
      },
    ],
    members: {
      titular: {
        role: "Farmacéutico Titular",
        bio: "Al frente de Farmacia Del Port, comprometido con ofrecer un consejo sanitario cercano y de confianza en Dénia.",
      },
      "ivan-manca": {
        role: "Farmacéutico Adjunto",
        bio: "Atención farmacéutica personalizada, asesoramiento en medicamentos, ortopedia e infantil.",
      },
      manu: {
        role: "Gestión y Administración",
        bio: "Experta en dermocosmética y nutricosmética. Especialista en menopausia y salud hormonal.",
      },
      "carolina-durba": {
        role: "Técnico en Farmacia",
        bio: "Dispensación, consejo farmacéutico cercano y atención diaria en mostrador.",
      },
      "andrea-molto": {
        role: "Técnico en Farmacia",
        bio: "Asesoramiento cercano en mostrador, dermocosmética y cuidado diario del paciente.",
      },
      "maria-palomares": {
        role: "Técnico en Farmacia",
        bio: "Atención al público, nutrición, bienestar y preparación de encargos para recoger en farmacia.",
      },
    },
  },
  en: {
    eyebrow: "About us",
    heading: "Family warmth and pharmaceutical expertise in Dénia",
    p1: "At Farmacia Del Port we believe in traditional community pharmacy: listening first, explaining clearly and recommending only what you truly need.",
    p2: "Located right on C/ del Marqués de Campo, 66, we care for local residents and international visitors in Dénia every day with a friendly, qualified team.",
    teamEyebrow: "Our team",
    teamHeading: "The people looking after you every day",
    values: [
      {
        title: "Warm, personal care",
        description:
          "We take time to listen and give clear, honest advice tailored to your needs.",
      },
      {
        title: "Pharmaceutical expertise",
        description:
          "Qualified team specialising in pharmaceutical care, dermocosmetics, orthopaedics and baby care.",
      },
      {
        title: "In the heart of Dénia",
        description:
          "Two convenient entrances at C/ del Marqués de Campo, 66 and extended opening hours Monday to Sunday.",
      },
    ],
    members: {
      titular: {
        role: "Lead Pharmacist & Owner",
        bio: "Leading Farmacia Del Port with a commitment to friendly, trustworthy healthcare advice in Dénia.",
      },
      "ivan-manca": {
        role: "Associate Pharmacist",
        bio: "Personalised pharmaceutical care, medication advice, orthopaedics and childcare.",
      },
      manu: {
        role: "Management & Administration",
        bio: "Expert in dermocosmetics and nutricosmetics. Specialist in menopause and hormonal health.",
      },
      "carolina-durba": {
        role: "Pharmacy Technician",
        bio: "Dispensing, friendly pharmaceutical guidance and everyday counter care.",
      },
      "andrea-molto": {
        role: "Pharmacy Technician",
        bio: "Counter advice, dermocosmetics and everyday patient care.",
      },
      "maria-palomares": {
        role: "Pharmacy Technician",
        bio: "Customer care, nutrition, wellbeing and preparing in-store collection orders.",
      },
    },
  },
};

export const BRANDS_TEXT: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    subtitle: string;
    allLabel: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
    categories: Record<string, string>;
    corners: Record<string, { title: string }>;
    subtitles: Record<string, string>;
  }
> = {
  es: {
    eyebrow: "Laboratorios en farmacia",
    heading: "Marcas con las que trabajamos",
    subtitle:
      "Seleccionamos laboratorios líderes en dermocosmética, fotoprotección, salud bucodental, infantil y nutrición, disponibles directamente en nuestros lineales de Dénia.",
    allLabel: "Todas",
    ctaTitle: "¿Buscas una marca o referencia concreta?",
    ctaSubtitle:
      "Consúltanos y te confirmamos disponibilidad o te la encargamos para recoger en farmacia.",
    ctaButton: "Consultar producto",
    categories: {
      Dermocosmética: "Dermocosmética",
      "Solares y Natural": "Solares y Natural",
      Infantil: "Infantil",
      "Dental y Bienestar": "Dental y Bienestar",
    },
    corners: {
      "corner-dermo": { title: "Dermocosmética · SkinCeuticals & ISDIN" },
      "corner-solares": {
        title: "Solares & Natural · Heliocare, Caudalie & Pranarôm",
      },
      "corner-infantil": {
        title: "Infantil & Puericultura · Suavinex & Mushie",
      },
      "corner-dental": {
        title: "Salud Bucodental · Vitis, Perio-Aid & Oral-B",
      },
    },
    subtitles: {
      skinceuticals: "Alta cosmética médico-estética y antioxidantes",
      isdin: "Fotoprotección, cuidado facial y corporal",
      cantabria: "Fotoprotección oral y tópica, Endocare",
      avene: "Cuidado dermatológico para pieles sensibles",
      caudalie: "Cosmética natural y tratamientos faciales",
      pranarom: "Aromaterapia científica y aceites esenciales",
      suavinex: "Puericultura, biberones, chupetes y cosmética bebé",
      mushie: "Menaje y accesorios de diseño para bebés",
      vitis: "Higiene bucodental diaria y encías",
      oralb: "Cepillos eléctricos y cuidado dental avanzado",
      epaplus: "Colágeno, articulaciones y nutrición deportiva",
      vitry: "Manicura, pedicura y accesorios de belleza",
      zarbees: "Jarabes y bienestar natural para garganta e inmunidad",
      bion3: "Probióticos, vitaminas y defensas diarias",
    },
  },
  en: {
    eyebrow: "In-store laboratories",
    heading: "Brands we work with",
    subtitle:
      "We stock leading laboratories in dermocosmetics, sun protection, oral health, baby care and nutrition, available directly on our shelves in Dénia.",
    allLabel: "All",
    ctaTitle: "Looking for a specific brand or product?",
    ctaSubtitle:
      "Ask us and we will confirm stock or order it for you to collect at the pharmacy.",
    ctaButton: "Enquire about a product",
    categories: {
      Dermocosmética: "Dermocosmetics",
      "Solares y Natural": "Sun & Natural",
      Infantil: "Baby & Kids",
      "Dental y Bienestar": "Dental & Wellbeing",
    },
    corners: {
      "corner-dermo": { title: "Dermocosmetics · SkinCeuticals & ISDIN" },
      "corner-solares": {
        title: "Sun & Natural · Heliocare, Caudalie & Pranarôm",
      },
      "corner-infantil": { title: "Baby & Childcare · Suavinex & Mushie" },
      "corner-dental": { title: "Oral Health · Vitis, Perio-Aid & Oral-B" },
    },
    subtitles: {
      skinceuticals: "Medical-aesthetic skincare and antioxidants",
      isdin: "Sun protection, facial and body care",
      cantabria: "Oral and topical sun protection, Endocare",
      avene: "Dermatological care for sensitive skin",
      caudalie: "Natural cosmetics and facial treatments",
      pranarom: "Scientific aromatherapy and essential oils",
      suavinex: "Baby care, bottles, dummies and baby cosmetics",
      mushie: "Scandinavian baby tableware and essentials",
      vitis: "Daily oral hygiene and gum care",
      oralb: "Electric toothbrushes and advanced dental care",
      epaplus: "Collagen, joint support and sports nutrition",
      vitry: "Manicure, pedicure and beauty accessories",
      zarbees: "Natural syrups for throat and immune support",
      bion3: "Probiotics, vitamins and daily immunity",
    },
  },
};

export const CONTACT_TEXT: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    subtitle: string;
    addressLabel: string;
    mapsLink: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    schedule: Array<{ days: string; hours: string }>;
    instagramPrefix: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    topicLabel: string;
    topics: string[];
    messageLabel: string;
    messagePlaceholder: string;
    privacyBefore: string;
    privacyLink: string;
    privacyAfter: string;
    submitIdle: string;
    submitLoading: string;
    defaultSuccess: string;
    defaultError: string;
    networkError: string;
  }
> = {
  es: {
    eyebrow: "Contacto y encargos",
    heading: "Escríbenos o ven a vernos en Dénia",
    subtitle:
      "¿Tienes una duda sobre un tratamiento, buscas un producto o quieres dejar un encargo preparado para recoger? Tu mensaje llegará directamente al correo de la farmacia.",
    addressLabel: "Dirección",
    mapsLink: "Ver en Google Maps",
    phoneLabel: "Teléfono",
    emailLabel: "Correo electrónico",
    hoursLabel: "Horario habitual",
    schedule: [
      { days: "Lunes a Sábado", hours: "09:00 – 21:00" },
      { days: "Domingos", hours: "10:00 – 14:30 (hasta enero)" },
    ],
    instagramPrefix: "Síguenos en Instagram",
    nameLabel: "Nombre y apellidos *",
    namePlaceholder: "Tu nombre",
    contactLabel: "Email o teléfono *",
    contactPlaceholder: "tu@email.com o 600 000 000",
    topicLabel: "Motivo de la consulta",
    topics: [
      "Consulta farmacéutica",
      "Encargo para recoger en farmacia",
      "Información sobre ofertas / dermocosmética",
      "Otro motivo",
    ],
    messageLabel: "Mensaje *",
    messagePlaceholder: "Cuéntanos en qué podemos ayudarte...",
    privacyBefore: "He leído y acepto la",
    privacyLink: "Política de Privacidad",
    privacyAfter: "para que Farmacia Del Port responda a mi consulta.",
    submitIdle: "Enviar mensaje",
    submitLoading: "Enviando...",
    defaultSuccess:
      "¡Mensaje enviado! Te responderemos lo antes posible desde Farmacia Del Port.",
    defaultError:
      "No hemos podido enviar tu mensaje. Por favor, inténtalo de nuevo o llámanos.",
    networkError:
      "Error de conexión al enviar el formulario. Puedes llamarnos directamente.",
  },
  en: {
    eyebrow: "Contact & orders",
    heading: "Message us or visit us in Dénia",
    subtitle:
      "Have a question about a treatment, looking for a specific product or want to reserve an order for collection? Your message goes straight to our pharmacy email.",
    addressLabel: "Address",
    mapsLink: "Open in Google Maps",
    phoneLabel: "Phone",
    emailLabel: "Email",
    hoursLabel: "Opening hours",
    schedule: [
      { days: "Monday to Saturday", hours: "09:00 – 21:00" },
      { days: "Sundays", hours: "10:00 – 14:30 (until January)" },
    ],
    instagramPrefix: "Follow us on Instagram",
    nameLabel: "Full name *",
    namePlaceholder: "Your name",
    contactLabel: "Email or phone *",
    contactPlaceholder: "you@email.com or +34 600 000 000",
    topicLabel: "Enquiry type",
    topics: [
      "Pharmaceutical enquiry",
      "Product order for in-store collection",
      "Offers / dermocosmetics information",
      "Other",
    ],
    messageLabel: "Message *",
    messagePlaceholder: "Tell us how we can help you...",
    privacyBefore: "I have read and accept the",
    privacyLink: "Privacy Policy",
    privacyAfter: "so Farmacia Del Port can reply to my enquiry.",
    submitIdle: "Send message",
    submitLoading: "Sending...",
    defaultSuccess:
      "Message sent! The Farmacia Del Port team will get back to you shortly.",
    defaultError:
      "We could not send your message. Please try again or call us.",
    networkError:
      "Connection error while sending the form. Please call us directly.",
  },
};

export const FOOTER_TEXT: Record<
  Lang,
  {
    description: string;
    sectionsHeading: string;
    hoursHeading: string;
    contactHeading: string;
    copyrightSuffix: string;
    developedBy: string;
    legalNotice: string;
    privacy: string;
    cookies: string;
  }
> = {
  es: {
    description:
      "Porque tu salud nos importa. Atención farmacéutica cercana y personalizada en Dénia: ofertas, servicios de salud, dermocosmética y marcas de confianza.",
    sectionsHeading: "Secciones",
    hoursHeading: "Horario",
    contactHeading: "Contacto",
    copyrightSuffix: "Web informativa sin venta online.",
    developedBy: "Web desarrollada por Nacho Catalá",
    legalNotice: "Aviso legal",
    privacy: "Política de privacidad",
    cookies: "Política de cookies",
  },
  en: {
    description:
      "Because your health matters to us. Friendly, personalised pharmaceutical care in Dénia: seasonal offers, health services, dermocosmetics and trusted brands.",
    sectionsHeading: "Sections",
    hoursHeading: "Opening hours",
    contactHeading: "Contact",
    copyrightSuffix: "Informational website (no online sales).",
    developedBy: "Website developed by Nacho Catalá",
    legalNotice: "Legal notice",
    privacy: "Privacy policy",
    cookies: "Cookie policy",
  },
};

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export const REVIEWS_TEXT: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    subtitle: string;
    outOf: string;
    basedOn: string;
    reviewsWord: string;
    googleButton: string;
    formTitle: string;
    formSubtitle: string;
    starsLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    commentLabel: string;
    commentPlaceholder: string;
    privacyBefore: string;
    privacyLink: string;
    submitIdle: string;
    submitLoading: string;
    successMessage: string;
    errorMissingStars: string;
    initialReviews: ReviewItem[];
  }
> = {
  es: {
    eyebrow: "Opiniones verificadas",
    heading: "Valoraciones de nuestros clientes",
    subtitle:
      "Tu opinión nos ayuda a seguir mejorando cada día en Dénia. Consulta nuestra puntuación o déjanos tu valoración.",
    outOf: "de 5",
    basedOn: "Basado en",
    reviewsWord: "valoraciones",
    googleButton: "Valorar también en Google",
    formTitle: "Valora tu experiencia",
    formSubtitle: "Cuéntanos cómo te hemos atendido en Farmacia Del Port.",
    starsLabel: "Tu puntuación *",
    nameLabel: "Tu nombre *",
    namePlaceholder: "Ej. Laura G.",
    commentLabel: "Tu opinión *",
    commentPlaceholder: "¿Qué te ha parecido nuestra atención?",
    privacyBefore: "Acepto la",
    privacyLink: "Política de Privacidad",
    submitIdle: "Enviar valoración",
    submitLoading: "Enviando...",
    successMessage:
      "¡Muchas gracias por tu valoración! Ya se ha sumado a nuestras estadísticas.",
    errorMissingStars: "Por favor, selecciona entre 1 y 5 estrellas.",
    initialReviews: [
      {
        id: "rev-huerta",
        author: "Huerta",
        rating: 5,
        comment:
          "Experiencia excelente! Servicio profesional y agradable.",
        date: "Hace 2 meses",
      },
      {
        id: "rev-valentina",
        author: "Валентина Середіна",
        rating: 5,
        comment:
          "Muy profesionales y atentos. Se toman el tiempo de escucharte, analizar tu caso y ofrecerte el mejor asesoramiento. Un trato cercano y de confianza.",
        date: "Hace 7 meses",
      },
      {
        id: "rev-jesus",
        author: "Jesús Ferrer Llanes",
        rating: 5,
        comment:
          "Farmacia con mucho surtido, reformada y súper agradable.",
        date: "Hace 5 meses",
      },
      {
        id: "rev-nacho",
        author: "Nacho Catala Broseta",
        rating: 5,
        comment:
          "Muy buena experiencia en Farmacia del Port. Me atendió Manu y el trato fue excelente: súper amable, atenta y resolvió todas mis dudas con mucha paciencia. Totalmente recomendable.",
        date: "Reciente",
      },
    ],
  },
  en: {
    eyebrow: "Customer feedback",
    heading: "Our customer ratings",
    subtitle:
      "Your feedback helps us improve every day in Dénia. See our overall rating or leave us your review.",
    outOf: "out of 5",
    basedOn: "Based on",
    reviewsWord: "reviews",
    googleButton: "Also review us on Google",
    formTitle: "Rate your experience",
    formSubtitle: "Tell us about your visit to Farmacia Del Port.",
    starsLabel: "Your rating *",
    nameLabel: "Your name *",
    namePlaceholder: "e.g. Sarah W.",
    commentLabel: "Your review *",
    commentPlaceholder: "How was our service?",
    privacyBefore: "I accept the",
    privacyLink: "Privacy Policy",
    submitIdle: "Submit review",
    submitLoading: "Sending...",
    successMessage:
      "Thank you so much for your review! It has been added to our ratings.",
    errorMissingStars: "Please select between 1 and 5 stars.",
    initialReviews: [
      {
        id: "rev-huerta",
        author: "Huerta",
        rating: 5,
        comment: "Excellent experience! Professional and friendly service.",
        date: "2 months ago",
      },
      {
        id: "rev-valentina",
        author: "Валентина Середіна",
        rating: 5,
        comment:
          "Very professional and attentive. They take the time to listen, analyse your case and offer the best advice. Warm, trustworthy care.",
        date: "7 months ago",
      },
      {
        id: "rev-jesus",
        author: "Jesús Ferrer Llanes",
        rating: 5,
        comment:
          "Pharmacy with a wide range of products, newly renovated and super welcoming.",
        date: "5 months ago",
      },
      {
        id: "rev-nacho",
        author: "Nacho Catala Broseta",
        rating: 5,
        comment:
          "Great experience at Farmacia del Port. Manu looked after me and the service was excellent: super kind, attentive and answered all my questions with great patience. Highly recommended.",
        date: "Recent",
      },
    ],
  },
};
