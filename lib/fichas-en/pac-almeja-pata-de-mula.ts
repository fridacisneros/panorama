import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { REC, SUSTENTO, zonaPesca } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "Mangrove cockle (pata de mula)",
  zona: "Pacific coast",
  captura: "725 tonnes",
  descripcion: "Ark clams (Anadara, Larkinia) of mangroves and intertidal flats of northwestern Mexico, harvested by hand and by hookah diving",
  ficha: {
    generalidades: {
      descripcion: [
        "The mangrove cockle (Anadara tuberculosa) ranges from Laguna Ballenas, Baja California, to southern Tumbes, Peru. It lives in muddy and sandy-silt bottoms in mangroves, buried specifically among mangrove roots, usually in the intertidal zone of shallow coastal lagoons. Larkinia grandis ranges from Bahía Magdalena (including the Gulf of California) to southern Tumbes, Peru, and lives on intertidal flats and some subtidal areas beyond the mangrove edges. Larkinia multicostata ranges from Newport Bay, California (including the Gulf of California), to southern Panama and the Galápagos Islands.",
        "In Baja California, the main fishing areas are Estero San José and Laguna Manuela. In Baja California Sur, the inner parts of Laguna Ojo de Liebre, Estero Los Borrachos, Estero La Bocana and the mangroves of Estero El Coyote, Estero El Cardón, Estero El Delgadito, Estero El Dátil, the Bahía Almejas-Magdalena lagoon complex and the channels and estuaries of López Mateos. In Sinaloa, from Agiabampo to Altata-Ensenada del Pabellón.",
      ],
      embarcaciones:
        "The fishing unit is a small boat with an outboard engine and «hookah» surface-supplied diving gear with a compressor, with up to three fishers (boat operator, line tender and diver). Using a rake, the diver digs in the seabed to find buried clams and puts them in a mesh bag called a «jaba». In mangroves, a small boat with an outboard engine is used, with a boat operator and several «pateros», people who go into the mangroves and collect the clams by hand.",
      especiesObjetivo: [
        { nombre: "Mangrove cockle (black ark)" },
        { nombre: "Many-ribbed ark (angel wing)" },
        { nombre: "Grand ark" },
      ],
    },
    indicadores: {
      datosDestacados: ["The largest catch is recorded in Baja California Sur."],
      capturaPorEstado: [
        {
          titulo: "Mangrove cockle catch by state, 2000–2020 (CONAPESCA)",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "For Anadara tuberculosa populations, nutrient availability has been found to determine how many individuals are in the developing stage, and rising temperatures favor the mature stage. It has also been reported to prefer salinities of 24 to 25 ppm; at low salinities it has problems with reproduction and gonad development, meaning little or no reproduction. Best production occurs at oxygen levels of 3.5 to 4 mg/L and a pH of 7.6 to 8. In Larkinia multicostata, gonad maturity is directly related to rising temperature.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      { instrumento: "2. Fishery Management Plan" },
      { instrumento: "3. Type of access", disposicion: "Commercial fishing permit for mangrove cockle.", sustento: SUSTENTO.opinion2023 },
      {
        instrumento: "4. Minimum size",
        disposicion: "Anadara tuberculosa: 60 mm shell length in all states. Larkinia multicostata: 75 mm shell length in all states.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "«Hookah» surface-supplied diving, with hand collection and rakes in bays and coastal lagoons. In mangroves, hand collection.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "6. Closed season" },
      {
        instrumento: "7. Quota",
        disposicion: "Biennial catch quota (by species and zone). Annual harvest rate of 20% to 30% of the population above the minimum catch size for each species.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boat with an outboard engine and «hookah» surface-supplied diving gear with a compressor, with up to three fishers (boat operator, line tender and diver).",
        sustento: SUSTENTO.dictamenArt4,
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Baja California: 5 boats. Baja California Sur: 63 boats. Sonora: 1 boat. Sinaloa: 112 boats.",
        sustento: SUSTENTO.registro2021,
      },
      {
        instrumento: "10. Fishing area",
        disposicion: zonaPesca("Baja California, Baja California Sur, Sonora and Sinaloa"),
        sustento: "Commercial fishing permit. Protected Natural Area declaration decrees and their management programs, and Fishery Refuge Zones.",
      },
    ],
    status: {
      cards: [
        {
          especie: "Mangrove cockle (pata de mula)",
          zona: "Estero San José and Laguna Manuela (Baja California)",
        },
        {
          especie: "Mangrove cockle (pata de mula)",
          zona: "Bahía Magdalena–Bahía Almejas lagoon complex, channels and estuaries of López Mateos, and Laguna San Ignacio (Baja California Sur)",
        },
        { especie: "Mangrove cockle (pata de mula)", zona: "Sinaloa" },
        { especie: "Mangrove cockle (pata de mula)", zona: "Sonora and the rest of Baja California" },
      ],
      estrategia: "Catch quota and harvest rate.",
      tacticas: [
        "Fishing effort control",
        "Minimum catch size",
        "Bed rotation",
        "Refuge zones",
        "Seasonal spawning closure",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "As provided in the LGPAS and the applicable regulations, do not increase the number of boats in lagoon systems and fishing areas that are Maximally Sustainably Fished, in Baja California, Baja California Sur and Sinaloa.",
        avance: "No information",
      },
      {
        recomendacion: "In areas with Undetermined status, the number of boats will be set according to the availability of the resource in each area, after an assessment and opinion by INAPESCA, considering the profitability and resource management criteria set by the fisheries authority.",
        avance: "No information",
      },
      REC.nuevasZonas,
      REC.deteriorada,
      REC.nom,
      REC.ordenamiento,
      REC.bitacoras,
    ],
  },
}

export default ficha
