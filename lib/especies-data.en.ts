// Versión en inglés de las fichas (lib/especies-data.ts). Cada pesquería traducida
// tiene su archivo en lib/fichas-en/{id}.ts con la misma forma que los datos, pero
// sólo con los textos: los números, colores, rutas y nombres científicos salen del
// original. Lo que no esté traducido (un campo, un renglón o la ficha entera) se
// muestra en español, así que se puede traducir por partes.

import { especies, type Especie, type EspecieRef } from "@/lib/especies-data"
import type { Idioma } from "@/lib/i18n"
import { FICHAS_EN } from "@/lib/fichas-en"

// Misma forma que `T` pero sólo con textos, todos opcionales. En los arreglos, cada
// renglón va en la misma posición que en el original; `null` lo deja en español.
export type Traduccion<T> = T extends string
  ? string
  : T extends readonly (infer E)[]
    ? (Traduccion<E> | null)[]
    : T extends object
      ? { [K in keyof T]?: Traduccion<NonNullable<T[K]>> }
      : never

export type TraduccionEspecie = Traduccion<
  Pick<Especie, "nombre" | "zona" | "captura" | "descripcion"> & { ficha: NonNullable<Especie["ficha"]> }
>

function fusionar<T>(original: T, traduccion: unknown): T {
  if (traduccion == null || original == null) return original
  if (typeof original === "string") return (typeof traduccion === "string" ? traduccion : original) as T
  if (Array.isArray(original)) {
    if (!Array.isArray(traduccion)) return original
    return original.map((x, i) => fusionar(x, traduccion[i])) as T
  }
  if (typeof original === "object" && typeof traduccion === "object") {
    const r: Record<string, unknown> = { ...(original as Record<string, unknown>) }
    for (const [k, v] of Object.entries(traduccion as Record<string, unknown>)) {
      if (k in r) r[k] = fusionar(r[k], v)
    }
    return r as T
  }
  return original
}

const cache = new Map<string, Especie>()

// La pesquería con sus textos en el idioma pedido.
export function especieEnIdioma(idioma: Idioma, especie: Especie): Especie {
  const t = idioma === "en" ? FICHAS_EN[especie.id] : undefined
  if (!t) return especie
  let r = cache.get(especie.id)
  if (!r) {
    const { ficha, ...resto } = t
    r = { ...fusionar(especie, resto), ficha: fusionar(especie.ficha, ficha) }
    cache.set(especie.id, r)
  }
  return r
}

const listaEn = especies.map((e) => especieEnIdioma("en", e))

// Todas las pesquerías publicadas, en el idioma pedido (mismo orden que `especies`).
export const especiesEnIdioma = (idioma: Idioma): Especie[] => (idioma === "en" ? listaEn : especies)

// Especies objetivo de la ficha («Bagre, bosh, curuco» · Ariopsis felis). Sus nombres
// locales sirven de sinónimos al buscar. En inglés van también los renglones en
// español, para que "bosh" o "curuco" funcionen en los dos idiomas.
export function especiesObjetivo(idioma: Idioma, especie: Especie): EspecieRef[] {
  const propias = especie.ficha?.generalidades?.especiesObjetivo ?? []
  if (idioma === "es") return propias
  const original = especies.find((e) => e.id === especie.id)
  return [...propias, ...(original?.ficha?.generalidades?.especiesObjetivo ?? [])]
}

// Textos en los que se busca una pesquería: nombre, nombre científico, zona y las
// especies objetivo de su ficha (nombres comunes y locales, y científicos). En
// inglés se busca también por el nombre en español (así "pulpo" y "octopus"
// encuentran la misma ficha).
export function textosBusquedaEspecie(idioma: Idioma, especie: Especie): string[] {
  const objetivo = especiesObjetivo(idioma, especie).flatMap((r) => [r.nombre, r.cientifico])
  const base = [especie.nombre, especie.nombreCientifico ?? "", especie.zona ?? "", ...objetivo]
  if (idioma === "es") return base
  const original = especies.find((e) => e.id === especie.id)
  return original ? [...base, original.nombre, original.zona ?? ""] : base
}

// Para el aviso de idioma: si la ficha ya está en inglés.
export const fichaTraducida = (id: string) => id in FICHAS_EN
