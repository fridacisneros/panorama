import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { REC, SUSTENTO } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "Barred sand bass",
  zona: "Pacific coast",
  captura: "4,180 tonnes",
  descripcion: "Marine fish of the family Serranidae from reefs, kelp beds and sand banks of the west coast of the Baja California Peninsula, caught mainly with traps",
  ficha: {
    generalidades: {
      descripcion: [
        "The barred sand bass (Paralabrax nebulifer), also known as cabrilla verde, is a carnivorous marine fish of the family Serranidae. Its body has moderately dark spots and bars, and its third dorsal spine is longer than the second. It ranges from Santa Cruz, California, United States, to Acapulco, Guerrero, including the Baja California Peninsula and the southern Gulf of California (San Evaristo, Baja California Sur). Outside the spawning season, adults and subadults live on reefs, kelp beds, sand banks or among rocks, 3 to 185 meters deep, though commonly around 30 meters. In the spawning season they move to shallow sandy bottoms about 1.5 meters deep.",
        "Most individuals return to the same site each year to spawn, forming aggregations, and then go back to the area where they lived before the spawning migration. It is considered slow-growing with medium to high longevity (about 20 years). Barred sand bass is caught in marine waters under federal jurisdiction off the west coast of the Baja California Peninsula, from Ensenada, Baja California, to Bahía Magdalena, Baja California Sur.",
      ],
      embarcaciones:
        "It is caught from a small fiberglass boat 6.5 to 9 meters long, with an outboard engine and a crew of 2 to 3 fishers. 95% of the catch is taken with traps; the other 5% with handlines.",
      especiesObjetivo: [{ nombre: "Barred sand bass (cabrilla verde)" }],
      especiesAsociadas: [
        { nombre: "Spotted sand bass" },
        { nombre: "Kelp bass (calico)" },
        { nombre: "Goldspotted sand bass" },
        { nombre: "Star-studded grouper" },
        { nombre: "California sheephead" },
        { nombre: "Ocean whitefish" },
      ],
    },
    indicadores: {
      datosDestacados: ["97% of the barred sand bass catch comes from Baja California Sur and 3% from Baja California."],
      capturaPorEstado: [
        {
          titulo: "Barred sand bass catch by state, 2000–2020 (CONAPESCA)",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "The barred sand bass spawning period has been found to be influenced by anomalous environmental events such as the «El Niño» oceanographic phenomenon. Variability in sea surface temperature and other physicochemical factors directly influences fecundity, spawning time and egg condition in fish —including barred sand bass— and therefore larval abundance and life cycle.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      {
        instrumento: "2. Fishery Management Plan",
        disposicion: "Agreement publishing the Fishery Management Plan for barred sand bass (Paralabrax nebulifer Girard 1854) on the Baja California Peninsula.",
        sustento: "DOF: 01/03/2021.",
      },
      { instrumento: "3. Type of access", disposicion: "Commercial fishing permit for marine finfish.", sustento: SUSTENTO.opinion2023 },
      { instrumento: "4. Minimum size" },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Barred sand bass trap with 5×5 centimeter (2×2 inch) mesh. Sizes and designs vary by locality, with a maximum volume of 1 m³; traps may have internal divisions or baffles. Five to eight traps are used per boat, with three to five sets per trap and 20 to 45 minutes of soak time, at depths of 20 to 100 meters.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "6. Closed season", disposicion: "Study under way." },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boat with an outboard engine, fitted with five to eight traps and crewed by three fishers (boat operator and one or two fishers).",
        sustento: SUSTENTO.dictamenArt4,
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "There are no commercial fishing permits or concessions specific to barred sand bass (it is covered by the region's commercial marine finfish permit).",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction of Baja California and Baja California Sur, as set out in commercial fishing permits, observing the guidelines of the Management Programs of Protected Natural Areas and the Fishery Refuge Zones published in the DOF.",
        sustento: "Commercial fishing permits. Protected Natural Area declaration decrees, Management Programs and Fishery Refuge Zones.",
      },
    ],
    status: {
      cards: [
        {
          especie: "Barred sand bass (Paralabrax nebulifer)",
          zona: "West coast of the Baja California Peninsula",
        },
      ],
      estrategia: "Harvest rate that keeps the population maximally sustainably fished.",
      tacticas: [
        "Fishing effort control",
        "Seasonal closure",
        "Regulation of fishing gear and methods",
        "Fishery refuge zones",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "As provided in the LGPAS and the applicable regulations, do not increase current fishing effort.",
        avance: "No information",
      },
      {
        recomendacion: "Implement zoning and management programs for barred sand bass (Paralabrax nebulifer) on the Baja California Peninsula, as provided in the LGPAS.",
        avance: "No information",
      },
      { recomendacion: "Issue commercial fishing permits specific to barred sand bass (Paralabrax nebulifer).", avance: "No information" },
      { recomendacion: "Set a seasonal closure to protect the spawning period in all fishing areas.", avance: "No information" },
      REC.nom,
      REC.bitacoras,
    ],
  },
}

export default ficha
