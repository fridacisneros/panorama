import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { HOOKA, REC, SUSTENTO, zonaPesca } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "Thorny oyster (concha espina)",
  zona: "Pacific coast",
  captura: "87 tonnes",
  descripcion: "Spiny-shelled bivalve of sandy and rocky beds in Baja California Sur, harvested by hookah diving as a secondary fishery",
  ficha: {
    generalidades: {
      descripcion: [
        "The thorny oyster has a sturdy shell in reddish, white and orange tones, with a series of projections (spines or teeth) on both valves. These animals gather in beds on sandy and rocky bottoms, 11 to 16 meters deep, at densities of about 2 individuals/m². Adults reach shell lengths above 145 millimeters, are gonochoric and have planktotrophic larval development.",
      ],
      embarcaciones:
        "Thorny oysters are harvested from small fiberglass boats with outboard engines and «hookah» surface-supplied diving gear with a compressor. Each boat carries up to three fishers (diver, line tender and boat operator). They are harvested by hand using a hook and collected in a mesh bag called a «jaba».",
      especiesObjetivo: [{ nombre: "Thorny oyster (concha espina, concha burra)" }],
    },
    indicadores: {
      datosDestacados: [
        "It is harvested only in Baja California Sur, in the Ojo de Liebre lagoon system and around the islands of Bahía de Loreto.",
        "Harvesting of thorny oyster began in 2013 as a secondary fishery in Laguna Ojo de Liebre.",
      ],
      capturaPorEstado: [
        {
          titulo: "Thorny oyster catch in Baja California Sur, 2013–2020 (CONAPESCA)",
          nota: "Series read from figure 1 of the 2023 National Fisheries Chart; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "Reproduction of this species in Laguna Ojo de Liebre, Baja California Sur, has been reported to be related to sea temperature: the main spawning peak is in August, when temperatures are highest. In other species of the family Spondylidae temperature also plays an important role in reproduction, with spawning taking place when water temperature is around 29 °C. Spawning has also been linked to peak food availability, the likely trigger for gonad development. Habitat loss is one of the biggest challenges for this group of bivalves, and in some cases has caused considerable population declines.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      { instrumento: "2. Fishery Management Plan" },
      { instrumento: "3. Type of access", disposicion: "Commercial fishing permit for thorny oyster.", sustento: SUSTENTO.opinion2023 },
      { instrumento: "4. Minimum size", disposicion: "110 millimeters shell length.", sustento: "Technical assessment of INAPESCA." },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "«Hookah» surface-supplied diving with hand harvesting using a mesh bag called a «jaba» and a hook.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "6. Closed season" },
      {
        instrumento: "7. Quota",
        disposicion: "Biennial catch quota by zone, with a variable harvest rate.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "8. Fishing unit", disposicion: HOOKA, sustento: SUSTENTO.dictamenArt4 },
      { instrumento: "9. Authorized nominal effort", disposicion: "Baja California Sur: 63 boats.", sustento: SUSTENTO.registro2021 },
      {
        instrumento: "10. Fishing area",
        disposicion: zonaPesca("Baja California Sur, Baja California, Sonora and Sinaloa"),
        sustento: SUSTENTO.permisoAnp,
      },
    ],
    status: {
      cards: [
        {
          especie: "Thorny oyster (Spondylus crassisquama)",
          zona: "Laguna Ojo de Liebre and the islands of Bahía de Loreto (Baja California Sur)",
        },
        {
          especie: "Thorny oyster (Spondylus crassisquama)",
          zona: "Rest of Baja California Sur and other states",
        },
      ],
      estrategia: "Harvest rate that keeps the population maximally sustainably fished.",
      tacticas: [
        "Catch quota",
        "Minimum catch size",
        "Bed rotation",
        "Spawning closure",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "Any increase in the number of boats in the Laguna Ojo de Liebre and Bahía de Loreto island fishing areas, Baja California Sur, will depend on the availability of the resource in those areas, after an assessment and opinion by INAPESCA, considering the profitability and resource management criteria set by the fisheries authority.",
        avance: "No information",
      },
      REC.nuevasZonas,
      REC.vedas,
      REC.nom,
      REC.ordenamiento,
      REC.bitacoras,
      REC.buceo30,
    ],
  },
}

export default ficha
