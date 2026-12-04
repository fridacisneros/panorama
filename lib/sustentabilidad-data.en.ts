// Versión en inglés de los textos de lib/sustentabilidad-data.ts. Los nombres de
// las pesquerías y los FIP ya están en inglés (son los de MSC y FisheryProgress);
// aquí sólo van las notas, los detalles y la tabla de Seafood Watch. Lo que no
// esté en estas tablas se muestra en español.

import { sustentabilidadDe, type Sustentabilidad } from "@/lib/sustentabilidad-data"
import type { Idioma } from "@/lib/i18n"

// Nombre común de cada especie de Seafood Watch, por nombre científico (el nombre
// en español se repite entre especies distintas, p. ej. "Jaiba azul"). Mismos
// nombres que en las fichas en inglés.
const ESPECIES: Record<string, string> = {
  "Epinephelus morio": "Red grouper",
  "Mycteroperca bonaci": "Black grouper",
  "Octopus maya": "Mexican four-eyed octopus",
  "Octopus americanus (O. vulgaris)": "Common octopus",
  "Callinectes sapidus": "Blue crab",
  "Penaeus aztecus": "Brown shrimp",
  "Penaeus duorarum": "Pink shrimp",
  "Lutjanus campechanus": "Northern red snapper",
  "Ocyurus chrysurus": "Yellowtail snapper",
  "Panulirus argus": "Caribbean spiny lobster",
  "Coryphaena hippurus": "Common dolphinfish",
  "Argopecten ventricosus": "Pacific calico scallop",
  "Callinectes bellicosus": "Warrior swimming crab",
  "Callinectes arcuatus": "Arched swimming crab",
  "Thunnus albacares": "Yellowfin tuna",
  "Thunnus orientalis": "Pacific bluefin tuna",
  "Litopenaeus stylirostris": "Blue shrimp",
  "Litopenaeus vannamei": "White shrimp",
  "Farfantepenaeus californiensis": "Brown shrimp",
}

