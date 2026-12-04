import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Gulf of Mexico swimming crabs",
  zona: "Gulf of Mexico and Caribbean Sea",
  captura: "12,700 tonnes",
  descripcion: "Blue crab and Rathbun's swimming crab (Callinectes) caught with crab rings and Chesapeake-type traps in lagoons and coastal waters from Tamaulipas to Campeche",
  ficha: {
    generalidades: {
      descripcion: [
        "Swimming crab fishing in Tamaulipas, Veracruz, Tabasco and Campeche is one of the main coastal fisheries of the Gulf of Mexico. It is a small-scale fishery, with a relatively simple operation and relatively low-cost gear. It plays an important role in the municipal, regional and national economy, as a valuable source of food and jobs, especially for coastal communities.",
        "Mexico has ten swimming crab species of the genus Callinectes, and four of them support the Gulf of Mexico fishery (Callinectes sapidus, Callinectes rathbunae, Callinectes similis and Callinectes bocourti). In Tamaulipas and Veracruz the fishery is based mainly on the blue crab (C. sapidus) and Rathbun's swimming crab (C. rathbunae), which share the same ecological niche. Blue crab ranges from Tamaulipas to Chetumal, Quintana Roo; Rathbun's swimming crab from the Río Bravo in Tamaulipas to Laguna de Términos in Campeche.",
      ],
      embarcaciones:
        "The fishing units are small wooden or fiberglass boats with outboard engines or propelled by oars or wooden poles. One or two fishers take part.",
      artesPesca:
        "Crab rings (also called pots) and/or Chesapeake-type traps (crab traps) are used. Both are passive gear: crabs have to swim into them to be caught. Rings are made of corrugated rebar or steel wire rod with a net hung on them; they are baited with fish scraps or chicken feet and carry a bright buoy so they can be found. Traps are rigid wire-rod frames covered with chicken wire or nylon mesh, with one or more entrances, a bait box and a release door.",
      especiesObjetivo: [{ nombre: "Blue crab" }, { nombre: "Rathbun's swimming crab" }],
      especiesAsociadas: [
        { nombre: "Lesser blue crab" },
        { nombre: "Bocourt swimming crab" },
        { nombre: "Dana swimming crab" },
        { nombre: "Ornate blue crab" },
        { nombre: "Speckled swimming crabs" },
        { nombre: "Florida stone crab" },
      ],
    },
    indicadores: {
      datosDestacados: [
        "Three catch levels are seen in the Gulf of Mexico and Caribbean Sea: an average of 12,288 t/year (1993–1999), 9,662 t/year (2000–2013) and a rebound to 15,372 t/year (2014–2019).",
        "Tamaulipas and, above all, Campeche have driven the regional upward trend since 2013; Tabasco's production has stayed below average since 2007.",
        "Nominal effort recorded in the SAP (2016–2021): Tamaulipas 81 permit holders and 990 boats; Veracruz 136 permit holders and 2,190 boats; Tabasco 33 permit holders and 208 boats; Campeche 49 permit holders and 236 boats; Yucatán 11 permit holders and 40 boats.",
      ],
      capturaPorEstado: [
        {
          titulo: "Annual swimming crab production in the Gulf of Mexico and Caribbean Sea, 1991–2019 (Statistical Yearbooks)",
          nota: "Series read from figure 1 of the National Fisheries Chart; annual values are approximate.",
          series: [{ estado: "Total catch" }],
        },
        {
          titulo: "Annual swimming crab production by state, 1991–2019 (Statistical Yearbooks)",
          nota: "Series read from figure 2 of the National Fisheries Chart; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "Spawning takes place near the coast in spring and summer, coinciding with stronger winds and topographic upwelling. The rainy season favors growth because of the nutrients brought by river inflows. The species is linked to tides and the lunar phase, which create turbulence that can act as a mechanical transport agent, resuspending it and recycling the nutrients it feeds on.",
      "Regarding climate change, in the United States populations of C. sapidus have been seen to shift some 500 kilometers toward the Gulf of Maine because of rising mean water temperatures. The effects of these movements on the ecosystem are unclear, since as an invasive species it may harm other marine resource populations.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      { instrumento: "2. Fishery Management Plan" },
      { instrumento: "3. Type of access", disposicion: "Commercial fishing permit.", sustento: "Technical opinion of INAPESCA." },
      {
        instrumento: "4. Minimum size",
        disposicion: "110 mm carapace width, spine to spine.",
        sustento: "DOF: 18/04/1974.",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Crab rings (crab pots) and crab traps, with no mandatory specifications. Passive, baited gear with a bright buoy so it can be found; it is set in shallow areas, left to soak and hauled up to remove the catch.",
        sustento: "Commercial fishing permit for swimming crab.",
      },
      { instrumento: "6. Closed season" },
      { instrumento: "7. Quota" },
      { instrumento: "8. Fishing unit", disposicion: "Small boats.", sustento: "Commercial fishing permit." },
      {
        instrumento: "9. Current authorized effort",
        disposicion: "Tamaulipas: 81 permit holders, 990 boats, 6,785 rings and 62,715 traps. Veracruz: 136 permit holders, 2,190 boats, 105,878 rings and 88,878 traps. Tabasco: 33 permit holders, 208 boats and 16,013 traps. Campeche: 49 permit holders, 236 boats, 2,569 rings and 30,783 traps. Yucatán: 11 permit holders, 40 boats and 540 traps.",
        sustento: "SAP information 2016 to 2021, current permits.",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine and coastal waters under federal jurisdiction, lagoon and estuarine systems of the Gulf of Mexico.",
        sustento: "Commercial fishing permit.",
      },
    ],
    status: {
      cards: [
        { especie: "Swimming crabs (Callinectes spp)", zona: "Gulf of Mexico" },
      ],
      estrategia: "Variable harvest rate.",
      tacticas: [
        "Fishing effort control",
        "Minimum catch size",
        "Release of egg-bearing females",
        "Fishery refuge zones",
      ],
    },
    recomendaciones: [
      { recomendacion: "Do not increase fishing effort.", avance: "No information" },
      { recomendacion: "Regulate fishing gear (maximum number of crab rings or traps).", avance: "No information" },
      {
        recomendacion: "Prepare Fishery Management Plans for swimming crab that include, among other measures, a minimum catch size per species, areas closed to fishing for egg-bearing females and juveniles, release of sponge (berried) females, and innovation and/or updating of fishing gear.",
        avance: "No information",
      },
    ],
  },
}

export default ficha
