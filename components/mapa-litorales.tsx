"use client"

import { useState, type KeyboardEvent } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Calendar, Droplets, Fish, MousePointerClick } from "lucide-react"
import { useIdioma } from "@/components/idioma-provider"
import { etiquetaRegion } from "@/lib/i18n"
import { MAPA_ALTO, MAPA_ANCHO, TRAZOS_ESTADOS, type ClaveEstado } from "@/lib/mapa-mexico"
import { ESTADOS_LITORAL, litoralDeEstado, NOMBRES_ESTADO, type Litoral } from "@/lib/estados-data"

// Lo arma la portada en el servidor, para no cargar las fichas en el navegador.
export interface EstadoMapa {
  pesquerias: { id: string; nombre: string }[]
  // Vedas de litoral (sólo estados costeros) y de aguas continentales.
  vedas: string[]
  vedasContinentales: string[]
}

export interface ContinentalesMapa {
  total: number
  // Las que no precisan estado ("Múltiples estados", "Pacífico").
  generales: string[]
}

export interface LitoralMapa {
  region: Litoral
  zonaVeda: string
  pesquerias: number
  vedas: number
  // Las que no se desglosan por estado.
  pesqueriasGenerales: number
  vedasGenerales: string[]
}

type Seleccion =
  | { tipo: "litoral"; litoral: Litoral }
  | { tipo: "continentales" }
  | { tipo: "estado"; clave: ClaveEstado }
  | null

const ZONA_CONTINENTAL = "Aguas continentales"

const TEXTOS = {
  es: {
    titulo: "Mapa de litorales y estados",
    instruccion: "Haz clic en un litoral, en las aguas continentales o en un estado para ver sus pesquerías y sus vedas.",
    continentales: "Aguas continentales",
    alcanceContinentales: "Ríos, lagos, presas y lagunas",
    vedasContinentalesEstado: (n: number) =>
      n === 1 ? "1 veda en aguas continentales" : `${n} vedas en aguas continentales`,
    vedasContinentalesGenerales: (n: number) =>
      n === 1 ? "1 veda más no precisa el estado" : `${n} vedas más no precisan el estado`,
    vedasCorto: (n: number) => (n === 1 ? "1 veda" : `${n} vedas`),
    alcance: {
      "Litoral del Pacífico": "De Baja California a Chiapas",
      "Golfo de México y Mar Caribe": "De Tamaulipas a Quintana Roo",
    } as Record<Litoral, string>,
    // Rótulo del mar en pantallas chicas, donde el nombre completo tapa el mapa.
    corto: { "Litoral del Pacífico": "Pacífico", "Golfo de México y Mar Caribe": "Golfo y Caribe" } as Record<Litoral, string>,
    pesquerias: "pesquerías",
    vedas: "vedas",
    elegirEstado: "Elige un estado",
    pesqueriasEstado: (n: number) => (n === 1 ? "1 pesquería con registro en el estado" : `${n} pesquerías con registro en el estado`),
    ningunaPesqueria: "La Carta Nacional Pesquera no registra pesquerías de este estado por separado.",
    pesqueriasGenerales: (n: number) => `${n} pesquerías más se registran para todo el litoral`,
    vedasEstado: (n: number) => (n === 1 ? "1 veda en sus costas" : `${n} vedas en sus costas`),
    ningunaVeda: "Ninguna veda nombra a este estado en particular",
    vedasGenerales: (n: number) => `${n} vedas más aplican a todo el litoral`,
    pesqueriasCorto: (n: number) => (n === 1 ? "1 pesquería" : `${n} pesquerías`),
    nota: "Los estados se toman de la zona de cada ficha y veda y de las gráficas por estado de la Carta Nacional Pesquera.",
  },
  en: {
    titulo: "Map of coasts and states",
    instruccion: "Click a coast, inland waters or a state to see its fisheries and closures.",
    continentales: "Inland waters",
    alcanceContinentales: "Rivers, lakes, reservoirs and lagoons",
    vedasContinentalesEstado: (n: number) =>
      n === 1 ? "1 closure in inland waters" : `${n} closures in inland waters`,
    vedasContinentalesGenerales: (n: number) =>
      n === 1 ? "1 more closure doesn't name the state" : `${n} more closures don't name the state`,
    vedasCorto: (n: number) => (n === 1 ? "1 closure" : `${n} closures`),
    alcance: {
      "Litoral del Pacífico": "From Baja California to Chiapas",
      "Golfo de México y Mar Caribe": "From Tamaulipas to Quintana Roo",
    } as Record<Litoral, string>,
    corto: { "Litoral del Pacífico": "Pacific", "Golfo de México y Mar Caribe": "Gulf & Caribbean" } as Record<Litoral, string>,
    pesquerias: "fisheries",
    vedas: "closures",
    elegirEstado: "Choose a state",
    pesqueriasEstado: (n: number) => (n === 1 ? "1 fishery recorded in the state" : `${n} fisheries recorded in the state`),
    ningunaPesqueria: "The National Fisheries Chart doesn't list any fishery for this state on its own.",
    pesqueriasGenerales: (n: number) => `${n} more fisheries are recorded for the whole coast`,
    vedasEstado: (n: number) => (n === 1 ? "1 closure off its coast" : `${n} closures off its coast`),
    ningunaVeda: "No closure names this state in particular",
    vedasGenerales: (n: number) => `${n} more closures apply to the whole coast`,
    pesqueriasCorto: (n: number) => (n === 1 ? "1 fishery" : `${n} fisheries`),
    nota: "States are taken from the area of each fishery and closure and from the National Fisheries Chart's charts by state.",
  },
}

