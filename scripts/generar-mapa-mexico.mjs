// Genera lib/mapa-mexico.ts: el contorno de cada estado de México como trazo SVG.
//
// Fuente: Natural Earth, "Admin 1 – States, Provinces" 1:10m (dominio público).
//   curl -LO https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_1_states_provinces.geojson
//   node scripts/generar-mapa-mexico.mjs ne_10m_admin_1_states_provinces.geojson
//
// Simplifica cada contorno (Douglas-Peucker), descarta islas muy chicas y proyecta
// con una equirrectangular centrada en 24° N, suficiente para un mapa de este tamaño.
import fs from "node:fs"

const entrada = process.argv[2]
if (!entrada) {
  console.error("Uso: node scripts/generar-mapa-mexico.mjs <ne_10m_admin_1_states_provinces.geojson>")
  process.exit(1)
}

const TOLERANCIA = 0.025 // grados
const AREA_MINIMA = 0.004 // grados² (~45 km²)
const COS = Math.cos((24 * Math.PI) / 180)
const LON_MIN = -118.5
const LAT_MAX = 32.8
const ESCALA = 26 // unidades por grado de latitud

const proyectar = ([lon, lat]) => [(lon - LON_MIN) * COS * ESCALA, (LAT_MAX - lat) * ESCALA]

function simplificar(puntos) {
  if (puntos.length < 3) return puntos
  const conservar = new Uint8Array(puntos.length)
  conservar[0] = conservar[puntos.length - 1] = 1
  const pila = [[0, puntos.length - 1]]
  while (pila.length) {
    const [a, b] = pila.pop()
    const [ax, ay] = puntos[a]
    const [bx, by] = puntos[b]
    const dx = bx - ax
    const dy = by - ay
    const largo = Math.hypot(dx, dy)
    let maxima = 0
    let indice = -1
    for (let i = a + 1; i < b; i++) {
      const [px, py] = puntos[i]
      const d = largo === 0 ? Math.hypot(px - ax, py - ay) : Math.abs(dy * px - dx * py + bx * ay - by * ax) / largo
      if (d > maxima) {
        maxima = d
        indice = i
      }
    }
    if (maxima > TOLERANCIA && indice > 0) {
      conservar[indice] = 1
      pila.push([a, indice], [indice, b])
    }
  }
  return puntos.filter((_, i) => conservar[i])
}

const area = (anillo) => {
  let s = 0
  for (let i = 0; i < anillo.length - 1; i++) s += anillo[i][0] * anillo[i + 1][1] - anillo[i + 1][0] * anillo[i][1]
  return Math.abs(s / 2)
}

const datos = JSON.parse(fs.readFileSync(entrada, "utf8"))
const trazos = {}
let ancho = 0
let alto = 0
for (const f of datos.features) {
  const iso = f.properties.iso_3166_2
  if (f.properties.adm0_a3 !== "MEX" || !/^MX-[A-Z]{3}$/.test(iso)) continue
  const poligonos = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates
  let d = ""
  for (const [exterior] of poligonos) {
    if (area(exterior) < AREA_MINIMA) continue
    // En dos mitades, para que un anillo cerrado no se reduzca a un segmento.
    const mitad = Math.floor(exterior.length / 2)
    const anillo = [...simplificar(exterior.slice(0, mitad + 1)), ...simplificar(exterior.slice(mitad)).slice(1)]
    const puntos = anillo
      .map(proyectar)
      .map(([x, y]) => {
        ancho = Math.max(ancho, x)
        alto = Math.max(alto, y)
        return [Math.round(x * 10) / 10, Math.round(y * 10) / 10]
      })
      .filter((p, i, arr) => i === 0 || p[0] !== arr[i - 1][0] || p[1] !== arr[i - 1][1])
    if (puntos.length < 4) continue
    d += "M" + puntos.slice(0, -1).map((p) => p.join(",")).join("L") + "Z"
  }
  trazos[iso.slice(3)] = d
}

const claves = Object.keys(trazos).sort()
const salida = `// Generado por scripts/generar-mapa-mexico.mjs a partir de Natural Earth (dominio público).
// No editar a mano.

export type ClaveEstado =
${claves.map((c) => `  | "${c}"`).join("\n")}

export const MAPA_ANCHO = ${Math.ceil(ancho)}
export const MAPA_ALTO = ${Math.ceil(alto)}

// Contorno de cada estado (clave ISO 3166-2 sin el prefijo "MX-").
export const TRAZOS_ESTADOS: Record<ClaveEstado, string> = {
${claves.map((c) => `  ${c}: "${trazos[c]}",`).join("\n")}
}
`
fs.writeFileSync(new URL("../lib/mapa-mexico.ts", import.meta.url), salida)
console.log(`lib/mapa-mexico.ts: ${claves.length} estados, ${Math.ceil(ancho)}×${Math.ceil(alto)}, ${salida.length} bytes`)
