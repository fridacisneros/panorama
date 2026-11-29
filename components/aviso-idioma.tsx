"use client"

import { Languages } from "lucide-react"
import { useIdioma } from "@/components/idioma-provider"
import { cn } from "@/lib/utils"

// Aviso para quien lee en inglés: qué está traducido en cada sección y qué se
// queda en el español de las fuentes oficiales. En español no se muestra.
const AVISOS = {
  fichas:
    "This fishery profile has not been translated yet and is shown in Spanish, as published in Mexico's National Fisheries Chart (Carta Nacional Pesquera).",
  fichaTraducida:
    "This fishery profile is translated for reference from Mexico's National Fisheries Chart (Carta Nacional Pesquera); the official text is in Spanish.",
  vedas:
    "Species names and areas are translated for reference; the official closure notices in the Official Gazette of the Federation (DOF) are in Spanish.",
  normativas:
    "Titles are translated for reference; the laws, standards and plans themselves are official documents in Spanish.",
}

export function AvisoIdioma({ seccion, className }: { seccion: keyof typeof AVISOS; className?: string }) {
  const { idioma } = useIdioma()
  if (idioma !== "en") return null
  return (
    <p
      className={cn(
        "mb-4 flex items-start gap-2 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-sm text-sky-800",
        className,
      )}
    >
      <Languages className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{AVISOS[seccion]}</span>
    </p>
  )
}
