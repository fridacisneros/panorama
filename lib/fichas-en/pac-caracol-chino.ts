import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { REC, SUSTENTO, zonaPesca } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "Murex snails (caracol chino)",
  zona: "Pacific coast",
  captura: "2,702 tonnes",
  descripcion: "Gastropods (Muricanthus, Phyllonotus) of sandy and rocky bottoms in northwestern Mexico, caught by diving and with traps",
  ficha: {
    generalidades: {
      descripcion: [
        "Murex snails (Muricanthus nigritus and Phyllonotus erythrostomus) are marine gastropods with short spike-like projections on their shells, transverse lines in pink or black depending on the species, and an operculum protecting the soft body. They are predators that feed on bivalves, mainly mussels and small clams. Adults reach 85 to 95 millimeters. They live mainly along the Mexican Pacific coast, from a few centimeters to 60 meters deep, on sand, mud and gravel bottoms.",
        "They reach sexual maturity at 2 to 3 years old and spawn from May to August. They form large breeding aggregations of thousands of individuals where they spawn; embryos are incubated in capsules (resembling «flowers») for 18 to 31 days. Larvae then hatch and feed on phytoplankton, becoming juveniles of about 60 millimeters in about a year. These aggregations make the snails easy to spot, and that is when the commercial catch takes place.",
      ],
      embarcaciones:
        "Black murex (Muricanthus nigritus) is caught by diving, while pink-mouthed murex (Phyllonotus erythrostomus) is caught with traps. For pink-mouthed murex, the fishing unit is a small boat with an outboard engine, two fishers (deckhand and boat operator), a plastic crate and Chesapeake-type traps. For black murex, a small boat (panga) with an outboard engine and «hookah» diving gear with a compressor is used, with two to four fishers: boat operator («popero» or «bombero»), line tender and diver.",
      especiesObjetivo: [{ nombre: "Black murex" }, { nombre: "Pink-mouthed murex" }],
      especiesAsociadas: [{ nombre: "Warrior swimming crab" }, { nombre: "Arched swimming crab" }, { nombre: "Finescale triggerfish" }],
    },
    indicadores: {
      capturaPorEstado: [
        {
          titulo: "Murex snail catch by state, 2000–2020 (CONAPESCA)",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "In winter most snails have been found to stay inactive and buried near rocky areas, and many return to the same site to breed each year, forming breeding aggregations that fishers call «bultos». At this time they mate by internal fertilization and the female lays her eggs in capsules on other snails' shells. Some of these aggregations occur at water temperatures of 22 to 31 °C, with a female-to-male ratio close to 1:1. Sea surface temperature and tidal exchange influence pink-mouthed and black murex populations: from May to August, sea surface temperature on the west coast of the Baja California Peninsula rises from 16.2 to 21.6 °C, and in the Gulf of California from 24.0 to 29.8 °C, favoring maturation and spawning during the reproductive period in late spring and early summer.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      { instrumento: "2. Fishery Management Plan" },
      { instrumento: "3. Type of access", disposicion: "Commercial fishing permit for murex snail.", sustento: SUSTENTO.opinion2023 },
      {
        instrumento: "4. Minimum size",
        disposicion: "90 millimeters shell length for Muricanthus nigritus and Phyllonotus erythrostomus.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Black murex: hand harvesting and «hookah» surface-supplied diving. Pink-mouthed murex: Chesapeake traps in Sonora and baited traps of varying size and material in Baja California; in Baja California Sur, hand harvesting and «hookah» diving.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "6. Closed season" },
      {
        instrumento: "7. Quota",
        disposicion: "Annual catch quota by zone, with a variable harvest rate.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "8. Fishing unit",
        disposicion: "For pink-mouthed murex: small boat with an outboard engine, two fishers (deckhand and boat operator), a plastic crate and Chesapeake-type traps. For black murex: small boat (panga) with an outboard engine and «hookah» diving gear with a compressor, with two to four fishers (boat operator or «popero»/«bombero», line tender and diver).",
        sustento: SUSTENTO.dictamenArt4,
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Baja California: 13 boats. Baja California Sur: 13 boats. Sonora: 441 boats. Sinaloa: 132 boats. Guerrero: 8 boats.",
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
        { especie: "Murex snails (caracol chino)", zona: "Sonora" },
        {
          especie: "Murex snails (caracol chino)",
          zona: "Channels and estuaries of López Mateos (Baja California Sur)",
        },
        {
          especie: "Murex snails (caracol chino)",
          zona: "Baja California, rest of Baja California Sur and Sinaloa",
        },
      ],
      estrategia: "Harvest rate that keeps the population maximally sustainably fished.",
      tacticas: [
        "Catch quota",
        "Fishing effort control",
        "Minimum catch size",
        "Bed rotation",
        "Spawning closure",
        "Fishery refuge zone",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "As provided in the LGPAS and the applicable regulations, do not increase the number of boats in lagoon systems and fishing areas that are Maximally Sustainably Fished in Sonora, and in the channels and estuaries of López Mateos, Baja California Sur.",
        avance: "No information",
      },
      {
        recomendacion: "In areas with Undetermined status, the number of boats will be set according to the availability of the resource in each area, after an assessment and opinion by INAPESCA, considering the profitability and resource management criteria set by the fisheries authority.",
        avance: "No information",
      },
      REC.nuevasZonas,
      { recomendacion: "Set seasonal closures to protect the spawning period in the fishing areas.", avance: "No information" },
      REC.nom,
      {
        recomendacion: "Implement zoning and management programs by fishing zone and/or defined areas, as provided in the LGPAS and the applicable regulations.",
        avance: "No information",
      },
      REC.bitacoras,
      REC.buceo30,
    ],
  },
}

export default ficha
