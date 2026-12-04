import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { SUSTENTO } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "Pacific swimming crabs",
  zona: "Pacific coast",
  descripcion: "Swimming crabs of the genus Callinectes caught with traps and rings in coastal lagoons and along the Pacific coast, including the Gulf of California",
  ficha: {
    generalidades: {
      descripcion: [
        "Juvenile and adult swimming crabs (Callinectes bellicosus, Callinectes arcuatus and Callinectes toxotes) are predators, opportunistic omnivores, detritivores, carnivores and cannibals. Juveniles feed at night or in the morning, and adults during the day. In their biology and reproductive ecology, swimming crabs are «r»-strategists: species with high fecundity, fast growth, early sexual maturity and a short life cycle.",
        "The fishing grounds include coastal lagoons and the Mexican Pacific coast, including the Gulf of California, at depths of less than 30 meters. In some places the arched swimming crab (Callinectes arcuatus) fishery takes place in shallow estuarine areas, such as the coastal lagoons of southern Sonora (Las Guásimas, Lobos, Tóbari, Yavaros and northern Agiabampo bays), Sinaloa (Agua Grande lagoon), Marismas Nacionales in Nayarit, Laguna de Cuyutlán (Colima) and the coastal lagoons of Oaxaca and Chiapas.",
      ],
      embarcaciones:
        "Small fiberglass boats 1 to 7 meters long are used, with and/or without outboard engines, without a deck and with a maximum load of one to three tonnes; some boats are wooden, 3 to 4.5 meters long. The gear is generally rigid Chesapeake-type traps of different sizes, single rings of varying diameter made of metal and/or galvanized wire, pots or double rings («chupones») and seines (the latter are prohibited).",
      especiesObjetivo: [
        { nombre: "Warrior swimming crab (green, brown or jaibón)" },
        { nombre: "Arched swimming crab (blue crab)" },
        { nombre: "Giant swimming crab (black crab)" },
      ],
      especiesAsociadas: [
        { nombre: "Bullseye puffer" },
        { nombre: "Pacific porgy" },
        { nombre: "Stone scorpionfish" },
        { nombre: "Spotted grouper" },
        { nombre: "Pink-mouthed murex" },
        { nombre: "Black murex" },
        { nombre: "Blue spiny lobster" },
        { nombre: "Lined box crab" },
      ],
    },
    indicadores: {
      datosDestacados: [
        "Over the last five years (2015–2020) the catch has grown at an annual rate of more than 10%.",
        "In 2000–2020, Sinaloa and Sonora contributed 92.8% of the catch.",
      ],
      capturaPorEstado: [
        {
          titulo: "Swimming crab catch in Baja California, Baja California Sur, Sonora and Sinaloa, 1986–2020 (CONAPESCA)",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
        },
        {
          titulo: "Swimming crab catch in Oaxaca, Jalisco, Nayarit, Colima, Michoacán, Guerrero and Chiapas, 1986–2020 (CONAPESCA)",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "An inverse relationship has been found between biomass and the instantaneous production rate of the warrior swimming crab, and the production rate has been compared with the Pacific Decadal Oscillation, a regional environmental index whose values can be negative or positive. The positive phase of the Pacific Decadal Oscillation is associated with positive sea surface temperature anomalies in the tropical eastern Pacific. A preliminary analysis showed two phases in the Pacific Decadal Oscillation series relative to the warrior swimming crab production rate: 1) from 1986 to 1997 and 2) from 1998 to 2019. In the second period, the logarithm of the production rate is significantly and directly correlated with the Pacific Decadal Oscillation (r² = -0.42, p = 0.001). This suggests that warrior swimming crab biomass may be benefiting from global warming.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "NOM-039-PESC-2003, Responsible swimming crab fishing in waters under federal jurisdiction along the Pacific Ocean coast. Specifications for its use.",
        sustento: "DOF: 26/07/2006.",
      },
      {
        instrumento: "2. Fishery Management Plan",
        disposicion: "Fishery Management Plan for Swimming Crab (Callinectes spp) of Sinaloa and Sonora.",
        sustento: "DOF: 15/07/2014.",
      },
      { instrumento: "3. Type of access", disposicion: "Commercial fishing permit for swimming crab.", sustento: SUSTENTO.opinion2023 },
      {
        instrumento: "4. Minimum size",
        disposicion: "Authorized minimum catch sizes in the Pacific Ocean, including the Gulf of California: 115 mm carapace width (CW) for the warrior, green or brown swimming crab (C. bellicosus); 95 mm CW for the arched or blue swimming crab (C. arcuatus); 120 mm CW for the giant or black swimming crab (C. toxotes).",
        sustento: "Section 4.8 of NOM-039-PESC-2003 (DOF: 26/07/2006).",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Authorized: rigid Chesapeake-type or similar traps, at most 60 cm long and wide by 40 cm high, on the Pacific coast; rings with netting of 76 mm (3 inch) mesh or larger along the whole coast; dip nets with a minimum mesh of 76 mm along the whole coast; and 1 m metal hooks in Nayarit only.",
        sustento: "Section 4.2 of NOM-039-PESC-2003 (DOF: 26/07/2006).",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "For both sexes of each species, from May 1 to June 30 every year. For females of these species only, from July 1 to 9 every year.",
        sustento: "Agreement amending the notice of closed seasons and areas (published March 16, 1994) to change the swimming crab closure off the coasts of Sonora and Sinaloa (DOF: 13/06/2014).",
      },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boat under 10.5 meters long, without a deck, with a maximum load of 3.0 tonnes. A maximum of 80 traps and/or rings, one dip net or one hook per boat is set, except where a smaller number of gear units is specified by state.",
        sustento: "Section 4.11 of NOM-039-PESC-2003 (DOF: 26/07/2006). Article 4, Section XVII of the LGPAS (DOF: 19/01/2023).",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Baja California: 59 boats. Baja California Sur: 179. Sonora: 746. Sinaloa: 1,069. Nayarit: 164. Jalisco: 21. Colima: 24. Michoacán: 18. Guerrero: 15. Oaxaca: 174. Chiapas: 106 boats.",
        sustento: SUSTENTO.registro2021,
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Waters under federal jurisdiction of the Pacific Ocean, including the Gulf of California, and sheltered waters (estuaries and lagoon systems), observing the guidelines of the Management Programs of Protected Natural Areas, Biosphere Reserves and Fishery Refuge Zones published in the DOF.",
        sustento: "Commercial fishing permits. Protected Natural Area and Fishery Refuge Zone declaration decrees.",
      },
    ],
    status: {
      cards: [
        {
          especie: "Swimming crabs (Callinectes spp)",
          zona: "Baja California Sur, Sonora, Sinaloa, Colima, Oaxaca and Chiapas",
        },
        {
          especie: "Swimming crabs (Callinectes spp)",
          zona: "Baja California, Nayarit, Jalisco and Michoacán",
        },
      ],
      estrategia: "Harvest rate that keeps the population maximally sustainably fished.",
      tacticas: [
        "Fishing effort control",
        "Minimum catch size",
        "Spawning closure",
        "Refuge zones",
        "Release of egg-bearing females and juveniles",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "Under the LGPAS and NOM-039-PESC-2003, do not increase current fishing effort in lagoon systems and fishing areas that are Maximally Sustainably Fished in Baja California Sur, Sonora, Sinaloa, Colima, Oaxaca and Chiapas.",
        avance: "No information",
      },
      {
        recomendacion: "In areas with Undetermined status, fishing effort will be set according to the availability of the resource in each area, after an assessment and opinion by INAPESCA.",
        avance: "No information",
      },
      { recomendacion: "Set seasonal closures to protect the spawning period in Baja California Sur and Nayarit.", avance: "No information" },
      {
        recomendacion: "Implement zoning and management programs by lagoon system and/or defined areas, in accordance with the LGPAS and NOM-039-PESC-2003.",
        avance: "No information",
      },
      {
        recomendacion: "Implement and enforce the fishing gear rules in accordance with the specifications of NOM-039-PESC-2003.",
        avance: "No information",
      },
      {
        recomendacion: "Implement a fishery monitoring program through truthful and reliable completion of fishing logbooks, under the LGPAS and NOM-039-PESC-2003.",
        avance: "No information",
      },
      {
        recomendacion: "Take action to ensure compliance with NOM-039-PESC-2003, Responsible swimming crab fishing in waters under federal jurisdiction along the Pacific Ocean coast.",
        avance: "No information",
      },
    ],
  },
}

export default ficha
