import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { HOOKA, REC, SUSTENTO, zonaPesca } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "Chocolate clam",
  zona: "Pacific coast",
  captura: "910 tonnes",
  descripcion: "Clams of the genus Megapitaria from sandy and muddy bottoms of northwestern Mexico, harvested by hookah diving",
  ficha: {
    generalidades: {
      descripcion: [
        "The brown chocolate clam (Megapitaria squalida) ranges from Laguna Ojo de Liebre, Baja California Sur (including the Gulf of California), to the coast of Macora, Peru. Its shell is brown, fairly thick and elongated front to back. It lives buried in sandy and muddy bottoms, 1 to 15 meters deep near the coast and down to 120 meters. The red chocolate clam (Megapitaria aurantiaca) ranges from Laguna de Guerrero Negro (including the Gulf of California) to Isla de Lobos, Peru. It lives on soft gravel and sand bottoms, from the intertidal zone to 30 meters deep; its shell is thick, triangular and elongated front to back, with a smooth orange-brown periostracum.",
        "It is harvested in northwestern Mexico, mainly in Baja California, Baja California Sur, Sonora and Sinaloa. On the west coast of Baja California it is caught in Laguna Manuela and Estero San José, and at San Luis Gonzaga on the east coast. In Baja California Sur six regions stand out: on the west coast, Laguna Ojo de Liebre, Laguna San Ignacio and Bahía Magdalena-Almejas; on the east coast, Bahía de La Paz, Bahía de Loreto and Santa Rosalía. In Sonora it is regularly caught at Puerto Libertad and along the Yavaros coast, and in Sinaloa in the Altata-Ensenada del Pabellón lagoon system.",
      ],
      embarcaciones:
        "Small fiberglass boats with outboard engines and «hookah» surface-supplied diving gear with a compressor are used. Each boat carries up to three fishers (diver, line tender and boat operator). Clams are harvested by hand using a hook and collected in a mesh bag called a «jaba».",
      especiesObjetivo: [{ nombre: "Brown chocolate clam" }, { nombre: "Red chocolate clam (queen clam)" }],
    },
    indicadores: {
      capturaPorEstado: [
        {
          titulo: "Chocolate clam catch by state, 2000–2020 (CONAPESCA)",
          nota: "Series read from figure 1 of the 2023 National Fisheries Chart (chocolate clam catch in Baja California, Baja California Sur, Sonora and Sinaloa, 2000-2020, CONAPESCA); annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "Temperature and food availability are the main factors controlling several biological processes in chocolate clams. Reproduction in the brown chocolate clam is affected by the drop in sea temperature caused by «La Niña», which lowers spawning intensity. When food is plentiful the brown chocolate clam reproduces continuously throughout the year; in contrast, it has been reported to have a well-defined resting period linked to low food availability. In the red chocolate clam, spawning has been reported to be triggered when sea surface temperature rises to 28 °C.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      { instrumento: "2. Fishery Management Plan" },
      { instrumento: "3. Type of access", disposicion: "Commercial fishing permit for chocolate clam.", sustento: SUSTENTO.opinion2023 },
      {
        instrumento: "4. Minimum size",
        disposicion: "Gulf of California: 64 mm shell length for Megapitaria squalida in Baja California Sur and 80 mm in Baja California; 97 mm for Megapitaria aurantiaca. Pacific coast: 80 mm shell length for Megapitaria squalida in Baja California and Baja California Sur. Sonora and Sinaloa: based on INAPESCA studies.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Hand harvesting with a hook and a mesh bag called a «jaba», and «hookah» surface-supplied diving from a small boat.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "Megapitaria squalida: seasonal closure from May 1, 2020 to May 1, 2022 in the Altata-Ensenada del Pabellón lagoon system, in the municipalities of Navolato and Culiacán, Sinaloa. Megapitaria squalida: seasonal closure from September 1 to December 31 every year in marine waters under federal jurisdiction of Bahía Magdalena-Almejas, Baja California Sur.",
        sustento: "Agreement establishing a seasonal closure for chocolate clam (Megapitaria squalida) in the Altata-Ensenada del Pabellón lagoon system, municipalities of Navolato and Culiacán, Sinaloa (DOF: 30/04/2020). Agreement establishing a seasonal closure for chocolate clam (Megapitaria squalida) in Bahía Magdalena-Almejas, Baja California Sur (DOF: 16/04/2021).",
      },
      {
        instrumento: "7. Quota",
        disposicion: "Variable catch quota by species and zone, based on up to 15% of the population above the minimum catch size for Megapitaria aurantiaca and 20% for Megapitaria squalida.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "8. Fishing unit", disposicion: HOOKA, sustento: SUSTENTO.dictamenArt4 },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Baja California: 26 boats. Baja California Sur: 191 boats. Sonora: 60 boats. Sinaloa: 13 boats.",
        sustento: SUSTENTO.registro2021,
      },
      {
        instrumento: "10. Fishing area",
        disposicion: zonaPesca("Baja California Sur, Baja California, Sonora and Sinaloa"),
        sustento: SUSTENTO.permisoAnp,
      },
    ],
    status: {
      cards: [
        { especie: "Chocolate clam", zona: "Estero San José and Laguna Manuela (Baja California)" },
        {
          especie: "Chocolate clam",
          zona: "Bahía de La Paz, Bahía Almejas, Bahía Magdalena, Laguna San Ignacio, Laguna Ojo de Liebre and the Loreto coast (Baja California Sur)",
        },
        { especie: "Chocolate clam", zona: "Altata-Ensenada del Pabellón lagoon system (Sinaloa)" },
        {
          especie: "Chocolate clam",
          zona: "Rest of Baja California, Baja California Sur, Sonora and Sinaloa",
        },
      ],
      estrategia: "Catch quota and harvest rate.",
      tacticas: [
        "Fishing effort control",
        "Minimum catch size",
        "Bed rotation",
        "Spawning closure",
        "Fishery refuge zone",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "As provided in the LGPAS and the applicable regulations, do not increase fishing effort in lagoon systems and fishing areas that are Maximally Sustainably Fished in Baja California and Baja California Sur, or in the Altata-Ensenada del Pabellón lagoon system, Sinaloa.",
        avance: "No information",
      },
      REC.indeterminado,
      REC.cuotas,
      REC.nuevasZonas,
      REC.deteriorada,
      REC.vedas,
      REC.nom,
      REC.ordenamiento,
      REC.bitacoras,
      REC.buceo30,
    ],
  },
}

export default ficha
