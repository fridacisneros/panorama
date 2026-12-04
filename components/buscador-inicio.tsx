"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Calendar, FileText, Fish, Search, X } from "lucide-react"
import { especies } from "@/lib/especies-data"
import { vedasData } from "@/lib/vedas-data"
import { documents } from "@/lib/normativas-data"
import { useIdioma } from "@/components/idioma-provider"
import { etiquetaRegion, etiquetaTipoVeda, type Idioma } from "@/lib/i18n"
import { etiquetaPesqueria, etiquetaRegionVeda, textosBusquedaVeda } from "@/lib/vedas-data.en"
import { documentoEnIdioma, textosBusquedaDocumento } from "@/lib/normativas-data.en"
import { especiesEnIdioma, especiesObjetivo, textosBusquedaEspecie } from "@/lib/especies-data.en"
import type { EspecieRef } from "@/lib/especies-data"

// Minúsculas y sin acentos, para que "camaron" encuentre "Camarón".
const normalizar = (texto: string) =>
  texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")

type Resultado = {
  clave: string
  titulo: string
  detalle: string
  // Especie objetivo por la que apareció la pesquería, si no fue por su nombre
  // (p. ej. "bosh" → Bagres marinos, por «Bagre, bosh, curuco»).
  sinonimo?: EspecieRef
  href: string
  externo?: boolean
}

type Grupo = {
  nombre: string
  icono: typeof Fish
  resultados: Resultado[]
}

const MAX_POR_GRUPO = 4

const TEXTOS = {
  es: {
    pesquerias: "Pesquerías",
    vedas: "Vedas",
    normas: "Normas",
    nVedas: "vedas",
    etiqueta: "Busca una especie por su nombre común, local o científico, o una veda o norma",
    placeholder: "Pulpo, bosh, Octopus maya, NOM…",
    borrar: "Borrar búsqueda",
    sinResultados: (q: string) =>
      `Sin resultados para “${q}”. Prueba con otro nombre común, local o científico.`,
  },
  en: {
    pesquerias: "Fisheries",
    vedas: "Closures",
    normas: "Regulations",
    nVedas: "closures",
    etiqueta: "Search for a species by its common, local or scientific name, or for a closure or regulation",
    placeholder: "Octopus, bosh, Octopus maya, NOM…",
    borrar: "Clear search",
    sinResultados: (q: string) =>
      `No results for “${q}”. Try another common, local or scientific name (local names are in Spanish).`,
  },
} satisfies Record<Idioma, unknown>

