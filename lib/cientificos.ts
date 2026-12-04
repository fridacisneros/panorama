// Detección de nombres científicos en texto, para mostrarlos en cursiva.
//
// Sólo se reconocen géneros y epítetos que aparecen en los campos de nombre
// científico de los datos (así "Embarcación menor" o "Pulpo maya" no se toman
// por binomios). Se reconocen:
//   - "Octopus maya", "Doryteuthis (Amerigo) pealeii", "Melongena corona bispinosa"
//   - abreviados: "O. maya" (con un epíteto conocido)
//   - "Mugil spp", "Stomolophus sp": el género va en cursiva y "sp"/"spp" en redonda,
//     como manda la convención.

// Primeras palabras de valores que no son nombres científicos ("Todas las especies").
const NO_GENEROS = new Set(["Todas", "Diferentes", "Varios", "Entre", "Familia"])

const escapar = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
const alternativas = (palabras: Set<string>) =>
  [...palabras].sort((a, b) => b.length - a.length).map(escapar).join("|")

export type Tramo = { texto: string; cursiva: boolean }
export type DetectorCientificos = (texto: string) => Tramo[]

export function crearDetector(valores: Iterable<string | undefined>): DetectorCientificos {
  const generos = new Set<string>()
  const epitetos = new Set<string>()

  for (const valor of valores) {
    if (!valor) continue
    for (const m of valor.matchAll(/\b([A-Z][a-z]+)(?: \(([A-Z][a-z]+)\))? ([a-z]{3,})(?: ([a-z]{3,}))?/g)) {
      if (NO_GENEROS.has(m[1])) continue
      generos.add(m[1])
      if (m[2]) generos.add(m[2])
      if (m[3] !== "spp") epitetos.add(m[3])
      if (m[4]) epitetos.add(m[4])
    }
    for (const m of valor.matchAll(/\b([A-Z][a-z]+) spp?\b/g)) if (!NO_GENEROS.has(m[1])) generos.add(m[1])
    // Abreviados ("L. vannamei"): sólo aportan el epíteto.
    for (const m of valor.matchAll(/\b[A-Z]\. ([a-z]{3,})/g)) epitetos.add(m[1])
  }

  if (generos.size === 0 || epitetos.size === 0) return (texto) => [{ texto, cursiva: false }]

  const G = alternativas(generos)
  const E = alternativas(epitetos)
  // 1: binomio o trinomio (con subgénero opcional); 2: abreviado; 3+4: género + sp/spp.
  const patron = new RegExp(
    `\\b((?:${G})(?: \\((?:${G})\\))? (?:${E})(?: (?:${E}))?)\\b` +
      `|\\b([A-Z]\\. (?:${E}))\\b` +
      `|\\b(${G})( spp?)\\b`,
    "g",
  )

  return (texto) => {
    const tramos: Tramo[] = []
    let ultimo = 0
    for (const m of texto.matchAll(patron)) {
      const inicio = m.index ?? 0
      if (inicio > ultimo) tramos.push({ texto: texto.slice(ultimo, inicio), cursiva: false })
      if (m[3]) {
        tramos.push({ texto: m[3], cursiva: true }, { texto: m[4], cursiva: false })
      } else {
        tramos.push({ texto: m[1] ?? m[2], cursiva: true })
      }
      ultimo = inicio + m[0].length
    }
    if (ultimo < texto.length) tramos.push({ texto: texto.slice(ultimo), cursiva: false })
    return tramos
  }
}
