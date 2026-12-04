// Estados y su relación con las pesquerías y las vedas (de litoral y de aguas
// continentales), para el mapa de la portada. Las fichas y las vedas no traen un campo de estado: se deducen del texto
// de su zona o región (nombres de estado, abreviaturas como BC/BCS y algunas zonas
// conocidas) y, en las fichas, de los estados que aparecen en sus gráficas por
// estado. Lo que no nombra ningún estado (p. ej. "Litoral del Pacífico") se cuenta
// como de todo el litoral.

import type { Especie, FichaPesqueria } from "@/lib/especies-data"
import type { VedaData } from "@/lib/vedas-data"
import type { ClaveEstado } from "@/lib/mapa-mexico"

export type Litoral = "Litoral del Pacífico" | "Golfo de México y Mar Caribe"

// Zona de veda que corresponde a cada litoral.
export const ZONA_VEDA_LITORAL: Record<Litoral, VedaData["zona"]> = {
  "Litoral del Pacífico": "Océano Pacífico",
  "Golfo de México y Mar Caribe": "Golfo de México y Mar Caribe",
}

// Estados costeros de cada litoral, de norte a sur y de oeste a este.
export const ESTADOS_LITORAL: Record<Litoral, ClaveEstado[]> = {
  "Litoral del Pacífico": ["BCN", "BCS", "SON", "SIN", "NAY", "JAL", "COL", "MIC", "GRO", "OAX", "CHP"],
  "Golfo de México y Mar Caribe": ["TAM", "VER", "TAB", "CAM", "YUC", "ROO"],
}

export const NOMBRES_ESTADO: Record<ClaveEstado, string> = {
  AGU: "Aguascalientes", BCN: "Baja California", BCS: "Baja California Sur", CAM: "Campeche",
  CHH: "Chihuahua", CHP: "Chiapas", COA: "Coahuila", COL: "Colima", DIF: "Ciudad de México",
  DUR: "Durango", GRO: "Guerrero", GUA: "Guanajuato", HID: "Hidalgo", JAL: "Jalisco",
  MEX: "Estado de México", MIC: "Michoacán", MOR: "Morelos", NAY: "Nayarit", NLE: "Nuevo León",
  OAX: "Oaxaca", PUE: "Puebla", QUE: "Querétaro", ROO: "Quintana Roo", SIN: "Sinaloa",
  SLP: "San Luis Potosí", SON: "Sonora", TAB: "Tabasco", TAM: "Tamaulipas", TLA: "Tlaxcala",
  VER: "Veracruz", YUC: "Yucatán", ZAC: "Zacatecas",
}

export function litoralDeEstado(clave: ClaveEstado): Litoral | null {
  for (const [litoral, estados] of Object.entries(ESTADOS_LITORAL) as [Litoral, ClaveEstado[]][]) {
    if (estados.includes(clave)) return litoral
  }
  return null
}

const normalizar = (texto: string) =>
  texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()

// Textos que se reconocen en zonas y regiones, de más a menos específico: cada
// coincidencia se borra antes de buscar las siguientes, para que "Baja California
// Sur" no cuente también como "Baja California".
const PATRONES: [RegExp, ClaveEstado[]][] = [
  // El nombre del litoral completo no apunta a ningún estado (y su "Mar Caribe" no
  // debe contar como Quintana Roo).
  [/golfo de mexico y (mar )?caribe/, []],
  [/peninsula de yucatan/, ["CAM", "YUC", "ROO"]],
  [/peninsula de baja california/, ["BCN", "BCS"]],
  [/alto golfo/, ["BCN", "SON"]],
  [/golfo de california/, ["BCN", "BCS", "SON", "SIN"]],
  [/caribe mexicano|mar caribe/, ["ROO"]],
  [/revillagigedo/, ["COL"]],
  [/guadalupe/, ["BCN"]],
  [/baja california sur|\bbcs\b/, ["BCS"]],
  [/baja california|\bbc\b/, ["BCN"]],
  [/sonora/, ["SON"]],
  [/sinaloa/, ["SIN"]],
  [/nayarit/, ["NAY"]],
  [/jalisco/, ["JAL"]],
  [/colima/, ["COL"]],
  [/michoacan/, ["MIC"]],
  [/guerrero/, ["GRO"]],
  [/oaxaca/, ["OAX"]],
  [/chiapas/, ["CHP"]],
  [/tamaulipas/, ["TAM"]],
  [/veracruz/, ["VER"]],
  [/tabasco/, ["TAB"]],
  [/campeche/, ["CAM"]],
  [/yucatan/, ["YUC"]],
  [/quintana roo/, ["ROO"]],
  // Estados del interior (vedas en aguas continentales).
  [/aguascalientes/, ["AGU"]],
  [/chihuahua/, ["CHH"]],
  [/coahuila/, ["COA"]],
  [/ciudad de mexico|cdmx/, ["DIF"]],
  [/durango/, ["DUR"]],
  [/guanajuato/, ["GUA"]],
  [/hidalgo/, ["HID"]],
  [/estado de mexico/, ["MEX"]],
  [/morelos/, ["MOR"]],
  [/nuevo leon/, ["NLE"]],
  [/puebla/, ["PUE"]],
  [/queretaro/, ["QUE"]],
  [/san luis potosi/, ["SLP"]],
  [/tlaxcala/, ["TLA"]],
  [/zacatecas/, ["ZAC"]],
]

