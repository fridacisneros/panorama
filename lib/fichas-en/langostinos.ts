import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "River prawns",
  zona: "Gulf of Mexico and Caribbean Sea",
  captura: "2,061 tonnes",
  descripcion: "Crustacean with strong potential for aquaculture growth",
  ficha: {
    generalidades: {
      descripcion: [
        "Nationally, the river prawn fishery ranks 45th by production volume but 33rd by economic value. Production has fallen at an average annual rate of -7.13% over the last 10 years. The Gulf of Mexico contributes 44.2% of national production, with Guerrero, Veracruz and Tabasco the main producers (77% of the national total). The economic value generated in 2020 was 134,452,000 MXN, 32% less than in 2019. For the Gulf of Mexico, the 2020 value was 75,070,000 MXN (55.8% of the value of the national catch), with Veracruz the leading state (39,225,000 MXN), followed by Tabasco (30,809,000 MXN).",
        "The economic importance of Macrobrachium species varies with the species, season and availability. IMIPAS found that the river shrimp known as prieto, pigua or manudo (M. acanthurus and M. heterochirus) sells for 30.00 to 140.00 MXN per kilogram, while the pigua, mayacastle or acamaya (M. carcinus), larger but less abundant, can sell for 400.00 to 2,000.00 MXN per kilogram at cooperatives or landing sites.",
      ],
      embarcaciones:
        "Each fisher can carry 30 to 130 traps per dugout-type boat (cayuco) of wood or fiberglass (4.5 to 8 meters long), with an outboard engine of 15 to 30 horsepower or with wooden oars.",
      artesPesca:
        "River prawns (pigua) are caught with traps and pots of different materials and shapes depending on the region and season. In Tabasco the main one is the \"porrón\" trap (30-38 cm long and 20-27 cm wide, with one-inch mesh at the mouth); also the line porrón (strings of 20 traps linked by a ~2 m rope) and, to a lesser extent, sack-type and mesh-type traps (44-46 cm long). Fishers set the baited traps —mostly with coconut— in strategic spots in streams, rivers, lagoons and marshes, and check them every two or three days.",
      especiesObjetivo: [
        { nombre: "Bigclaw river shrimp (pigua, acamaya)" },
        { nombre: "Cinnamon river prawn" },
        { nombre: "Cascade river prawn" },
      ],
      especiesAsociadas: [
        { nombre: "Bigmouth sleeper" },
        { nombre: "Armored catfish (diablo)" },
        { nombre: "Fat sleeper" },
        { nombre: "Swimming crab" },
        { nombre: "Crayfish (acocil)" },
      ],
    },
    indicadores: {
      indicadoresClave: [{ etiqueta: "Gulf production trend", unidad: "compared with the 2010 to 2020 average" }],
      capturaPorEstado: [
        {
          titulo: "River prawn catch by state and for the Gulf of Mexico, 1980-2020",
          nota: "Series read from figure 1a of the National Fisheries Chart (Statistical Yearbooks of Aquaculture and Fisheries, CONAPESCA); annual values are approximate and the Gulf of Mexico series is the sum of the four states. The averages for the last five years (2016-2020) do match the figures cited in the text: 958.5 t in Veracruz, 850.1 t in Tabasco, 232.8 t in Tamaulipas and 19.6 t in Campeche. Gulf of Mexico production has fallen 8.1% compared with the 2010 to 2020 average, with a sharp drop in the last three years (2018-2020), mainly in Veracruz and Tabasco.",
          series: [{ estado: "Gulf of Mexico" }, null, null, null, null],
        },
      ],
    },
    ambiente: [
      "How long river prawn spawning takes depends strongly on factors such as temperature; differences have been found between eggs incubated at different temperatures. Studies show that in Macrobrachium species temperature is a key driver of metabolic rate, which directly affects body size, as river prawns find it very hard to compensate for physiological variations.",
      "Changes in temperature, salinity and other properties of water bodies alter the distribution and productivity of crustaceans and mollusks. As factors such as ocean pH, acidification, rising temperatures and eutrophication intensify, the changes they cause in ecosystems and in river prawns will have ever greater impact, directly disrupting the fishing sector.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "NOM-060-SAG/PESC-2016, responsible fishing in inland freshwaters under federal jurisdiction. Specifications for the use of fishery resources.",
        sustento: "DOF, 19/09/2016",
      },
      { instrumento: "2. Fishery Management Plan" },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permits for small boats in the river prawn fishery.",
        sustento: "Technical opinion of IMIPAS. Article 36, Section III of the LGPAS (DOF, 24/04/2018).",
      },
      {
        instrumento: "4. Minimum size",
        disposicion: "Macrobrachium acanthurus 75 mm total length. Macrobrachium carcinus 150 mm. Macrobrachium heterochirus 80 mm.",
        sustento: "NOM-060-SAG/PESC-2016 (DOF, 19/09/2016).",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Traps or pots with a mouth opening of at least 10 cm, built of wire rod or corrugated rebar, round or rectangular, at most 0.5 m in diameter and/or side, covered with cloth or nylon netting with a minimum mesh of 25.4 mm (1 inch).",
        sustento: "Technical opinion of IMIPAS. Commercial fishing permits. NOM-060-SAG/PESC-2016 (DOF, 19/09/2016).",
      },
      { instrumento: "6. Closed season" },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boats with a maximum overall length of 10.5 meters, without a full deck and with an outboard engine of up to 75 horsepower, or without an engine.",
        sustento: "Technical opinion of IMIPAS. Commercial fishing permits. NOM-060-SAG/PESC-2016 (DOF, 19/09/2016). Article 4, Section XVII, LGPAS (DOF: 24/04/2018).",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "170 commercial fishing permits for the river prawn fishery, covering 1,455 small boats (538 in Tabasco, 124 in Tamaulipas and 793 in Veracruz).",
        sustento: "Registers of Commercial Fishing Permits and Concessions in force as of April 2024.",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Inland waters under federal jurisdiction and lagoon systems of the Gulf of Mexico and Caribbean Sea.",
        sustento: "Commercial fishing permits for small boats in the river prawn fishery.",
      },
    ],
    status: {
      cards: [
        { especie: "Cinnamon river prawn (Macrobrachium acanthurus)", zona: "Tabasco" },
        { especie: "River prawns (Macrobrachium spp)", zona: "Gulf of Mexico" },
      ],
      estrategia: "Variable harvest rate.",
      tacticas: [
        "Fishing effort control",
        "Regulation of fishing gear and methods",
        "Minimum catch size by species",
        "Fishing area",
      ],
      rmsNota: "Table 1 of the National Fisheries Chart: maximum sustainable yield (MSY) and its confidence intervals (CI) for the river prawn fishery (Macrobrachium spp), estimated for each Gulf of Mexico and Caribbean Sea state. The Gulf of Mexico MSY is estimated from the regional series as a whole, so it does not equal the sum of the states.",
    },
    recomendaciones: [
      { recomendacion: "Draw up a Fishery Management Plan to promote the recovery of the resource.", avance: "No information" },
      {
        recomendacion: "Promote the review, analysis and update of NOM-060-SAG/PESC-2016 in line with the current state of the river prawn fishery.",
        avance: "No information",
      },
      { recomendacion: "Implement regulatory measures to protect the reproduction and spawning period.", avance: "No information" },
      {
        recomendacion: "Ensure enforcement of rule 4.1.1 of NOM-064-SAG/PESC/SEMARNAT-2013, which prohibits structures or systems that control water flow.",
        avance: "No information",
      },
      { recomendacion: "Ban the shelling of all river prawn species of the genus Macrobrachium.", avance: "No information" },
      { recomendacion: "Return egg-bearing females of any Macrobrachium river prawn species to the water.", avance: "No information" },
      { recomendacion: "Do not increase fishing effort.", avance: "No information" },
      { recomendacion: "Promote the farming of native river prawns, mainly Macrobrachium carcinus.", avance: "No information" },
      { recomendacion: "Extend the scope of NOM-060-SAG/PESC-2016 to coastal lagoon environments.", avance: "No information" },
    ],
  },
}

export default ficha
