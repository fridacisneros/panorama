import { TextoCientifico } from "@/components/texto-cientifico"
import { detectarCientificosFichas } from "@/lib/cientificos-fichas"

// Texto de una ficha con sus nombres científicos en cursiva.
export const CientificoFicha = ({ texto }: { texto: string | undefined }) => (
  <TextoCientifico texto={texto} detector={detectarCientificosFichas} />
)
