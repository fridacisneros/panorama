import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { REC, SUSTENTO } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "West Indian fuzzy chiton (cucaracha de mar)",
  zona: "Pacific coast",
  descripcion: "Chiton of rocky shores of the central and southern Mexican Pacific, harvested by hand as a subsistence fishery",
  ficha: {
    generalidades: {
      descripcion: [
        "The chiton or «sea cockroach» (Chiton articulatus) is harvested mainly on the rocky shores of Sinaloa, Nayarit, Jalisco, Colima, Michoacán, Guerrero and Oaxaca, including nearby islands and islets (Isla Pájaros and Isla Venados, Sinaloa; Las Islitas, Isla Isabel, Islas Marías and Islas Marietas, Nayarit; Revillagigedo Islands, Colima).",
      ],
      embarcaciones:
        "Fishing is done in two ways: reaching the harvest areas on foot and/or in small wooden or fiberglass boats propelled by oars or an outboard engine, with two fishers (fisher and helmsman). Chitons are removed by hand with a steel rod (about 80 centimeters long, sharpened at one end and wrapped in rubber strips at the other), either by piercing the animal's body directly or, if the tide is low enough, by prying between its foot and the rock; they are put in plastic bags.",
      especiesObjetivo: [{ nombre: "Chiton (cucaracha de mar, lengua de perro, cañitas)" }],
    },
    indicadores: {
      datosDestacados: [
        "It is harvested off Mazatlán (Sinaloa), Cruz de Huanacaxtle (Nayarit), Acapulco (Guerrero) and Puerto Ángel (Oaxaca).",
        "It is a subsistence activity and food supplement: the animal's foot is used as bait for small-scale fishing when other resources are scarce. There is a consistent pattern in the quantities, sizes and weights of chitons caught on certain dates or seasons.",
      ],
      frecuenciaTallas: {
        titulo: "Size frequency by state",
        nota: "Shell length of the chitons measured in each state of the Mexican Pacific.",
      },
    },
    ambiente: [
      "The chiton (Chiton articulatus) is an ectotherm with flexible life-history traits (reproduction and growth). In particular, growth speeds up during warm seasons, and it is known to have a different growth pattern (population size, number of size groups and cohorts, growth rate and longevity) in cold and warm years.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      { instrumento: "2. Fishery Management Plan" },
      { instrumento: "3. Type of access", disposicion: "Commercial fishing permit for chiton.", sustento: SUSTENTO.opinion2023 },
      { instrumento: "4. Minimum size" },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Steel punch or rod (about 80 centimeters long, sharpened at one end and wrapped in rubber strips at the other). Harvesting must be done by hand.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "6. Closed season" },
      { instrumento: "7. Quota" },
      { instrumento: "8. Fishing unit", disposicion: "Small boat with oars or an outboard engine.", sustento: SUSTENTO.dictamenArt4 },
      { instrumento: "9. Authorized nominal effort", disposicion: "Guerrero: 22 boats.", sustento: SUSTENTO.registro2021 },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction of Sinaloa, Nayarit, Jalisco, Colima, Michoacán, Guerrero and Oaxaca, as set out in commercial fishing permits, observing the guidelines of the Management Programs of Protected Natural Areas and the Fishery Refuge Zones published in the DOF.",
        sustento: "Commercial fishing permit. Protected Natural Area declaration decrees and their management programs, and Fishery Refuge Zones.",
      },
    ],
    status: {
      cards: [
        { especie: "West Indian fuzzy chiton (Chiton articulatus)", zona: "Pacific coast" },
      ],
      estrategia: "Harvest rate that keeps the population maximally sustainably fished.",
      tacticas: [
        "Catch quota",
        "Fishing effort control",
        "Minimum catch size",
        "Bed rotation",
        "Seasonal closure",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "In all areas, fishing effort will be set according to the availability of the resource in each area, after an assessment and opinion by INAPESCA, considering the profitability and resource management criteria set by the fisheries authority.",
        avance: "No information",
      },
      { recomendacion: "Grant permits exclusively for chiton (Chiton articulatus).", avance: "No information" },
      REC.vedas,
      REC.nom,
      {
        recomendacion: "Implement zoning and management programs by defined areas, as provided in the LGPAS and the applicable regulations.",
        avance: "No information",
      },
      REC.bitacoras,
    ],
  },
}

export default ficha
