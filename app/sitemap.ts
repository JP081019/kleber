import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Sem lastModified: não há uma fonte de datas reais de alteração por página.
  return ["/", "/politica-de-privacidade", "/termos-de-uso"].map(path => ({
    url: new URL(path, site.url).href,
  }));
}