// Zonas y regiones que el reconocimiento por texto leería mal.
const EXCEPCIONES: Record<string, ClaveEstado[]> = {
  // Abarca casi todo el Pacífico: se cuenta como de todo el litoral.
  "Del Golfo de California al Golfo de Tehuantepec": [],
  "Golfo California-Pacífico": [],
  "Golfo California-Pacífico (Zona IV)": [],
  "Sinaloa-Chiapas": ["SIN", "NAY", "JAL", "COL", "MIC", "GRO", "OAX", "CHP"],
  // De Campeche a la frontera con Belice.
  "Campeche-Belice (0-15 millas)": ["CAM", "YUC", "ROO"],
}

// Gráficas por estado que rotulan con un puerto o una zona en vez del estado.
const ROTULOS_GRAFICA: Record<string, ClaveEstado[]> = {
  Ensenada: ["BCN"],
  Mazatlán: ["SIN"],
  "Los Cabos": ["BCS"],
  "Bahía Magdalena": ["BCS"],
}

export function estadosEnTexto(texto: string): ClaveEstado[] {
  if (texto in EXCEPCIONES) return EXCEPCIONES[texto]
  if (texto in ROTULOS_GRAFICA) return ROTULOS_GRAFICA[texto]
  let resto = normalizar(texto)
  const encontrados = new Set<ClaveEstado>()
  for (const [patron, claves] of PATRONES) {
    const global = new RegExp(patron.source, "g")
    if (global.test(resto)) {
      claves.forEach((c) => encontrados.add(c))
      resto = resto.replace(global, " ")
    }
  }
  return [...encontrados]
}

// Rótulos de estado en las gráficas de la ficha.
function rotulosEstado(ficha: FichaPesqueria | undefined): string[] {
  if (!ficha) return []
  const i = ficha.indicadores
  return [
    ...(i?.capturaPorEstado ?? []).flatMap((g) => g.series.map((s) => s.estado)),
    ...(i?.participacionEstados ?? []).map((p) => p.estado),
    ...(i?.participacionPorEspecie ?? []).flatMap((g) => g.estados.map((p) => p.estado)),
    ...(i?.participacionApilada?.estados ?? []).map((p) => p.estado),
    ...(i?.frecuenciaTallas?.paneles ?? []).map((p) => p.estado),
    ...(ficha.status?.rmsPorEstado ?? []).map((f) => f.estado),
  ]
}

// Estados costeros donde se registra la pesquería, sólo dentro de su litoral.
// Vacío = de todo el litoral.
export function estadosDeEspecie(especie: Especie): ClaveEstado[] {
  const delLitoral = ESTADOS_LITORAL[especie.region as Litoral] ?? []
  const claves = new Set(
    [especie.zona ?? "", ...rotulosEstado(especie.ficha)].flatMap(estadosEnTexto),
  )
  return delLitoral.filter((c) => claves.has(c))
}

// Estados que cubre una veda. En las de litoral, sólo estados costeros de ese
// litoral (vacío = de todo el litoral); en las de aguas continentales, cualquier
// estado que nombre su región (vacío = varios estados sin precisar). Las nacionales
// no se asignan a ningún estado.
export function estadosDeVeda(veda: VedaData): ClaveEstado[] {
  if (veda.zona === "Aguas continentales") return estadosEnTexto(veda.region)
  const litoral = (Object.keys(ZONA_VEDA_LITORAL) as Litoral[]).find((l) => ZONA_VEDA_LITORAL[l] === veda.zona)
  if (!litoral) return []
  const claves = new Set(estadosEnTexto(veda.region))
  return ESTADOS_LITORAL[litoral].filter((c) => claves.has(c))
}
