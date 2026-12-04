"use client"

import { useState, useMemo, useEffect } from "react"
import { ChevronDown, Download, ExternalLink, FileText } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { PageHeader } from "@/components/page-header"
import { FilterBar } from "@/components/filter-bar"
import { VedasList } from "@/components/vedas-list"
import { vedasData, type VedaData } from "@/lib/vedas-data"
import { documents, CATEGORY_META, type DocumentItem, type LibraryCategory } from "@/lib/normativas-data"
import { useIdioma } from "@/components/idioma-provider"
import { AvisoIdioma } from "@/components/aviso-idioma"
import { CATEGORIAS_EN, etiquetaTipoVeda, etiquetaZona, fechaISO, type Idioma } from "@/lib/i18n"
import { textosBusquedaVeda } from "@/lib/vedas-data.en"
import { documentoEnIdioma, textosBusquedaDocumento } from "@/lib/normativas-data.en"

const TEXTOS = {
  es: {
    titulo: "Biblioteca Normativa",
    subtitulo: "Leyes, NOM, avisos, planes de manejo, zonas de refugio, Carta Nacional Pesquera y vedas",
    buscar: "Buscar documentos, leyes, normas...",
    categoria: "Categoría",
    todas: "Todas las categorías",
    descargar: "Descargar",
    sitioOficial: "Ver en sitio oficial",
    sinDocumentos: "No se encontraron documentos",
    sinCoincidencias: (q: string) => `No hay documentos que coincidan con "${q}".`,
    sinCategoria: "No hay documentos disponibles en esta categoría.",
    publicado: "Publicado en el DOF",
    reformado: "Última reforma en el DOF",
    queEs: "¿Qué es cada tipo de documento y qué fecha se muestra?",
    tipos: {
      leyes: "Las leyes las aprueba el Congreso y fijan las reglas generales; los reglamentos los emite el Ejecutivo y detallan cómo se aplican.",
      noms: "Normas Oficiales Mexicanas: reglas técnicas obligatorias para una pesquería, un cuerpo de agua o un arte de pesca, como tallas mínimas, equipos permitidos o temporadas.",
      avisos: "Autorizan usar un arte o equipo de pesca concreto en una zona determinada; se publican al amparo de una NOM.",
      planes: "Orientan el manejo de una pesquería concreta: su situación, objetivos, indicadores y las acciones acordadas con el sector.",
      zrp: "Áreas donde la pesca se prohíbe (refugio total) o se restringe para ciertas especies o artes (refugio parcial), de forma permanente o por un tiempo, para que las poblaciones se recuperen.",
      cnp: "Publicación oficial con el estado de cada pesquería y las recomendaciones de manejo; las autoridades deben tomarla en cuenta al otorgar permisos.",
      vedas: "Periodos y zonas en que se prohíbe capturar una especie, por ejemplo durante su reproducción.",
    } satisfies Record<LibraryCategory, string>,
    fecha:
      "La fecha de cada documento es la de su publicación en el Diario Oficial de la Federación (DOF), salvo en las leyes y reglamentos que han sido reformados: ahí es la de su última reforma publicada en el DOF, porque el enlace lleva al texto vigente.",
  },
  en: {
    titulo: "Regulations Library",
    subtitulo: "Laws, NOMs, notices, management plans, refuge zones, National Fisheries Chart and closures",
    buscar: "Search documents, laws, standards...",
    categoria: "Category",
    todas: "All categories",
    descargar: "Download",
    sitioOficial: "View on official site",
    sinDocumentos: "No documents found",
    sinCoincidencias: (q: string) => `No documents match "${q}".`,
    sinCategoria: "No documents available in this category.",
    publicado: "Published in the DOF",
    reformado: "Last amended in the DOF",
    queEs: "What is each type of document, and which date is shown?",
    tipos: {
      leyes: "Laws are passed by Congress and set the general rules; regulations are issued by the Executive and detail how laws are applied.",
      noms: "Official Mexican Standards: mandatory technical rules for a fishery, a body of water or a type of fishing gear, such as minimum sizes, allowed gear or seasons.",
      avisos: "Authorize the use of a specific fishing gear or equipment in a given area; they are issued under a NOM.",
      planes: "Guide the management of a specific fishery: its status, goals, indicators and the actions agreed with the sector.",
      zrp: "Areas where fishing is banned (full refuge) or restricted for certain species or gear (partial refuge), permanently or for a set time, so that populations can recover.",
      cnp: "Official publication with the status of each fishery and management recommendations; authorities must take it into account when granting permits.",
      vedas: "Periods and areas in which catching a species is banned, for example during its spawning season.",
    } satisfies Record<LibraryCategory, string>,
    fecha:
      "Each document's date is when it was published in the Official Gazette of the Federation (DOF), except for laws and regulations that have been amended: there it is the date of their latest amendment published in the DOF, since the link leads to the text in force.",
  },
} satisfies Record<Idioma, unknown>

