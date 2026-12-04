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
    status: {
      cards: [
        { especie: "Bullseye puffer (Sphoeroides annulatus)", zona: "Pacific coast" },
      ],
      estrategia: "Harvest rate that keeps the population maximally sustainably fished.",
      tacticas: [
        "Fishing effort control",
        "Minimum catch size",
        "Regulation of fishing gear and methods (NOM-064-SAG/PESC/SEMARNAT-2013)",
        "Suspension of fishing by area and/or time (fishery refuge zones, fishing concession areas)",
      ],
      figuras: [
        {
          titulo: "Kobe plot",
          alt: "Kobe phase plot of the bullseye puffer on the Pacific coast: yearly trajectory from 2000 to 2020 by B/BMSY and F/FMSY, with the four status quadrants and the 50%, 80% and 95% confidence regions around the last year. The series starts in 2000 in the green quadrant, at about 1.4 times the biomass at maximum sustainable yield and 0.25 times the reference fishing mortality, and stays in that quadrant until 2016 (about 1.45 and 0.62), with biomass ranging between 1.5 and 1.7 and fishing mortality below 0.7. Mortality then rises and 2020 falls in the orange quadrant, at about 1.2 times the reference biomass and 1.4 times the reference mortality. The probability of each quadrant is 65.4% orange, 18.5% red, 15.6% green and 0.5% yellow.",
          nota: "Historical status of the bullseye puffer (Sphoeroides annulatus) on the Pacific coast, shown in a Kobe phase plot. Biomass stays above the level that produces maximum sustainable yield throughout the period, but in 2020 fishing mortality exceeds the reference level.",
        },
      ],
    },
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