// Color de cada litoral: relleno del estado, botón del mar y punto de la lista.
const COLOR: Record<Litoral, { relleno: string; fuerte: string; boton: string }> = {
  "Litoral del Pacífico": { relleno: "fill-teal-500", fuerte: "fill-teal-700", boton: "bg-teal-600 hover:bg-teal-700" },
  "Golfo de México y Mar Caribe": { relleno: "fill-cyan-600", fuerte: "fill-blue-800", boton: "bg-cyan-700 hover:bg-cyan-800" },
}

// Estados con vedas en aguas continentales.
const COLOR_CONTINENTAL = { relleno: "fill-amber-400", fuerte: "fill-amber-600", muestra: "bg-amber-500" }

// Rótulo de cada mar, en porcentaje del mapa.
const POSICION_MAR: Record<Litoral, { left: string; top: string }> = {
  "Litoral del Pacífico": { left: "30%", top: "80%" },
  "Golfo de México y Mar Caribe": { left: "80%", top: "24%" },
}

const LITORALES = Object.keys(ESTADOS_LITORAL) as Litoral[]
// Primero los estados del interior y al final los costeros, para que su borde quede encima.
const CLAVES = (Object.keys(TRAZOS_ESTADOS) as ClaveEstado[]).sort(
  (a, b) => Number(litoralDeEstado(a) !== null) - Number(litoralDeEstado(b) !== null),
)

const pulsar = (accion: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault()
    accion()
  }
}

