import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { REC, SUSTENTO } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "Bullseye puffer",
  zona: "Pacific coast",
  captura: "1,380 tonnes",
  descripcion: "Pufferfish (family Tetraodontidae) of sandy and rocky Pacific coastal areas, caught with hooks, snag hooks and the botetero seine",
  ficha: {
    generalidades: {
      descripcion: [
        "The bullseye puffer (Sphoeroides annulatus) occurs along the Pacific coast, including the Gulf of California. Along the Sinaloa coast, from February to June, large aggregations of spawning puffers gather in shallow water near the coast and coastal lagoons, and small-scale and large-fleet fishers focus their effort there. It is caught mainly in the coastal strip over sandy and rocky areas, and less within coastal lagoons and on the open sea.",
      ],
      embarcaciones:
        "Small boats with outboard engines or oars are used, with size 17 or 18 hooks and snag hooks. It is also part of the shrimp bycatch of both the small-scale (artisanal) and large (industrial) fleets. In Bahía Magdalena, Baja California Sur, fishing uses a gillnet known as the «chinchorro botetero», about 320 meters long, with a bag at one end similar to the codend of the coastal trawl nets used in the region for shrimp.",
      especiesObjetivo: [{ nombre: "Bullseye puffer (botete diana, tambor)" }],
      especiesAsociadas: [{ nombre: "Longnose puffer" }, { nombre: "Peruvian puffer" }],
    },
    indicadores: {
      capturaPorEstado: [
        {
          titulo: "Bullseye puffer catch by state, 2004–2020 (CONAPESCA)",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
        },
      ],
    },
    ambiente: ["Assessment in progress."],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      { instrumento: "2. Fishery Management Plan" },
      { instrumento: "3. Type of access", disposicion: "Commercial fishing permit for marine finfish.", sustento: SUSTENTO.opinion2023 },
      { instrumento: "4. Minimum size", disposicion: "In progress.", sustento: "Technical assessment of INAPESCA." },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "In progress. Snag hook, size 17 or 18 hook, botetero seine and fish traps.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "6. Closed season" },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boat with an outboard engine, with two crew on board.",
        sustento: SUSTENTO.dictamenArt4,
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "There are no commercial fishing permits or concessions specific to bullseye puffer (it is covered by the region's commercial marine finfish permit).",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction along the Pacific coast.",
        sustento: "Technical assessment of INAPESCA.",
      },
    ],
    recomendaciones: [
      {
        recomendacion: "As provided in the LGPAS and the applicable regulations, do not increase current fishing effort.",
        avance: "No information",
      },
      REC.nom,
      { recomendacion: "Prepare the Fishery Management Plan for bullseye puffer.", avance: "No information" },
      {
        recomendacion: "Propose a minimum size and/or weight for bullseye puffer (Sphoeroides annulatus): more than 250 millimeters total length.",
        avance: "No information",
      },
      { recomendacion: "Set a seasonal closure.", avance: "No information" },
      REC.nom064,
      {
        recomendacion: "Encourage and promote environmentally friendly conservation and protection tools, such as artificial reefs of non-polluting materials, mangrove protection, fishery refuge zones and fishing concessions.",
        avance: "No information",
      },
      REC.bitacoras,
    ],
  },
}

export default ficha
