import type { MetadataRoute } from "next"
import { siteUrl } from "@/lib/site"

// Genera /robots.txt. Se excluye /api/: solo expone el proxy de descargas de
// documentos oficiales y el envío del formulario de contacto, sin contenido que indexar.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
