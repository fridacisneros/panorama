import { VedasPagina } from "@/components/vedas-pagina"
import type { FichasPorVeda } from "@/components/vedas-timeline"
import { especies } from "@/lib/especies-data"
import { especieEnIdioma } from "@/lib/especies-data.en"
import { pesqueriasPorVeda } from "@/lib/vinculos-data"
import { esIdioma, type Idioma } from "@/lib/i18n"

// Calendario de vedas. Se arma en el servidor qué fichas corresponden a cada veda
// (con su nombre en el idioma de la página) para que el detalle de una veda enlace a
// su ficha sin cargar en el navegador los datos de todas las fichas.
export default async function VedasPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const idioma: Idioma = esIdioma(lang) ? lang : "es"
  const porId = new Map(especies.map((e) => [e.id, e]))

  const fichasPorVeda: FichasPorVeda = {}
  for (const [vedaId, ids] of Object.entries(pesqueriasPorVeda())) {
    const fichas = ids.flatMap((id) => {
      const especie = porId.get(id)
      return especie ? [{ id, nombre: especieEnIdioma(idioma, especie).nombre }] : []
    })
    if (fichas.length) fichasPorVeda[vedaId] = fichas
  }

  return <VedasPagina fichasPorVeda={fichasPorVeda} />
}
