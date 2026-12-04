import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Pacific octopus",
  zona: "Pacific coast",
  descripcion: "Benthic cephalopods of rocky areas of the Mexican Pacific (Hubbs', two-spot and California two-spot octopus), caught with traps and by hookah diving from Baja California to Oaxaca",
  ficha: {
    generalidades: {
      descripcion: [
        "Octopuses have a short life cycle, fast growth and a flexible life history. They live on the bottom, mainly in rocky areas, where they seek out caves for shelter. Hubbs' octopus (Octopus hubbsorum) ranges from the 29th parallel, including the Gulf of California, to the coast of Oaxaca, from the intertidal zone to 30 meters deep, and has no ocelli (eyespots). The two-spot octopus (Octopus bimaculatus) ranges from California, United States, south into the Gulf of California, Mexico, from the intertidal zone to 50 meters deep, and has clear eyespots, one below each eye, near the base of the second and third pairs of arms. The California two-spot octopus (Octopus bimaculoides) ranges from Santa Barbara, United States, to Bahía de San Quintín, and lives mainly on sandy bottoms; it has well-defined eyespots near the eyes that can vary depending on shade.",
        "Hubbs' octopus (Octopus hubbsorum) is the most caught octopus along the Pacific coast from Baja California Sur to Oaxaca, including the Gulf of California. The two-spot octopus (Octopus bimaculatus) is caught mainly in Baja California and Sonora.",
      ],
      embarcaciones:
        "The fishing unit is a small boat with an outboard engine fitted with traps and up to two fishers; or a small boat with an outboard engine fitted with an air compressor, «hookah» surface-supplied diving gear or free diving, and up to three fishers (diver, line tender and boat operator).",
      especiesObjetivo: [
        { nombre: "Hubbs' octopus (green octopus)" },
        { nombre: "Two-spot octopus" },
        { nombre: "California two-spot octopus" },
      ],
    },
    indicadores: {
      datosDestacados: [
        "Hubbs' octopus (Octopus hubbsorum) is the most caught species along the Pacific coast, from Baja California Sur to Oaxaca, including the Gulf of California.",
        "The two-spot octopus (Octopus bimaculatus) is caught mainly in Baja California and Sonora.",
        "Authorized nominal effort totals 1,167 boats across nine Pacific states, led by Baja California Sur (458) and Jalisco (215).",
      ],
      capturaPorEstado: [
        {
          titulo: "Octopus catch trend in Baja California, 2000–2020 (CONAPESCA)",
          nota: "Series read from figure 1 of the National Fisheries Chart; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "Cephalopods, including Hubbs' octopus (Octopus hubbsorum) and the two-spot octopus (Octopus bimaculatus), are highly sensitive to physicochemical changes in the water column, especially as paralarvae (the first stage after hatching), when they depend on ocean circulation. Regarding climate change, the ecological traits of cephalopods (short life cycle, fast growth, highly flexible life history) allow them to adapt quickly to environmental change. During La Niña conditions, octopus populations migrate away from the fishing grounds, lowering catches. During El Niño, they move closer to the coastline and become vulnerable to fishing, increasing the catch and even affecting reproductive cycles.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      { instrumento: "2. Fishery Management Plan" },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permit for octopus.",
        sustento: "Technical opinion of INAPESCA. Article 36, Section III of the LGPAS (DOF: 19/01/2023).",
      },
      {
        instrumento: "4. Minimum size",
        disposicion: "The following minimum catch sizes or weights apply to all octopus species in Bahía de los Ángeles, Baja California: I. Males: 124.5 millimeters dorsal mantle length or a weight of 757 grams. II. Females: 143.5 millimeters dorsal mantle length or a weight of 1,029 grams.",
        sustento: "Article One, sections I and II of the Agreement establishing the seasonal closure and minimum catch sizes for octopus species in Bahía de los Ángeles, Baja California (DOF: 01/06/2016).",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Traps. «Hookah» surface-supplied diving with a hook.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "In the area of the Bahía de los Ángeles, Canales de Ballenas y de Salsipuedes Biosphere Reserve, Baja California: I. Two-spot octopus (Octopus bimaculatus), from August 1 to November 30 every year. II. Hubbs' octopus (Octopus hubbsorum), from September 1 to November 30 every year.",
        sustento: "Agreement amending the one establishing the seasonal closure and minimum catch sizes for octopus species in Bahía de los Ángeles, Baja California, published on June 1, 2016, to include the «Bahía de los Ángeles, Canales de Ballenas y de Salsipuedes Biosphere Reserve» as a closed area (DOF: 07/11/2017).",
      },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boat with an outboard engine fitted with traps and up to two fishers. Small boat with an outboard engine fitted with an air compressor and «hookah» diving gear and up to three fishers (diver, line tender and boat operator). Small boat with an outboard engine and up to two fishers (boat operator, diver).",
        sustento: "Technical assessment of INAPESCA. Article 4, Section XVII of the LGPAS (DOF: 19/01/2023).",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Baja California: 206 boats. Baja California Sur: 458 boats. Sonora: 139 boats. Nayarit: 4 boats. Jalisco: 215 boats. Colima: 3 boats. Michoacán: 33 boats. Guerrero: 64 boats. Oaxaca: 45 boats.",
        sustento: "Registers of Commercial Fishing Permits and Concessions authorized and recorded in the Fisheries Administration System in December 2021.",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction adjacent to Baja California, Baja California Sur, Sonora, Sinaloa, Nayarit, Colima, Jalisco, Guerrero, Oaxaca and Chiapas, as set out in commercial fishing permits, observing the guidelines of the Management Programs of Protected Natural Areas and the Fishery Refuge Zones published in the DOF.",
        sustento: "Commercial fishing permit, Protected Natural Area Declaration Decrees, Management Programs and Fishery Refuge Zones.",
      },
    ],
    status: {
      cards: [
        {
          especie: "Octopus (Octopus spp)",
          zona: "Gulf coast of Baja California and the Bahía Magdalena–Almejas lagoon complex, Baja California Sur",
        },
        {
          especie: "Octopus (Octopus spp)",
          zona: "Pacific coast of Baja California, rest of Baja California Sur and the other states",
        },
      ],
      estrategia: "Harvest rate that keeps the populations maximally sustainably fished.",
      tacticas: [
        "Fishing effort control",
        "Seasonal closure",
        "Minimum catch size",
        "Regulation of fishing gear and methods",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "As provided in the LGPAS and the applicable regulations, do not increase fishing effort in areas that are Maximally Sustainably Fished, in Baja California and Baja California Sur.",
        avance: "No information",
      },
      {
        recomendacion: "In areas with Undetermined status, fishing effort will be set according to the availability of the resource in each area, after an assessment and technical opinion by INAPESCA, considering the profitability and resource management criteria set by the Fisheries Authority.",
        avance: "No information",
      },
      {
        recomendacion: "Set seasonal closures to protect the spawning period in all areas where diving is the fishing method, after a technical opinion by INAPESCA.",
        avance: "No information",
      },
      { recomendacion: "Prepare and publish the Official Mexican Standard to regulate the use of the resource.", avance: "No information" },
      { recomendacion: "Grant fishing permits with geographically defined areas.", avance: "No information" },
      {
        recomendacion: "Comply with Official Mexican Standard NOM-064-SAG/PESC/SEMARNAT-2013 on the fishing systems, methods and techniques prohibited in waters under federal jurisdiction of Mexico.",
        avance: "No information",
      },
      {
        recomendacion: "Implement a fishery monitoring program through truthful and reliable completion of fishing logbooks, as provided in the LGPAS and the applicable regulations.",
        avance: "No information",
      },
    ],
  },
}

export default ficha
