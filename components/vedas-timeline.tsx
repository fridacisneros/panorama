"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { Fish, MapPin, Clock, X, ExternalLink, ChevronRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { type VedaData, isVedaActive } from "@/lib/vedas-data"
import { useIdioma } from "@/components/idioma-provider"
import { CientificoVeda } from "@/components/texto-cientifico"
import { MESES_CORTOS, etiquetaTipoVeda, etiquetaZona, fechaDiaMes, type Idioma } from "@/lib/i18n"
import { etiquetaPesqueria, etiquetaRegionVeda } from "@/lib/vedas-data.en"

// id de veda → fichas de las pesquerías vinculadas (lib/vinculos-data.ts), con el
// nombre ya en el idioma de la página.
export type FichasPorVeda = Record<string, { id: string; nombre: string }[]>

interface VedasTimelineProps {
  vedas: VedaData[]
  fichasPorVeda?: FichasPorVeda
}

const TEXTOS = {
  es: {
    sinVedas: "Sin vedas",
    sinCoincidencias: "No hay vedas que coincidan con los filtros seleccionados.",
    clic: "Clic en una barra para ver el detalle",
    hoy: "Hoy",
    leyenda: "Leyenda",
    cerrar: "Cerrar detalle",
    activa: "ACTIVA",
    inactiva: "INACTIVA",
    verDOF: "Ver DOF",
    verFicha: "Ver ficha",
    verFichaAria: (nombre: string) => `Ver la ficha de la pesquería ${nombre}`,
    todoElAño: "Todo el año",
    pie: (especies: number, vedas: number) =>
      `${especies} ${especies === 1 ? "especie" : "especies"} · ${vedas} ${vedas === 1 ? "veda" : "vedas"}. Las especies con vedas en varias regiones tienen una barra por región.`,
  },
  en: {
    sinVedas: "No closures",
    sinCoincidencias: "No closures match the selected filters.",
    clic: "Click a bar to see the details",
    hoy: "Today",
    leyenda: "Legend",
    cerrar: "Close details",
    activa: "ACTIVE",
    inactiva: "INACTIVE",
    verDOF: "See DOF",
    verFicha: "See profile",
    verFichaAria: (nombre: string) => `See the ${nombre} fishery profile`,
    todoElAño: "All year",
    pie: (especies: number, vedas: number) =>
      `${especies} ${especies === 1 ? "species" : "species"} · ${vedas} ${vedas === 1 ? "closure" : "closures"}. Species with closures in several regions have one bar per region.`,
  },
} satisfies Record<Idioma, unknown>

// Color de la barra según el tipo de veda. La variable lleva además rayas, porque
// sus fechas se ajustan cada temporada y para no depender solo del color.
const TIPOS = ["Permanente", "Temporal Fija", "Temporal Variable"] as const
const tipoColor: Record<string, string> = {
  Permanente: "bg-red-600",
  "Temporal Fija": "bg-orange-500",
  "Temporal Variable": "bg-amber-400",
}
const rayas = "repeating-linear-gradient(135deg, rgba(255,255,255,0.55) 0 3px, transparent 3px 7px)"
const estiloTipo = (tipo: string) => (tipo === "Temporal Variable" ? { backgroundImage: rayas } : undefined)

// Periodos de una veda en texto ("01/05–30/06 · …" o "Todo el año").
function textoPeriodos(veda: VedaData, idioma: Idioma, todoElAño: string): string {
  if (veda.tipoVeda === "Permanente") return todoElAño
  return [
    [veda.fechaInicio1, veda.fechaTermino1],
    [veda.fechaInicio2, veda.fechaTermino2],
    [veda.fechaInicio3, veda.fechaTermino3],
  ]
    .filter(([a, b]) => a && b)
    .map(([a, b]) => `${fechaDiaMes(idioma, a)}–${fechaDiaMes(idioma, b)}`)
    .join(" · ")
}

// Fracción del año (0..1) para una fecha "MM-DD". Se usa un año no bisiesto fijo
// porque las vedas se repiten el mismo día y mes cada año.
function fraccionAnual(dateStr: string): number | null {
  const m = dateStr?.match(/^(\d{2})-(\d{2})$/)
  if (!m) return null
  const cur = Date.UTC(2001, +m[1] - 1, +m[2])
  return (cur - Date.UTC(2001, 0, 1)) / (Date.UTC(2002, 0, 1) - Date.UTC(2001, 0, 1))
}

// Devuelve los segmentos {left, width} en % para una veda (maneja varios periodos y cruce de año).
function segmentos(veda: VedaData): { left: number; width: number }[] {
  if (veda.tipoVeda === "Permanente") return [{ left: 0, width: 100 }]

  const periodos: [string, string][] = [
    [veda.fechaInicio1, veda.fechaTermino1],
    [veda.fechaInicio2, veda.fechaTermino2],
    [veda.fechaInicio3, veda.fechaTermino3],
  ]

  const segs: { left: number; width: number }[] = []
  for (const [ini, fin] of periodos) {
    const s = fraccionAnual(ini)
    const e = fraccionAnual(fin)
    if (s == null || e == null) continue
    if (e >= s) {
      segs.push({ left: s * 100, width: Math.max((e - s) * 100, 1.2) })
    } else {
      // cruza el fin de año: se parte en dos
      segs.push({ left: s * 100, width: (1 - s) * 100 })
      segs.push({ left: 0, width: Math.max(e * 100, 1.2) })
    }
  }
  return segs
}

