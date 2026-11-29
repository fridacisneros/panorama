// Traducciones al inglés de las notas de lib/vinculos-data.ts (alcance de los
// planes de manejo locales y aclaraciones), indexadas por el texto en español.
// Si una nota no está aquí se muestra en español.

import type { Idioma } from "@/lib/i18n"

const NOTAS_EN: Record<string, string> = {
  "La ficha de la CNP (actualizada en 2022) registra el plan de manejo como «En proceso de elaboración»; este plan, para todo el Golfo de México y Mar Caribe, se publicó el 9 de junio de 2022.":
    "The CNP profile (updated in 2022) lists the management plan as «In progress»; this plan, covering the whole Gulf of Mexico and Caribbean Sea, was published on June 9, 2022.",
  "Sólo aplica en el municipio de Loreto, Baja California Sur.": "Applies only in the municipality of Loreto, Baja California Sur.",
  "Sólo aplica en Marismas Nacionales (Nayarit y sur de Sinaloa) y, de las especies de esta pesquería, sólo al pargo colorado (Lutjanus colorado).":
    "Applies only in Marismas Nacionales (Nayarit and southern Sinaloa) and, of this fishery's species, only to Colorado snapper (Lutjanus colorado).",
  "Sólo aplica en la costa oriental de Baja California.": "Applies only on the east coast of Baja California.",
}

export const notaVinculo = (idioma: Idioma, texto: string): string =>
  idioma === "es" ? texto : (NOTAS_EN[texto] ?? texto)