// Solo se descargan los PDF que el servidor puede obtener; el resto se abre en el
// sitio oficial: páginas web (DOF, gob.mx) y PDF de CONAPESCA, cuyo servidor no
// envía el certificado intermedio y Node rechaza la conexión.
const HOSTS_SIN_DESCARGA = new Set(["conapesca.gob.mx", "www.conapesca.gob.mx"])
const sePuedeDescargar = (url: string) => {
  const { hostname, pathname } = new URL(url)
  return pathname.toLowerCase().endsWith(".pdf") && !HOSTS_SIN_DESCARGA.has(hostname)
}

export default function NormativasPage() {
  const { idioma } = useIdioma()
  const t = TEXTOS[idioma]
  // Nombre de la categoría en el idioma actual.
  const categoria = (cat: LibraryCategory) => (idioma === "en" ? CATEGORIAS_EN[cat] : CATEGORY_META[cat])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  // Enlace profundo: ?q= prellena la búsqueda y ?categoria= la categoría.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const q = params.get("q")
    const categoria = params.get("categoria")
    if (q) setSearchTerm(q)
    if (categoria && categoria in CATEGORY_META) setSelectedCategory(categoria)
  }, [])

  // Documentos y vedas se muestran según la categoría seleccionada:
  // "vedas" solo lista vedas, cualquier otra solo documentos, y "all" ambos.
  const showDocuments = selectedCategory !== "vedas"
  const showVedas = selectedCategory === "all" || selectedCategory === "vedas"

  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      const termino = searchTerm.toLowerCase()
      const matchesSearch = textosBusquedaDocumento(idioma, doc).some((campo) => campo.toLowerCase().includes(termino))
      const matchesCategory = selectedCategory === "all" || doc.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [searchTerm, selectedCategory, idioma])

  const filteredVedas = useMemo<VedaData[]>(() => {
    const term = searchTerm.toLowerCase()
    return vedasData.filter((veda) =>
      [...textosBusquedaVeda(idioma, veda), veda.zona, veda.tipoVeda, etiquetaZona(idioma, veda.zona), etiquetaTipoVeda(idioma, veda.tipoVeda)].some((campo) =>
        campo.toLowerCase().includes(term),
      ),
    )
  }, [searchTerm, idioma])

  // Si la descarga falla, se abre el documento en el sitio oficial para no dejar
  // al usuario sin respuesta. Si el navegador bloquea la pestaña, se navega ahí.
  const abrirEnSitioOficial = (doc: DocumentItem) => {
    const ventana = window.open(doc.url, "_blank")
    if (ventana) {
      ventana.opener = null
    } else {
      window.location.assign(doc.url)
    }
  }

  const handleDownload = async (doc: DocumentItem) => {
    try {
      const response = await fetch(`/api/download?file=${encodeURIComponent(doc.url)}`)
      if (!response.ok) {
        abrirEnSitioOficial(doc)
        return
      }
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = window.document.createElement("a")
      a.style.display = "none"
      a.href = url
      a.download = `${doc.title}.pdf`
      window.document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      window.document.body.removeChild(a)
    } catch {
      abrirEnSitioOficial(doc)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 dark:bg-none dark:bg-background">
      <div className="container mx-auto px-4 py-8">
        <PageHeader
          icon={FileText}
          title={t.titulo}
          subtitle={t.subtitulo}
        />

        <AvisoIdioma seccion="normativas" />

        <FilterBar
          searchValue={searchTerm}
          onSearchChange={setSearchTerm}
          searchPlaceholder={t.buscar}
          onClear={
            searchTerm || selectedCategory !== "all"
              ? () => {
                  setSearchTerm("")
                  setSelectedCategory("all")
                }
              : undefined
          }
        >
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="h-9 w-full md:w-56 bg-white border-gray-200 focus:border-teal-400">
              <SelectValue placeholder={t.categoria} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t.todas}</SelectItem>
              {(Object.keys(CATEGORY_META) as LibraryCategory[]).map((cat) => (
                <SelectItem key={cat} value={cat}>
                  <span className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${CATEGORY_META[cat].dot}`} />
                    {categoria(cat).full}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FilterBar>

        {/* Qué es cada tipo de documento y qué significa la fecha de las tarjetas */}
        <details className="group mb-6 rounded-lg border border-teal-200 bg-white/90 text-sm">
          <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 font-medium text-teal-800 hover:bg-teal-50/60 [&::-webkit-details-marker]:hidden">
            <ChevronDown
              className="h-4 w-4 shrink-0 -rotate-90 text-teal-600 transition-transform group-open:rotate-0"
              aria-hidden="true"
            />
            {t.queEs}
          </summary>
          <div className="border-t border-teal-100 px-4 py-3">
            <dl className="grid gap-x-6 gap-y-3 md:grid-cols-2">
              {(Object.keys(CATEGORY_META) as LibraryCategory[]).map((cat) => (
                <div key={cat}>
                  <dt className="flex items-center gap-2 font-semibold text-gray-900">
                    <span className={`h-2.5 w-2.5 rounded-full ${CATEGORY_META[cat].dot}`} aria-hidden="true" />
                    {categoria(cat).full}
                  </dt>
                  <dd className="mt-0.5 text-gray-600">{t.tipos[cat]}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 border-t border-teal-100 pt-3 text-gray-600">{t.fecha}</p>
          </div>
        </details>

        {showDocuments && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDocuments.map((doc) => {
            const meta = CATEGORY_META[doc.category]
            const texto = documentoEnIdioma(idioma, doc)
            return (
              <Card
                key={doc.id}
                className="relative overflow-hidden bg-white/90 backdrop-blur-sm border-teal-200 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              >
                <span className={`absolute left-0 top-0 bottom-0 w-1 ${meta.rail}`} aria-hidden="true" />
                <CardContent className="flex h-full flex-col gap-3 p-5 pl-6">
                  <Badge variant="outline" className={`w-fit text-xs font-semibold ${meta.badge}`}>
                    {categoria(doc.category).short}
                  </Badge>

                  <div className="flex-1">
                    <h3 className="text-base font-semibold leading-snug text-gray-900">{texto.title}</h3>
                    {/* Qué regula el documento, en una línea */}
                    <p className="mt-1.5 text-sm leading-snug text-gray-600">{texto.description}</p>
                  </div>

                  <div className="mt-auto flex items-end justify-between gap-3">
                    <span className="flex flex-col text-sm leading-tight text-gray-500">
                      <span className="text-xs">{doc.fechaReforma ? t.reformado : t.publicado}</span>
                      <span className="tabular-nums">{fechaISO(idioma, doc.date)}</span>
                    </span>
                    {sePuedeDescargar(doc.url) ? (
                      <Button
                        size="sm"
                        onClick={() => handleDownload(doc)}
                        className="bg-teal-600 hover:bg-teal-700"
                      >
                        <Download className="w-4 h-4 mr-1" />
                        {t.descargar}
                      </Button>
                    ) : (
                      // Páginas web y PDF de CONAPESCA: se abren en el sitio oficial
                      <Button asChild size="sm" className="bg-teal-600 hover:bg-teal-700">
                        <a href={doc.url} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-1" />
                          {t.sitioOficial}
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
        )}

        {showDocuments && filteredDocuments.length === 0 && (
          <Card className="bg-white/90 backdrop-blur-sm border-teal-200">
            <CardContent className="p-12 text-center">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{t.sinDocumentos}</h3>
              <p className="text-gray-600">{searchTerm ? t.sinCoincidencias(searchTerm) : t.sinCategoria}</p>
            </CardContent>
          </Card>
        )}

        {showVedas && (
          <div className={showDocuments ? "mt-6" : ""}>
            <VedasList vedas={filteredVedas} />
          </div>
        )}
      </div>
    </div>
  )
}