// Zonas, artes de pesca y textos sueltos, por su valor en español.
const TEXTOS: Record<string, string> = {
  // Zonas
  "Golfo de México": "Gulf of Mexico",
  "Campeche y Yucatán": "Campeche and Yucatán",
  "Quintana Roo sur": "Southern Quintana Roo",
  "Yucatán y Quintana Roo norte": "Yucatán and northern Quintana Roo",
  "Pacífico nororiental (todas las flotas)": "Northeastern Pacific (all fleets)",
  "Pacífico oriental (todas las flotas)": "Eastern Pacific (all fleets)",
  "Bahía Magdalena": "Bahía Magdalena",
  México: "Mexico",
  "Costa occidental de Baja California": "West coast of Baja California",
  "Sinaloa norte-centro": "Northern and central Sinaloa",
  "Sinaloa sur y Nayarit": "Southern Sinaloa and Nayarit",
  "Alto Golfo de California": "Upper Gulf of California",
  "Golfo de Tehuantepec": "Gulf of Tehuantepec",
  // Artes de pesca
  "Palangre de fondo": "Bottom longline",
  "Palangre de profundidad": "Deep-water longline",
  "Palangre a la deriva": "Drifting longline",
  Gareteo: "Drift fishing (gareteo)",
  "Aros jaiberos": "Crab rings",
  Atarraya: "Cast net",
  "Trampas (charangas)": "Traps (charangas)",
  Trampas: "Traps",
  "Red de arrastre de fondo": "Bottom trawl",
  "Líneas de mano": "Handlines",
  Buceo: "Diving",
  "Red de cerco con lances sobre delfín": "Purse seine, dolphin sets",
  "Red de cerco sobre cardúmenes libres": "Purse seine, free-school sets",
  "Red de cerco con plantados (FAD)": "Purse seine, FAD sets",
  "Engorda en encierros marinos": "Ranching in sea pens",
  Suripera: "Suripera net",
  "Redes agalleras": "Gillnets",
  "Red Magdalena (arrastre artesanal)": "Magdalena net (artisanal trawl)",
  // Notas y detalles
  "Octopus maya y O. americanus, pesca con gareteo.": "Octopus maya and O. americanus, caught by drift fishing (gareteo).",
  "La pesquería de langosta de Sian Ka'an y Banco Chinchorro obtuvo la certificación MSC en 2012, pero ya no aparece en el registro actual del MSC.":
    "The Sian Ka'an and Banco Chinchorro lobster fishery was MSC certified in 2012, but no longer appears in the current MSC register.",
  "Sólo langosta roja (Panulirus interruptus)": "Red rock lobster only (Panulirus interruptus)",
  "Langosta roja con trampas en la costa del Pacífico de Baja California y Baja California Sur. Certificada desde 2004; vigente hasta el 29/06/2027. No incluye a la langosta azul ni a la verde, objeto de esta ficha.":
    "Red rock lobster caught with traps on the Pacific coast of Baja California and Baja California Sur. Certified since 2004; valid until 29/06/2027. It does not include the blue and green spiny lobsters covered by this profile.",
  "Cubre otras corvinas del Alto Golfo pescadas con línea y anzuelo (Cynoscion parvipinnis, C. xanthulus y Micropogonias megalops), no a la curvina golfina (C. othonopterus).":
    "It covers other Upper Gulf corvinas caught with hook and line (Cynoscion parvipinnis, C. xanthulus and Micropogonias megalops), not the Gulf corvina (C. othonopterus).",
  "Seafood Watch evalúa la captura comercial de dorado con palangre en el Pacífico oriental; en México el dorado está reservado a la pesca deportivo-recreativa dentro de las 50 millas náuticas.":
    "Seafood Watch rates the commercial longline catch of dolphinfish in the eastern Pacific; in Mexico, dolphinfish within 50 nautical miles is reserved for recreational sport fishing.",
  "Sardina crinuda (Opisthonema spp) con red de cerco, Sinaloa y Nayarit. Certificada desde 2016; vigente hasta el 14/04/2027.":
    "Thread herring (Opisthonema spp) caught with purse seines, Sinaloa and Nayarit. Certified since 2016; valid until 14/04/2027.",
  "La certificación MSC de la sardina crinuda del Golfo de California (Opisthonema libertate) fue retirada; la de pelágicos menores de Sonora no aparece en el registro actual del MSC.":
    "The MSC certification of Gulf of California thread herring (Opisthonema libertate) was withdrawn; that of the Sonora small pelagics fishery no longer appears in the current MSC register.",
  "Certificada en 2017; hoy el atún aleta amarilla con lances sobre delfín está en programa de mejora y las demás unidades fueron retiradas.":
    "Certified in 2017; yellowfin tuna caught in dolphin sets is now in an improvement program and the other units were withdrawn.",
}

const tr = (s: string): string => TEXTOS[s] ?? s
const trOpc = (s: string | undefined) => (s === undefined ? undefined : tr(s))

const cache = new Map<string, Sustentabilidad>()

// Avales de sustentabilidad de la pesquería con sus textos en el idioma pedido.
export function sustentabilidadEnIdioma(idioma: Idioma, especieId: string): Sustentabilidad {
  const s = sustentabilidadDe(especieId)
  if (idioma === "es") return s
  let r = cache.get(especieId)
  if (!r) {
    r = {
      msc: s.msc?.map((m) => ({ ...m, alcance: trOpc(m.alcance), detalle: trOpc(m.detalle) })),
      fips: s.fips?.map((f) => ({ ...f, nota: trOpc(f.nota) })),
      seafoodWatch: s.seafoodWatch?.map((x) => ({
        ...x,
        especie: ESPECIES[x.cientifico] ?? x.especie,
        zona: tr(x.zona),
        arte: tr(x.arte),
      })),
      nota: trOpc(s.nota),
    }
    cache.set(especieId, r)
  }
  return r
}
