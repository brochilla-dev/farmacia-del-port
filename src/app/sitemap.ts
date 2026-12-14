import type { MetadataRoute } from "next";

const BASE_URL = "https://www.farmaciadelportdenia.es";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/ofertas",
    "/servicios",
    "/espacio",
    "/nosotros",
    "/marcas",
    "/contacto",
    "/aviso-legal",
    "/politica-privacidad",
    "/politica-cookies",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: route === "/ofertas" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