export function VedasTimeline({ vedas, fichasPorVeda = {} }: VedasTimelineProps) {
  const { idioma, ruta } = useIdioma()
  const t = TEXTOS[idioma]
  const [seleccion, setSeleccion] = useState<VedaData | null>(null)
  const [hoy, setHoy] = useState<{ fraccion: number; dia: number; mes: number } | null>(null)

  // El marcador de "hoy" se calcula tras el montaje para evitar desajustes SSR.
  useEffect(() => {
    const d = new Date()
    const start = Date.UTC(d.getFullYear(), 0, 1)
    const end = Date.UTC(d.getFullYear() + 1, 0, 1)
    const cur = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())
    setHoy({ fraccion: (cur - start) / (end - start), dia: d.getDate(), mes: d.getMonth() })
  }, [])

  // Una fila por especie (nombre común + científico) y, dentro, una barra por
  // cada veda de esa especie (una por región), ordenadas por región.
  const filas = useMemo(() => {
    const grupos = new Map<string, VedaData[]>()
    for (const v of vedas) {
      const clave = `${v.pesqueria}|${v.nombreCientifico}`
      grupos.set(clave, [...(grupos.get(clave) ?? []), v])
    }
    return [...grupos.entries()]
      .map(([clave, lista]) => ({
        clave,
        nombre: etiquetaPesqueria(idioma, lista[0].pesqueria),
        cientifico: lista[0].nombreCientifico,
        barras: [...lista]
          .sort((x, y) => etiquetaRegionVeda(idioma, x.region).localeCompare(etiquetaRegionVeda(idioma, y.region), idioma))
          .map((veda) => ({ veda, segs: segmentos(veda) })),
      }))
      .sort(
        (x, y) =>
          x.nombre.localeCompare(y.nombre, idioma, { sensitivity: "base" }) || x.cientifico.localeCompare(y.cientifico, "es"),
      )
  }, [vedas, idioma])

  const gridBg =
    "repeating-linear-gradient(to right, transparent, transparent calc(100%/12 - 1px), rgba(15,23,42,0.08) calc(100%/12 - 1px), rgba(15,23,42,0.08) calc(100%/12))"

  if (vedas.length === 0) {
    return (
      <Card className="bg-white/90 backdrop-blur-sm border-teal-200">
        <CardContent className="p-12 text-center">
          <Fish className="mx-auto mb-4 h-12 w-12 text-gray-400" />
          <h3 className="mb-2 text-lg font-semibold text-gray-900">{t.sinVedas}</h3>
          <p className="text-gray-600">{t.sinCoincidencias}</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {/* Detalle de la veda seleccionada */}
      {seleccion && (
        <Card className="border-teal-300 bg-teal-50/60">
          <CardContent className="relative p-5">
            <button
              onClick={() => setSeleccion(null)}
              className="absolute right-3 top-3 text-gray-400 hover:text-gray-700"
              aria-label={t.cerrar}
            >
              <X className="h-4 w-4" />
            </button>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <h3 className="flex items-center text-lg font-bold text-gray-900">
                <Fish className="mr-2 h-4 w-4 text-teal-600" />
                {etiquetaPesqueria(idioma, seleccion.pesqueria)}
              </h3>
              <Badge className={isVedaActive(seleccion) ? "bg-red-100 text-red-800" : "bg-gray-100 text-gray-700"}>
                {isVedaActive(seleccion) ? t.activa : t.inactiva}
              </Badge>
              <Badge variant="outline">{etiquetaTipoVeda(idioma, seleccion.tipoVeda)}</Badge>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-sm text-gray-700">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                {seleccion.nombreCientifico && (
                  <>
                    <span className="text-gray-600"><CientificoVeda texto={seleccion.nombreCientifico} /></span>
                    <span className="text-gray-400">·</span>
                  </>
                )}
                <MapPin className="h-4 w-4 shrink-0 text-teal-600" />
                <span>{etiquetaRegionVeda(idioma, seleccion.region)} · {etiquetaZona(idioma, seleccion.zona)}</span>
              </div>
              {seleccion.enlaceDOF && (
                <a
                  href={seleccion.enlaceDOF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 transition-colors hover:bg-blue-100 hover:border-blue-300"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {t.verDOF}
                </a>
              )}
            </div>
            <div className="mt-2 flex items-center gap-2 text-sm text-gray-700">
              <Clock className="h-4 w-4 shrink-0 text-teal-600" />
              {textoPeriodos(seleccion, idioma, t.todoElAño)}
            </div>
            {/* Ficha de la pesquería a la que pertenece la veda (una o varias) */}
            {(fichasPorVeda[seleccion.id]?.length ?? 0) > 0 && (
              <div className="mt-3 flex flex-wrap gap-2 border-t border-teal-200/70 pt-3">
                {fichasPorVeda[seleccion.id].map((f) => (
                  <Link
                    key={f.id}
                    href={ruta(`/especies/${encodeURIComponent(f.id)}`)}
                    aria-label={t.verFichaAria(f.nombre)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-teal-200 bg-white px-3 py-1.5 text-xs font-medium text-teal-700 transition-colors hover:border-teal-300 hover:bg-teal-50"
                  >
                    <Fish className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.verFicha}: {f.nombre}
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Línea de tiempo: una fila por especie */}
      <Card className="bg-white/90 backdrop-blur-sm border-teal-200">
        <CardContent className="p-4">
          <div className="max-h-[70vh] overflow-auto">
            <div className="min-w-[720px] pr-1">
              {/* Encabezado fijo: leyenda, meses y rótulo de hoy */}
              <div className="sticky top-0 z-20 bg-white pb-1">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-b border-gray-100 pb-2 text-xs text-gray-700 sm:text-sm">
                  <span className="sr-only">{t.leyenda}:</span>
                  {TIPOS.map((tipo) => (
                    <span key={tipo} className="flex items-center gap-2">
                      <span className={`h-3 w-5 rounded-sm ${tipoColor[tipo]}`} style={estiloTipo(tipo)} aria-hidden="true" />
                      {etiquetaTipoVeda(idioma, tipo)}
                    </span>
                  ))}
                  <span className="flex items-center gap-2">
                    <span className="h-3.5 border-l-2 border-teal-700" aria-hidden="true" />
                    {t.hoy}
                  </span>
                  <span className="ml-auto text-xs text-gray-500">{t.clic}</span>
                </div>
                <div className="flex pt-7">
                  <div className="w-[15rem] shrink-0 sm:w-[20rem]" />
                  <div className="relative grid flex-1 grid-cols-12">
                    {MESES_CORTOS[idioma].map((m) => (
                      <div key={m} className="text-center text-xs font-medium text-gray-500">
                        {m}
                      </div>
                    ))}
                    {hoy != null && (
                      <div className="pointer-events-none absolute -top-7 bottom-0" style={{ left: `${hoy.fraccion * 100}%` }}>
                        <span
                          className={`absolute top-0 whitespace-nowrap rounded bg-teal-700 px-1.5 py-0.5 text-[11px] font-semibold text-white ${
                            hoy.fraccion < 0.06 ? "left-0 -translate-x-px" : hoy.fraccion > 0.94 ? "right-0 translate-x-px" : "-translate-x-1/2"
                          }`}
                        >
                          {t.hoy} · {hoy.dia} {MESES_CORTOS[idioma][hoy.mes]}
                        </span>
                        <span className="absolute bottom-0 top-5 -translate-x-1/2 border-l-2 border-teal-700" />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="relative">
                {/* Línea de hoy sobre todas las filas */}
                {hoy != null && (
                  <div className="pointer-events-none absolute inset-y-0 left-[15rem] right-0 z-10 sm:left-[20rem]" aria-hidden="true">
                    <div className="absolute inset-y-0 -translate-x-1/2 border-l-2 border-teal-700" style={{ left: `${hoy.fraccion * 100}%` }} />
                  </div>
                )}

                {filas.map(({ clave, nombre, cientifico, barras }) => (
                  <div key={clave} className="flex items-start border-b border-gray-100 py-1">
                    <div className="w-32 shrink-0 pr-2 sm:w-44" title={nombre}>
                      <span className="block truncate text-xs font-medium text-gray-800 sm:text-sm">{nombre}</span>
                      {cientifico && (
                        <span className="block truncate text-[10px] leading-tight text-gray-500 sm:text-xs">
                          <CientificoVeda texto={cientifico} />
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      {barras.map(({ veda, segs }) => {
                        const region = etiquetaRegionVeda(idioma, veda.region)
                        const periodos = textoPeriodos(veda, idioma, t.todoElAño)
                        const sel = seleccion?.id === veda.id
                        return (
                          <button
                            key={veda.id}
                            onClick={() => setSeleccion(veda)}
                            aria-label={`${nombre} · ${region} · ${etiquetaTipoVeda(idioma, veda.tipoVeda)} · ${periodos}`}
                            aria-pressed={sel}
                            title={`${region} · ${periodos}`}
                            className={`flex w-full items-center rounded text-left transition-colors hover:bg-teal-50 ${sel ? "bg-teal-100" : ""}`}
                          >
                            <span className="w-28 shrink-0 truncate pr-2 text-[11px] text-gray-600 sm:w-36 sm:text-xs">{region}</span>
                            <span className="relative h-4 flex-1 rounded" style={{ backgroundImage: gridBg }}>
                              {segs.map((seg, i) => (
                                <span
                                  key={i}
                                  className={`absolute inset-y-0.5 rounded-sm ${tipoColor[veda.tipoVeda] ?? "bg-gray-400"}`}
                                  style={{ left: `${seg.left}%`, width: `${seg.width}%`, ...estiloTipo(veda.tipoVeda) }}
                                />
                              ))}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500">{t.pie(filas.length, vedas.length)}</p>
        </CardContent>
      </Card>
    </div>
  )
}
