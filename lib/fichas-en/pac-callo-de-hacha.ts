import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { HOOKA, REC, SUSTENTO, zonaPesca } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "Pen shells (callo de hacha)",
  zona: "Pacific coast",
  captura: "390 tonnes",
  descripcion: "Bivalves with a large adductor muscle (Pinna, Atrina) from soft bottoms of bays and lagoons in northwestern Mexico, harvested by hookah diving",
  ficha: {
    generalidades: {
      descripcion: [
        "Four species are harvested in the Mexican Pacific pen shell fishery: rugose pen shell (Pinna rugosa), tuberculate pen shell (Atrina tuberculosa), amber pen shell (Atrina maura) and Oldroyd's pen shell (Atrina oldroydii). These bivalves have a large posterior adductor muscle, known as the «callo», which is the part that is sold. Pen shells live half-buried in bays and coastal lagoons, on soft bottoms of fine sand and silt-clay, 0.5 to 15 meters deep, where they filter-feed on phytoplankton. They are dominant mollusks in the benthic community where they live, forming dense beds of variable size and persistence.",
        "They are harvested in northwestern Mexico, particularly in Baja California, Baja California Sur and Sonora. In Baja California, from San Felipe to Puertecitos, Laguna Manuela and Estero San José. In Baja California Sur, in Ensenada de La Paz, Laguna Ojo de Liebre, Laguna de San Ignacio, Bahía Magdalena and Bahía Almejas. In Sonora, in Puerto Peñasco, Desemboque de Caborca, Desemboque de los Seris, Bahía de Kino, Guaymas, Bahía de Lobos, Paredoncito, Yavaros and Agiabampo.",
      ],
      embarcaciones:
        "Small fiberglass boats with outboard engines and «hookah» surface-supplied diving gear with a compressor are used. Each boat carries up to three fishers (diver, line tender and boat operator). Pen shells are collected by hand with the help of a hook and a mesh bag called a «jaba».",
      especiesObjetivo: [
        { nombre: "Amber pen shell (half-moon callo)" },
        { nombre: "Rugose pen shell (round callo)" },
        { nombre: "Tuberculate pen shell (kidney callo)" },
        { nombre: "Oldroyd's pen shell (black pen shell)" },
      ],
    },
    indicadores: {
      capturaPorEstado: [
        {
          titulo: "Pen shell catch by state, 2000–2020 (CONAPESCA)",
          nota: "Series read from figure 1 of the National Fisheries Chart (pen shell catch trend in Baja California, Baja California Sur and Sonora, 2000-2020, CONAPESCA); annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "In Atrina maura, the length and intensity of the reproductive phases depend on seasonal temperature variability, while spawning depends on not exceeding a temperature threshold (25 °C). Gonad growth in Pinna rugosa and Atrina tuberculosa is mainly influenced by water temperature, suggesting that gamete production is stimulated by seasonal increases in that variable.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      { instrumento: "2. Fishery Management Plan" },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permit and/or concession for pen shell.",
        sustento: SUSTENTO.opinion2023,
      },
      {
        instrumento: "4. Minimum size",
        disposicion: "Atrina maura and Atrina tuberculosa: 140 mm shell length («mouth width»). Pinna rugosa and Atrina oldroydii: 150 mm shell length («mouth width»).",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Hand harvesting with a homemade hook and a mesh bag called a «jaba», and «hookah» surface-supplied diving from a small boat.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "Pen shells (Pinna rugosa, Atrina maura, Atrina oldroydii and Atrina tuberculosa): seasonal closure from July 1 to November 30 every year in Bahía de Kino and adjacent areas, Sonora. Pen shells (Pinna rugosa and Atrina maura): seasonal closure from April 1 to July 31 every year in marine waters under federal jurisdiction of Bahía Magdalena-Almejas, Baja California Sur.",
        sustento: "Agreement establishing a seasonal closure for pen shells (Pinna rugosa, Atrina maura, Atrina oldroydii and Atrina tuberculosa) in Bahía de Kino and adjacent areas, Sonora (DOF: 22/05/2018). Agreement establishing a seasonal closure for pen shells (Pinna rugosa and Atrina maura) in marine waters under federal jurisdiction of Bahía Magdalena-Almejas, Baja California Sur (DOF: 10/02/2021).",
      },
      {
        instrumento: "7. Quota",
        disposicion: "Variable catch quota by species and zone, of up to 25% of the population above the minimum catch size.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "8. Fishing unit", disposicion: HOOKA, sustento: SUSTENTO.dictamenArt4 },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Baja California: 131 boats. Baja California Sur: 210 boats. Sonora: 194 boats. Guerrero: 21 boats.",
        sustento: SUSTENTO.registro2021,
      },
      {
        instrumento: "10. Fishing area",
        disposicion: zonaPesca("Baja California, Baja California Sur and Sonora"),
        sustento: SUSTENTO.permisoAnp,
      },
    ],
    status: {
      cards: [
        {
          especie: "Pen shells (Pinna rugosa, Atrina spp)",
          zona: "Baja California, Baja California Sur and Sonora",
        },
      ],
      estrategia: "Catch quota and harvest rate.",
      tacticas: [
        "Fishing effort control",
        "Minimum catch size",
        "Bed rotation",
        "Spawning closure",
        "Fishery refuge zones",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "As provided in the LGPAS and the applicable regulations, do not increase fishing effort in Baja California, Baja California Sur and Sonora.",
        avance: "No information",
      },
      REC.cuotas,
      REC.deteriorada,
      REC.vedas,
      REC.nom,
      {
        recomendacion: "Implement zoning and management programs by lagoon system and/or defined areas, as provided in the LGPAS, with emphasis on the Gulf of California coast next to Baja California.",
        avance: "No information",
      },
      REC.bitacoras,
      REC.buceo30,
    ],
  },
}

export default ficha
