// Detector de nombres científicos para las vedas (sólo con sus propios datos, para
// no cargar las fichas en la portada ni en el calendario).
import { vedasData } from "@/lib/vedas-data"
import { crearDetector } from "@/lib/cientificos"

export const detectarCientificosVedas = crearDetector(vedasData.map((v) => v.nombreCientifico))