export function MapaLitorales({
  estados,
  litorales,
  continentales,
}: {
  estados: Partial<Record<ClaveEstado, EstadoMapa>>
  litorales: LitoralMapa[]
  continentales: ContinentalesMapa
}) {
  const { idioma } = useIdioma()
  const t = TEXTOS[idioma]
  const [seleccion, setSeleccion] = useState<Seleccion>(null)
  const [encima, setEncima] = useState<ClaveEstado | null>(null)

  const datosLitoral = (l: Litoral) => litorales.find((x) => x.region === l)!
  const numContinentales = (c: ClaveEstado) => estados[c]?.vedasContinentales.length ?? 0
  // Grupo de un estado: su litoral o, si es del interior, las aguas continentales.
  const grupo = (c: ClaveEstado): Litoral | typeof ZONA_CONTINENTAL => litoralDeEstado(c) ?? ZONA_CONTINENTAL
  const clicable = (c: ClaveEstado) => litoralDeEstado(c) !== null || numContinentales(c) > 0
  const grupoActivo =
    seleccion?.tipo === "litoral"
      ? seleccion.litoral
      : seleccion?.tipo === "continentales"
        ? ZONA_CONTINENTAL
        : seleccion?.tipo === "estado"
          ? grupo(seleccion.clave)
          : null

  // El estado seleccionado se dibuja al final para que su borde no quede tapado.
  const orden =
    seleccion?.tipo === "estado" ? [...CLAVES.filter((c) => c !== seleccion.clave), seleccion.clave] : CLAVES

  const claseEstado = (clave: ClaveEstado) => {
    const litoral = litoralDeEstado(clave)
    const elegido = seleccion?.tipo === "estado" && seleccion.clave === clave
    const conContinentales = numContinentales(clave) > 0
    const paleta = litoral ? COLOR[litoral] : COLOR_CONTINENTAL
    let color = elegido ? paleta.fuerte : paleta.relleno
    let atenuado = ""
    if (seleccion?.tipo === "continentales") {
      // Resalta todo estado con vedas continentales, también los costeros.
      if (conContinentales) color = COLOR_CONTINENTAL.relleno
      else atenuado = "opacity-30"
    } else if (seleccion?.tipo === "litoral") {
      if (grupo(clave) !== seleccion.litoral) atenuado = "opacity-30"
    } else if (seleccion?.tipo === "estado" && !elegido) {
      atenuado = grupo(clave) === grupoActivo ? "opacity-60" : "opacity-30"
    }
    return `${color} ${atenuado} cursor-pointer outline-none transition-[fill,opacity] hover:opacity-75 focus-visible:stroke-gray-900 focus-visible:[stroke-width:2]`
  }

  const resumen = (c: ClaveEstado) =>
    litoralDeEstado(c) && seleccion?.tipo !== "continentales"
      ? t.pesqueriasCorto(estados[c]?.pesquerias.length ?? 0)
      : t.vedasContinentalesEstado(numContinentales(c))
  const rotuloEncima = encima ? `${NOMBRES_ESTADO[encima]} · ${resumen(encima)}` : null

  const leyenda: { clave: string; texto: string; muestra: string; activo: boolean; elegir: () => void }[] = [
    ...LITORALES.map((l) => ({
      clave: l,
      texto: etiquetaRegion(idioma, l),
      muestra: COLOR[l].boton.split(" ")[0],
      activo: grupoActivo === l,
      elegir: () => setSeleccion({ tipo: "litoral", litoral: l }),
    })),
    {
      clave: ZONA_CONTINENTAL,
      texto: t.continentales,
      muestra: COLOR_CONTINENTAL.muestra,
      activo: grupoActivo === ZONA_CONTINENTAL,
      elegir: () => setSeleccion({ tipo: "continentales" }),
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
      {/* Mapa */}
      <div className="overflow-hidden rounded-2xl border border-sky-100 bg-sky-50 lg:col-span-3">
        <div className="relative">
          <svg
            viewBox={`-6 -6 ${MAPA_ANCHO + 12} ${MAPA_ALTO + 12}`}
            className="block h-auto w-full"
            role="group"
            aria-label={t.titulo}
          >
            {orden.map((clave) => {
              const nombre = NOMBRES_ESTADO[clave]
              if (!clicable(clave)) {
                return (
                  <path
                    key={clave}
                    d={TRAZOS_ESTADOS[clave]}
                    className={`fill-gray-200 stroke-[hsl(var(--background))] ${seleccion ? "opacity-60" : ""}`}
                    strokeWidth={0.8}
                    strokeLinejoin="round"
                    aria-hidden="true"
                  />
                )
              }
              const elegir = () => setSeleccion({ tipo: "estado", clave })
              return (
                <path
                  key={clave}
                  d={TRAZOS_ESTADOS[clave]}
                  className={`${claseEstado(clave)} stroke-[hsl(var(--background))]`}
                  strokeWidth={0.8}
                  strokeLinejoin="round"
                  role="button"
                  tabIndex={0}
                  aria-label={`${nombre}: ${resumen(clave)}`}
                  aria-pressed={seleccion?.tipo === "estado" && seleccion.clave === clave}
                  onClick={elegir}
                  onKeyDown={pulsar(elegir)}
                  onMouseEnter={() => setEncima(clave)}
                  onMouseLeave={() => setEncima((c) => (c === clave ? null : c))}
                  onFocus={() => setEncima(clave)}
                  onBlur={() => setEncima((c) => (c === clave ? null : c))}
                >
                  <title>{nombre}</title>
                </path>
              )
            })}
          </svg>

          {/* Rótulos de los mares: eligen el litoral completo */}
          {LITORALES.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setSeleccion({ tipo: "litoral", litoral: l })}
              aria-pressed={seleccion?.tipo === "litoral" && seleccion.litoral === l}
              style={POSICION_MAR[l]}
              aria-label={etiquetaRegion(idioma, l)}
              className={`absolute max-w-[36%] -translate-x-1/2 -translate-y-1/2 rounded-full px-2.5 py-1 text-center text-xs font-semibold leading-tight text-white shadow-md transition-colors sm:px-3 sm:py-1.5 sm:text-sm tema-fijo ${
                COLOR[l].boton
              } ${grupoActivo === l ? "ring-2 ring-white ring-offset-2 ring-offset-sky-200" : ""}`}
            >
              <span className="sm:hidden">{t.corto[l]}</span>
              <span className="hidden sm:inline">{etiquetaRegion(idioma, l)}</span>
            </button>
          ))}

          {rotuloEncima && (
            <div className="pointer-events-none absolute left-3 top-3 rounded-md bg-white/90 px-2.5 py-1 text-sm font-medium text-gray-800 shadow-sm">
              {rotuloEncima}
            </div>
          )}
        </div>

        {/* Leyenda: también elige litoral o aguas continentales */}
        <div className="flex flex-wrap gap-x-1 gap-y-1 border-t border-sky-100 px-3 py-2">
          {leyenda.map((x) => (
            <button
              key={x.clave}
              type="button"
              onClick={x.elegir}
              aria-pressed={x.activo}
              className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-white sm:text-sm ${
                x.activo ? "bg-white shadow-sm" : ""
              }`}
            >
              <span className={`h-3 w-3 rounded-sm ${x.muestra}`} aria-hidden="true" />
              {x.texto}
            </button>
          ))}
        </div>
      </div>

      {/* Panel */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm lg:col-span-2" aria-live="polite">
        {seleccion === null && (
          <div className="flex h-full flex-col gap-3">
            <p className="flex items-start gap-2 text-gray-600">
              <MousePointerClick className="mt-0.5 h-5 w-5 flex-shrink-0 text-teal-600" aria-hidden="true" />
              {t.instruccion}
            </p>
            {LITORALES.map((l) => {
              const d = datosLitoral(l)
              return (
                <TarjetaGrupo
                  key={l}
                  titulo={etiquetaRegion(idioma, l)}
                  alcance={t.alcance[l]}
                  onClick={() => setSeleccion({ tipo: "litoral", litoral: l })}
                >
                  <span className="tabular-nums">{d.pesquerias}</span> {t.pesquerias} ·{" "}
                  <span className="tabular-nums">{d.vedas}</span> {t.vedas}
                </TarjetaGrupo>
              )
            })}
            <TarjetaGrupo
              titulo={t.continentales}
              alcance={t.alcanceContinentales}
              onClick={() => setSeleccion({ tipo: "continentales" })}
            >
              <span className="tabular-nums">{continentales.total}</span> {t.vedas}
            </TarjetaGrupo>
          </div>
        )}

        {seleccion?.tipo === "litoral" && (
          <PanelLitoral
            datos={datosLitoral(seleccion.litoral)}
            estados={estados}
            alElegir={(clave) => setSeleccion({ tipo: "estado", clave })}
          />
        )}

        {seleccion?.tipo === "continentales" && (
          <PanelContinentales
            datos={continentales}
            estados={estados}
            alElegir={(clave) => setSeleccion({ tipo: "estado", clave })}
          />
        )}

        {seleccion?.tipo === "estado" && (
          <div className="flex flex-col gap-4">
            <button
              type="button"
              onClick={() => {
                const l = litoralDeEstado(seleccion.clave)
                setSeleccion(l ? { tipo: "litoral", litoral: l } : { tipo: "continentales" })
              }}
              className="inline-flex items-center gap-1 self-start text-sm font-medium text-teal-700 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {litoralDeEstado(seleccion.clave) ? etiquetaRegion(idioma, litoralDeEstado(seleccion.clave)!) : t.continentales}
            </button>
            <h3 className="text-2xl font-bold text-gray-800">{NOMBRES_ESTADO[seleccion.clave]}</h3>
            <PanelEstado
              datos={estados[seleccion.clave] ?? { pesquerias: [], vedas: [], vedasContinentales: [] }}
              litoral={litoralDeEstado(seleccion.clave) ? datosLitoral(litoralDeEstado(seleccion.clave)!) : null}
              continentales={continentales}
            />
          </div>
        )}
      </div>
      <p className="text-xs text-gray-500 lg:col-span-5">{t.nota}</p>
    </div>
  )
}

function TarjetaGrupo({
  titulo,
  alcance,
  onClick,
  children,
}: {
  titulo: string
  alcance: string
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group rounded-xl border border-gray-200 p-4 text-left transition-colors hover:border-teal-300 hover:bg-teal-50"
    >
      <span className="flex items-center justify-between gap-2 font-semibold text-gray-800">
        {titulo}
        <ArrowRight className="h-4 w-4 text-gray-400 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
      <span className="block text-sm text-gray-500">{alcance}</span>
      <span className="mt-2 block text-sm text-gray-600">{children}</span>
    </button>
  )
}

function ListaEstados({
  claves,
  cifra,
  alElegir,
}: {
  claves: ClaveEstado[]
  cifra: (c: ClaveEstado) => number
  alElegir: (clave: ClaveEstado) => void
}) {
  return (
    <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
      {claves.map((clave) => (
        <li key={clave}>
          <button
            type="button"
            onClick={() => alElegir(clave)}
            className="flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left text-sm text-gray-700 hover:bg-teal-50"
          >
            <span>{NOMBRES_ESTADO[clave]}</span>
            <span className="tabular-nums text-xs text-gray-500">{cifra(clave)}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}

function PanelContinentales({
  datos,
  estados,
  alElegir,
}: {
  datos: ContinentalesMapa
  estados: Partial<Record<ClaveEstado, EstadoMapa>>
  alElegir: (clave: ClaveEstado) => void
}) {
  const { idioma, ruta } = useIdioma()
  const t = TEXTOS[idioma]
  const claves = (Object.keys(estados) as ClaveEstado[])
    .filter((c) => (estados[c]?.vedasContinentales.length ?? 0) > 0)
    .sort((a, b) => NOMBRES_ESTADO[a].localeCompare(NOMBRES_ESTADO[b], "es"))
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="text-2xl font-bold text-gray-800">{t.continentales}</h3>
        <p className="text-gray-500">{t.alcanceContinentales}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Pildora href={`${ruta("/vedas")}?zona=${encodeURIComponent(ZONA_CONTINENTAL)}`} icono={Calendar}>
          <span className="tabular-nums">{datos.total}</span> {t.vedas}
        </Pildora>
      </div>
      <div>
        <h4 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">{t.elegirEstado}</h4>
        <ListaEstados claves={claves} cifra={(c) => estados[c]?.vedasContinentales.length ?? 0} alElegir={alElegir} />
      </div>
      {datos.generales.length > 0 && (
        <p className="text-sm">
          <Link
            href={`${ruta("/vedas")}?ids=${datos.generales.join(",")}`}
            className="font-medium text-teal-700 underline-offset-2 hover:underline"
          >
            {t.vedasContinentalesGenerales(datos.generales.length)}
          </Link>
        </p>
      )}
    </div>
  )
}

function Pildora({ href, icono: Icono, children }: { href: string; icono: typeof Fish; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-sm font-medium text-teal-800 hover:bg-teal-100"
    >
      <Icono className="h-4 w-4" aria-hidden="true" />
      {children}
    </Link>
  )
}

function PanelLitoral({
  datos,
  estados,
  alElegir,
}: {
  datos: LitoralMapa
  estados: Partial<Record<ClaveEstado, EstadoMapa>>
  alElegir: (clave: ClaveEstado) => void
}) {
  const { idioma, ruta } = useIdioma()
  const t = TEXTOS[idioma]
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="text-2xl font-bold text-gray-800">{etiquetaRegion(idioma, datos.region)}</h3>
        <p className="text-gray-500">{t.alcance[datos.region]}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Pildora href={`${ruta("/especies")}?region=${encodeURIComponent(datos.region)}`} icono={Fish}>
          <span className="tabular-nums">{datos.pesquerias}</span> {t.pesquerias}
        </Pildora>
        <Pildora href={`${ruta("/vedas")}?zona=${encodeURIComponent(datos.zonaVeda)}`} icono={Calendar}>
          <span className="tabular-nums">{datos.vedas}</span> {t.vedas}
        </Pildora>
      </div>
      <div>
        <h4 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">{t.elegirEstado}</h4>
        <ListaEstados
          claves={ESTADOS_LITORAL[datos.region]}
          cifra={(c) => estados[c]?.pesquerias.length ?? 0}
          alElegir={alElegir}
        />
      </div>
    </div>
  )
}

function PanelEstado({
  datos,
  litoral,
  continentales,
}: {
  datos: EstadoMapa
  // null en los estados del interior: sólo tienen vedas en aguas continentales.
  litoral: LitoralMapa | null
  continentales: ContinentalesMapa
}) {
  const { idioma, ruta } = useIdioma()
  const t = TEXTOS[idioma]
  const enlace = "font-medium text-teal-700 underline-offset-2 hover:underline"
  return (
    <>
      {litoral && (
        <section>
          <h4 className="mb-2 flex items-center gap-2 font-semibold text-gray-800">
            <Fish className="h-4 w-4 text-teal-600" aria-hidden="true" />
            {t.pesqueriasEstado(datos.pesquerias.length)}
          </h4>
          {datos.pesquerias.length > 0 ? (
            <ul className="flex flex-wrap gap-1.5 lg:max-h-60 lg:overflow-y-auto">
              {datos.pesquerias.map((p) => (
                <li key={p.id}>
                  <Link
                    href={ruta(`/especies/${p.id}`)}
                    className="inline-block rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-sm text-teal-800 hover:bg-teal-100"
                  >
                    {p.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-600">{t.ningunaPesqueria}</p>
          )}
          {litoral.pesqueriasGenerales > 0 && (
            <p className="mt-2 text-sm">
              <Link href={`${ruta("/especies")}?region=${encodeURIComponent(litoral.region)}`} className={enlace}>
                {t.pesqueriasGenerales(litoral.pesqueriasGenerales)}
              </Link>
            </p>
          )}
        </section>
      )}
      {litoral && (
        <section>
          <h4 className="mb-2 flex items-center gap-2 font-semibold text-gray-800">
            <Calendar className="h-4 w-4 text-teal-600" aria-hidden="true" />
            {datos.vedas.length > 0 ? (
              <Link href={`${ruta("/vedas")}?ids=${datos.vedas.join(",")}`} className={enlace}>
                {t.vedasEstado(datos.vedas.length)}
              </Link>
            ) : (
              t.ningunaVeda
            )}
          </h4>
          {litoral.vedasGenerales.length > 0 && (
            <p className="text-sm">
              <Link href={`${ruta("/vedas")}?ids=${litoral.vedasGenerales.join(",")}`} className={enlace}>
                {t.vedasGenerales(litoral.vedasGenerales.length)}
              </Link>
            </p>
          )}
        </section>
      )}
      {(datos.vedasContinentales.length > 0 || !litoral) && (
        <section>
          <h4 className="mb-2 flex items-center gap-2 font-semibold text-gray-800">
            <Droplets className="h-4 w-4 text-amber-600" aria-hidden="true" />
            <Link href={`${ruta("/vedas")}?ids=${datos.vedasContinentales.join(",")}`} className={enlace}>
              {t.vedasContinentalesEstado(datos.vedasContinentales.length)}
            </Link>
          </h4>
          {!litoral && continentales.generales.length > 0 && (
            <p className="text-sm">
              <Link href={`${ruta("/vedas")}?ids=${continentales.generales.join(",")}`} className={enlace}>
                {t.vedasContinentalesGenerales(continentales.generales.length)}
              </Link>
            </p>
          )}
        </section>
      )}
    </>
  )
}
