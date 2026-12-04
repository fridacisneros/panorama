import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Octopus",
  zona: "Gulf of Mexico and Caribbean Sea",
  captura: "37,000 tonnes",
  descripcion: "Endemic species of high commercial and cultural value",
  ficha: {
    generalidades: {
      descripcion: [
        "The octopus fishery is one of the most important in Mexico; it yields an average of 37,000 tonnes a year, and reached 47,000 tonnes in 2021, 2.4% of the national fisheries production, worth 3,289 million pesos. Its high economic value makes it the country's third most important fishery, after shrimp and tuna. Nationally, Yucatán and Campeche are the main producers, landing 94.5% of the catch (SIAP, 2022); the Yucatán Peninsula fishery is considered the largest in the Americas, with 30% of the continent's production.",
        "In the Gulf of Mexico and Caribbean Sea, the octopus fishery is based mainly on two species: the Mexican four-eyed or red octopus (Octopus maya) and the common octopus (O. americanus, formerly O. vulgaris). O. maya has made up about 75% of the total catch since 1998, reaching 86% in 2020. A third species, the island octopus (O. insularis), is caught in Veracruz in a small proportion (0.1%) regionally, but has great local economic and cultural value.",
      ],
      embarcaciones:
        "Two fleets take part: the small-scale (artisanal) fleet and the medium-range fleet. The artisanal fleet is the largest and operates along the whole coast of Campeche, Yucatán and northern Quintana Roo (small boat with a 115 HP outboard engine, up to 2 dinghies and 4 fishers). Fishing takes place only during the day using the Campeche method or \"gareteo\": the boat drifts, dragging monofilament lines baited with crab (blue crab and spider crab) tied to \"jimbas\" (bamboo poles). In Veracruz (Veracruz Reef System) octopus is caught by free diving with an octopus hook or pole. The medium-range fleet in Yucatán operates almost only out of Progreso: a vessel of more than 10 t net tonnage that acts as a mother ship carrying up to 12 dinghies, each with a pair of jimbas and 5 baited lines.",
      especiesObjetivo: [{ nombre: "Mexican four-eyed (red) octopus" }, { nombre: "Common octopus" }],
      especiesAsociadas: [{ nombre: "Veracruz island octopus" }],
    },
    indicadores: {
      indicadoresClave: [
        { etiqueta: "National share", unidad: "of national fisheries production" },
        { etiqueta: "Fishers", unidad: "fishers in total" },
        { etiqueta: "Indirect jobs", unidad: "approximately" },
        { etiqueta: "Export value", unidad: "million US dollars (SIAP, 2022)" },
        { etiqueta: "Main importers", valor: "Italy", unidad: "followed by Portugal and Spain" },
      ],
      capturaPorEstado: [
        {
          titulo: "Historical octopus catch in the Gulf of Mexico and Caribbean Sea, 1998-2023",
          nota: "Series read from figure 1 of the National Fisheries Chart (Fisheries and Aquaculture Information System, CONAPESCA); annual values are approximate, but they match the figures cited in the text: the historical maximum of 51,173 tonnes in 2018 (37,913 of O. maya and 13,260 of O. americanus), the minimum of 22,177 tonnes in 2020 and the averages of 17,953 ± 4,588 tonnes (1998-2010) and 32,775 ± 7,963 tonnes (2011-2023). In the original figure a vertical dotted line marks 2011, after which the average catch increases.",
          series: [{ estado: "Total" }, { estado: "Mexican four-eyed octopus (O. maya)" }, { estado: "Common octopus (O. americanus)" }],
        },
        {
          titulo: "Historical catch of Mexican four-eyed octopus (O. maya) in Yucatán and Campeche, 1998-2023",
          nota: "Series read from figure 2 of the National Fisheries Chart (Fisheries and Aquaculture Information System, CONAPESCA); annual values are approximate. The split of the catch between the two states stayed similar before 2011 —53% Yucatán (7,173 tonnes) and 47% Campeche (6,008 tonnes)—, while in 2011-2023 it rose in Yucatán to 60% (14,807 tonnes) and fell in Campeche to 40% (9,678 tonnes).",
          series: [{ estado: "Total" }, null, null],
        },
        {
          titulo: "Historical octopus catch in Quintana Roo and Veracruz, 1998-2022",
          nota: "Series read from figure 3 of the National Fisheries Chart (Statistical Yearbooks of Aquaculture and Fisheries, CONAPESCA); annual values are approximate. The average catch in Quintana Roo went from 177 ± 146 tonnes a year in 1998-2009 to 298 ± 196 tonnes between 2010 and 2022. In Veracruz the catch is relatively stable, averaging 80 ± 49 tonnes a year, with a historical maximum of 243 tonnes in 1998 and a minimum of 20 tonnes in 2019.",
        },
      ],
      indicadoresParticipacion: [
        { etiqueta: "Yucatán — common octopus", unidad: "of the species' total catch" },
        { etiqueta: "Quintana Roo — common octopus", unidad: "of the species' total catch" },
        { etiqueta: "Yucatán — Mexican four-eyed octopus", unidad: "14,807 tonnes a year (2011-2023)" },
        { etiqueta: "Campeche — Mexican four-eyed octopus", unidad: "9,678 tonnes a year (2011-2023)" },
      ],
    },
    ambiente: [
      "Based on indirect evidence, it has been hypothesized that octopus populations, and cephalopods in general, have been proliferating worldwide and specifically around the Yucatán Peninsula because of more favorable environmental conditions brought about by global warming and the depletion of fish stocks that could be competitors or predators. The upwelling driven by the Loop Current, present in spring and summer, cools bottom water to 20 °C, which would favor aggregation and spawning events of O. maya.",
      "According to Reyes-Bonilla et al. (2021), under two climate change scenarios (SSP5/SSP585, fossil-fuel driven, and SSP1/SSP126, sustainability, for 2050), the distribution of O. maya covers about 42,000 km². On average across both future scenarios its habitat would shrink by 19%, limiting it to the shallowest areas of the Campeche and Yucatán Bank and reducing its range to 34,000 km².",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "NOM-008-SAG/PESC-2015, to manage the use of octopus species in waters under federal jurisdiction of the Gulf of Mexico and Caribbean Sea.",
        sustento: "DOF: 13/04/2016",
      },
      {
        instrumento: "2. Fishery Management Plan",
        disposicion: "Agreement publishing the Fishery Management Plan for octopus (O. maya and O. vulgaris) of the Gulf of Mexico and Caribbean Sea.",
        sustento: "DOF: 15/07/2014",
      },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permit for octopus and fishing concessions.",
        sustento: "Technical opinion of IMIPAS. Article 36, Section III of the LGPAS (DOF, 24/04/2018).",
      },
      {
        instrumento: "4. Minimum size",
        disposicion: "110 mm mantle length for both sexes and species (Octopus maya and O. americanus) in the Gulf of Mexico and Caribbean Sea.",
        sustento: "Section 4.2, NOM-008-SAG/PESC-2015 (DOF: 13/04/2016).",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Small boat with an outboard engine of up to 85.76 kW (115 HP), at most two dinghies and four fishers; drift fishing (\"gareteo\"). Large vessel with up to 12 dinghies and 12 fishers. In the PNSAV (Veracruz Reef System National Park), fishing must be done by free diving at depths of less than three meters, optionally with an octopus pole.",
        sustento: "Section 4.3, NOM-008-SAG/PESC-2015 (DOF: 13/04/2016).",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "From December 16 to July 31 every year in Campeche, Yucatán and Quintana Roo. From January 1 to the last day of February and from August 1 to 30 every year for red octopus in the Veracruz Reef System National Park.",
        sustento: "NOM-009-PESC-1993 (DOF: 04/03/1994). Amending agreement (DOF: 30/07/2015).",
      },
      {
        instrumento: "7. Quota",
        disposicion: "Varies every year according to the technical assessment issued by IMIPAS.",
        sustento: "Technical assessment of IMIPAS.",
      },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Artisanal fleet (Yucatán Peninsula): fiberglass boats 5 to 10.5 m long with outboard engines, up to two dinghies. Artisanal fleet (Veracruz): fiberglass boats with free diving and octopus pole. Medium-range fleet (Yucatán): vessel of more than 10 t net tonnage acting as a mother ship carrying up to 12 dinghies.",
        sustento: "Technical opinion of IMIPAS. Commercial fishing permits. NOM-008-SAG/PESC-2015 (DOF: 13/04/2016). Article 4, Section XVII, LGPAS (DOF: 24/04/2018).",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Yucatán: 901 permits (2,768 small boats and 411 large vessels). Campeche: 628 permits (1,178 small and 1 large). Quintana Roo: 15 permits (245 small). Veracruz: 18 permits (75 small). Tabasco: one permit (one large). Tamaulipas: one permit (two small).",
        sustento: "Registers of Commercial Fishing Permits and Concessions in force as of April 2024.",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Waters under federal jurisdiction and lagoon systems of the Gulf of Mexico and Caribbean Sea. Agreement establishing a temporary partial fishery refuge zone off the Municipality of Celestún, Yucatán.",
        sustento: "Commercial fishing permit and concessions. DOF: 02/10/2019.",
      },
    ],
    status: {
      cards: [
        { especie: "Mexican four-eyed octopus (Octopus maya)", zona: "Yucatán Peninsula" },
        { especie: "Common octopus (Octopus americanus)", zona: "Yucatán Peninsula" },
      ],
      estrategia: "Catch quota per fishing season.",
      tacticas: [
        "Fishing effort control",
        "Minimum catch size",
        "Spawning and growth closure",
        "Regulation of fishing gear",
        "Fishery refuge zone",
      ],
      figuras: [
        {
          titulo: "Biomass dynamics and catch rates of Mexican four-eyed octopus and common octopus on the Yucatán Peninsula",
          alt: "Two panels with the biomass at the start of the season, in thousands of tonnes, from 2000 to 2022. The top panel is the Mexican four-eyed octopus (Octopus maya) and the bottom one the common octopus (Octopus americanus). In each, the green dots are the biomass estimated with CatDyn —their size is proportional to the precision of the estimate—, the black line is the Pella-Tomlinson model biomass with its grey bands of 2, 4 and 6 standard deviations, the blue bars are the annual catch and the horizontal red line is the average total latent productivity, with its standard error band in red. A red arrow marks the year 2011 in both panels.",
          nota: "Figure 4 of the National Fisheries Chart. Biomass dynamics (green dots and black lines), realized catch rates (blue bars) and sustainable catch rates (average total latent productivity) of the Mexican four-eyed octopus (Octopus maya) and the common octopus (Octopus americanus) on the Yucatán Peninsula. The red arrow marks the year in which the biomass dynamics parameters change: the symmetry of the production function (p) in O. maya and the carrying capacity of the environment (K) in O. americanus. CatDyn biomass is weighted by q (1/CV(Biomass)) /(1/min (CV (Biomass))), where q = 0.3 and 0.15 for O. maya and O. americanus, respectively, so the most precise estimates look larger. The areas around the red lines are standard error bands.",
        },
      ],
    },
    recomendaciones: [
      { recomendacion: "Implement the strategies and actions set out in the Fishery Management Plan.", avance: "No information" },
      { recomendacion: "Keep fishing effort at its current level and do not increase it.", avance: "No information" },
      { recomendacion: "Update the Fishery Management Plan and NOM-008-SAG/PESC-2015.", avance: "No information" },
      { recomendacion: "Promote co-management through the Fishery Management Advisory Committee.", avance: "No information" },
      {
        recomendacion: "Adopt the average total latent productivity (PLT) as the Limit Reference Point and update it every year with the available fishery data.",
        avance: "No information",
      },
      {
        recomendacion: "Regulate the number of dinghies allowed per type of vessel and check fishing gear against NOM-008-SAG/PESC-2015.",
        avance: "No information",
      },
      {
        recomendacion: "Avoid using grapnels in drift fishing gear when fishing at or shallower than the 30 m isobath, the area of highest Octopus maya abundance.",
        avance: "No information",
      },
      { recomendacion: "The fishing quota must not exceed the Limit Reference Point.", avance: "No information" },
      {
        recomendacion: "Strengthen inspection and enforcement to prevent poaching by diving and other unauthorized gear.",
        avance: "No information",
      },
      {
        recomendacion: "Ban the use of at-risk or specially protected species as bait for catching octopus.",
        avance: "No information",
      },
      { recomendacion: "Break down catches by species in landing reports.", avance: "No information" },
    ],
  },
}

export default ficha
