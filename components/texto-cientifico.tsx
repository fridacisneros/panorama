import type { DetectorCientificos } from "@/lib/cientificos"
import { detectarCientificosVedas } from "@/lib/cientificos-vedas"

// Muestra un texto con sus nombres científicos en cursiva. El texto que no es un
// nombre (p. ej. "Todas las especies") queda en redonda.
export function TextoCientifico({ texto, detector }: { texto: string | undefined; detector: DetectorCientificos }) {
  if (!texto) return null
  return (
    <>
      {detector(texto).map((t, i) => (t.cursiva ? <i key={i}>{t.texto}</i> : t.texto))}
    </>
  )
}

// Para las vedas. Las fichas usan CientificoFicha (components/cientifico-ficha.tsx),
// que va aparte para no cargar los datos de las fichas en las páginas de vedas.
export const CientificoVeda = ({ texto }: { texto: string | undefined }) => (
  <TextoCientifico texto={texto} detector={detectarCientificosVedas} />
)