// Buscador de la portada: busca a la vez en pesquerías, vedas y normas y
// lleva directo a cada sección (o al documento oficial).
export function BuscadorInicio() {
  const router = useRouter()
  const { idioma, ruta } = useIdioma()
  const t = TEXTOS[idioma]
  const [consulta, setConsulta] = useState("")
  const [abierto, setAbierto] = useState(false)
  const contenedorRef = useRef<HTMLDivElement>(null)

  // Cerrar al hacer clic fuera del buscador.
  useEffect(() => {
    const alClic = (e: MouseEvent) => {
      if (!contenedorRef.current?.contains(e.target as Node)) setAbierto(false)
    }
    document.addEventListener("mousedown", alClic)
    return () => document.removeEventListener("mousedown", alClic)
  }, [])

  const grupos = useMemo<Grupo[]>(() => {
    const termino = normalizar(consulta.trim())
    if (termino.length < 2) return []
    const coincide = (...textos: (string | undefined)[]) =>
      textos.some((t) => t && normalizar(t).includes(termino))

    // Primero las que coinciden por su nombre; después las que aparecen por un
    // sinónimo (nombre local o científico de una de sus especies objetivo).
    const pesquerias: Resultado[] = especiesEnIdioma(idioma)
      .filter((e) => coincide(...textosBusquedaEspecie(idioma, e)))
      .map((e) => ({
        e,
        sinonimo: coincide(e.nombre)
          ? undefined
          : especiesObjetivo(idioma, e).find((r) => coincide(r.nombre, r.cientifico)),
      }))
      .sort((a, b) => Number(Boolean(a.sinonimo)) - Number(Boolean(b.sinonimo)))
      .slice(0, MAX_POR_GRUPO)
      .map(({ e, sinonimo }) => ({
        clave: `e-${e.id}`,
        titulo: e.nombre,
        detalle: etiquetaRegion(idioma, e.region),
        sinonimo,
        href: ruta(`/especies/${encodeURIComponent(e.id)}`),
      }))

    // Una veda por pesquería: varias regiones de la misma especie se ven juntas en /vedas.
    const vistas = new Set<string>()
    const vedas: Resultado[] = []
    for (const v of vedasData) {
      if (vedas.length >= MAX_POR_GRUPO) break
      if (vistas.has(v.pesqueria) || !coincide(...textosBusquedaVeda(idioma, v))) continue
      vistas.add(v.pesqueria)
      const regiones = vedasData.filter((o) => o.pesqueria === v.pesqueria).length
      vedas.push({
        clave: `v-${v.id}`,
        titulo: etiquetaPesqueria(idioma, v.pesqueria),
        detalle:
          regiones > 1
            ? `${regiones} ${t.nVedas} · ${etiquetaTipoVeda(idioma, v.tipoVeda)}`
            : `${etiquetaRegionVeda(idioma, v.region)} · ${etiquetaTipoVeda(idioma, v.tipoVeda)}`,
        href: `${ruta("/vedas")}?q=${encodeURIComponent(v.pesqueria)}`,
      })
    }

    const normas: Resultado[] = documents
      .filter((d) => coincide(...textosBusquedaDocumento(idioma, d)))
      .slice(0, MAX_POR_GRUPO)
      .map((original) => documentoEnIdioma(idioma, original))
      .map((d) => ({
        clave: `d-${d.id}`,
        titulo: d.title,
        detalle: d.description,
        href: d.url,
        externo: true,
      }))

    return [
      { nombre: t.pesquerias, icono: Fish, resultados: pesquerias },
      { nombre: t.vedas, icono: Calendar, resultados: vedas },
      { nombre: t.normas, icono: FileText, resultados: normas },
    ].filter((g) => g.resultados.length > 0)
    // `ruta` y `t` sólo dependen del idioma.
  }, [consulta, idioma])

  const primero = grupos[0]?.resultados[0]
  const mostrarPanel = abierto && consulta.trim().length >= 2

  const enviar = (e: React.FormEvent) => {
    e.preventDefault()
    if (!primero) return
    if (primero.externo) window.open(primero.href, "_blank", "noopener,noreferrer")
    else router.push(primero.href)
  }

  return (
    <div ref={contenedorRef} className="relative mx-auto w-full max-w-2xl text-left">
      <form onSubmit={enviar} role="search">
        <label htmlFor="buscador-inicio" className="sr-only">
          {t.etiqueta}
        </label>
        <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-black/5 focus-within:ring-2 focus-within:ring-teal-300">
          <Search className="h-5 w-5 flex-shrink-0 text-teal-600" aria-hidden="true" />
          <input
            id="buscador-inicio"
            type="search"
            value={consulta}
            onChange={(e) => {
              setConsulta(e.target.value)
              setAbierto(true)
            }}
            onFocus={() => setAbierto(true)}
            onKeyDown={(e) => e.key === "Escape" && setAbierto(false)}
            placeholder={t.placeholder}
            autoComplete="off"
            className="w-full bg-transparent text-base text-gray-900 placeholder:text-gray-400 focus:outline-none md:text-lg [&::-webkit-search-cancel-button]:hidden"
          />
          {consulta && (
            <button
              type="button"
              onClick={() => setConsulta("")}
              className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
              aria-label={t.borrar}
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </form>

      {mostrarPanel && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 max-h-[60vh] overflow-y-auto rounded-2xl bg-white p-2 text-gray-900 shadow-2xl ring-1 ring-black/5">
          {grupos.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-gray-500">
              {t.sinResultados(consulta.trim())}
            </p>
          ) : (
            grupos.map(({ nombre, icono: Icono, resultados }) => (
              <div key={nombre} className="py-1">
                <p className="flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-teal-700">
                  <Icono className="h-3.5 w-3.5" aria-hidden="true" />
                  {nombre}
                </p>
                {resultados.map((r) => {
                  const contenido = (
                    <>
                      <span className="block truncate text-sm font-medium">{r.titulo}</span>
                      <span className="block truncate text-xs text-gray-500">
                        {r.sinonimo && (
                          <>
                            {r.sinonimo.nombre} (<i>{r.sinonimo.cientifico}</i>) ·{" "}
                          </>
                        )}
                        {r.detalle}
                      </span>
                    </>
                  )
                  const clase = "block rounded-lg px-3 py-2 hover:bg-teal-50 focus:bg-teal-50 focus:outline-none"
                  return r.externo ? (
                    <a key={r.clave} href={r.href} target="_blank" rel="noopener noreferrer" className={clase}>
                      {contenido}
                    </a>
                  ) : (
                    <Link key={r.clave} href={r.href} className={clase} onClick={() => setAbierto(false)}>
                      {contenido}
                    </Link>
                  )
                })}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
