import type { Metadata } from "next"
import { Mail } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { FormularioContacto } from "@/components/formulario-contacto"
import { esIdioma, type Idioma } from "@/lib/i18n"
import { metadataSeccion } from "@/lib/site"

const TEXTOS: Record<Idioma, { titulo: string; subtitulo: string; descripcion: string }> = {
  es: {
    titulo: "Contacto",
    subtitulo: "Escríbenos tus comentarios, correcciones o propuestas de colaboración",
    descripcion:
      "Envía al equipo de Panorama Pesquero comentarios, correcciones a los datos de pesquerías, vedas o normas, o propuestas de colaboración.",
  },
  en: {
    titulo: "Contact",
    subtitulo: "Send us your comments, corrections or collaboration ideas",
    descripcion:
      "Send the Panorama Pesquero team comments, corrections to fishery, closure or regulation data, or collaboration proposals.",
  },
}

const idiomaDe = (lang: string): Idioma => (esIdioma(lang) ? lang : "es")

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const idioma = idiomaDe(lang)
  return metadataSeccion({ titulo: TEXTOS[idioma].titulo, descripcion: TEXTOS[idioma].descripcion, path: "/contacto", idioma })
}

export default async function ContactoPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const t = TEXTOS[idiomaDe(lang)]

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 dark:bg-none dark:bg-background">
      <div className="container mx-auto max-w-3xl px-4 py-8">
        <PageHeader title={t.titulo} subtitle={t.subtitulo} icon={Mail} />
        <FormularioContacto />
      </div>
    </div>
  )
}
