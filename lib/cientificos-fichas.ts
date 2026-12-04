// Detector de nombres científicos para las fichas: reúne los nombres de las
// pesquerías, de sus especies objetivo y asociadas, de las vedas y de Seafood Watch.
// Va aparte de lib/cientificos.ts para que las páginas de vedas no carguen las fichas.
import { especies } from "@/lib/especies-data"
import { vedasData } from "@/lib/vedas-data"
import { sustentabilidad } from "@/lib/sustentabilidad-data"
import { crearDetector } from "@/lib/cientificos"

function* nombres() {
  for (const e of especies) {
    yield e.nombreCientifico
    const g = e.ficha?.generalidades
    for (const r of [...(g?.especiesObjetivo ?? []), ...(g?.especiesAsociadas ?? [])]) yield r.cientifico
  }
  for (const v of vedasData) yield v.nombreCientifico
  for (const s of Object.values(sustentabilidad)) for (const r of s.seafoodWatch ?? []) yield r.cientifico
}

export const detectarCientificosFichas = crearDetector(nombres())
