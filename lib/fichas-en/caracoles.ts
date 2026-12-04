import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Conchs and whelks",
  zona: "Gulf of Mexico and Caribbean Sea",
  captura: "14,062 tonnes",
  descripcion: "Slow-growing, highly prized mollusks",
  ficha: {
    generalidades: {
      descripcion: [
        "Off the coast of Campeche, the most abundant commercially important conch species are the black or tomburro conch (Turbinella angulata) and the lightning whelk or lix (Sinistrofulgur perversum), which make up 87%; the rest are the milk conch (Macrostrombus costatus), the horse conch or chacpel (Triplofusus giganteus) and occasionally the tulip snail (Fasciolaria tulipa). The horse conch has the highest commercial value, but also the smallest share of the catch in recent years, only 2.5% of the total commercial catch.",
      ],
      embarcaciones:
        "The fishing unit for conch in Campeche is a small boat 5 to 8 meters long with a 60 to 115 HP outboard engine and a maximum storage capacity of 0.5 tonnes. Boats are crewed by four to seven fishers with scuba gear, and collection is by hand. In Campeche the fishery is carried out by five fishing communities, with landings concentrated in Isla Aguada, Champotón, Seybaplaya, the port of Campeche and Isla Arena.",
      artesPesca:
        "Conch is harvested with artisanal methods: hand collection in the intertidal zone (low-tide gathering), free diving and hookah (surface-supplied) diving for the larger species. Low-tide gathering and hookah diving are not allowed under NOM-064-SAG/PESC/SEMARNAT-2013 and NOM-013-SAG/PESC-2016. Diving takes place along the entire Campeche coast, from Isla Aguada to Isla Arena, at depths of 2 to 12 meters.",
      especiesObjetivo: [
        { nombre: "West Indian chank (tomburro)" },
        { nombre: "Lightning whelk" },
        { nombre: "Milk conch" },
        { nombre: "Florida horse conch (chacpel)" },
        { nombre: "True tulip" },
        { nombre: "West Indian fighting conch" },
        { nombre: "West Indian crown conch" },
        { nombre: "Crown conch (chivita)" },
        { nombre: "Queen conch" },
      ],
    },
    indicadores: {
      indicadoresClave: [
        { etiqueta: "Average national catch 2016-2020", unidad: "tonnes a year" },
        { etiqueta: "Queen conch abundance at Banco Chinchorro", unidad: "ind/m² on average 1989-2022 (SD = 0.039)" },
        { etiqueta: "Abundance in 2022 vs. 2017-2021", unidad: "above the 0.065 ind/m² average of the previous five years" },
      ],
      capturaPorEstado: [
        {
          titulo: "Conch catch nationally and in Campeche, 1980-2020",
          nota: "Series read from figure 1a of the National Fisheries Chart (CONAPESCA Statistical Yearbooks and databases); values are approximate. The trend is upward both in Campeche and nationally, with a five-year average (2016-2020) of 6,192 tonnes in Campeche and 14,062 tonnes nationally.",
          series: [{ estado: "National" }, null],
        },
        {
          titulo: "Conch catch in the other Gulf of Mexico and Caribbean states, 1980-2020",
          nota: "Series read from figure 1b of the National Fisheries Chart; values are approximate. Since 2010 the catch has trended down in these states, with 2010-2020 averages of 233 tonnes for Veracruz, 75 tonnes for Quintana Roo, 43 tonnes for Tabasco and 36 tonnes for Yucatán.",
        },
        {
          titulo: "Economic value of conch production in Campeche, 2009-2020",
          nota: "Series read from figure 2 of the National Fisheries Chart (CONAPESCA Statistical Yearbooks and databases); values are approximate. Over the period, Campeche averaged 5,277 tonnes live weight worth an average of 49.34 million pesos: 2018 was the highest-value year at 80.329 million and 2014 the lowest at 18.74 million.",
          unidadIzquierda: "Million pesos",
          unidadDerecha: "Tonnes",
          series: [{ estado: "Production value" }, { estado: "Live weight" }],
        },
        {
          titulo: "Queen conch (L. gigas) abundance at Banco Chinchorro, Quintana Roo, 1989-2022",
          nota: "Series read from figure 3 of the National Fisheries Chart (biological monitoring by the National Institute of Fisheries and Aquaculture); values are approximate and years without surveys (1990 and 2000) are missing. Abundance has ranged from 0.005 ind/m² in 1999 to 0.157 ind/m² in 1989, averaging 0.062 ind/m² (SD = 0.039). In 2022, the latest survey year, abundance was 15% above the 0.065 ind/m² average of the previous five years (2017-2021).",
          unidadIzquierda: "ind/m²",
          series: [{ estado: "Queen conch abundance" }],
        },
      ],
    },
    ambiente: [
      "Conchs are widely distributed throughout the Gulf of Mexico and Caribbean Sea, represented by several species that are especially vulnerable to the direct or indirect effects of climate change on their habitat, vegetation and fauna, and to changes in currents and waves. Conch shells are made mainly of calcium carbonate, which is affected by increasing ocean acidification, resulting in less dense shells and more energy spent building them, with knock-on effects on growth rates.",
      "Temperature increases attributed to climate change bring stronger currents and waves, changes in the patterns of northers (winter cold fronts) and hurricanes, and sea-level rise, which directly affect conch nursery, recruitment, refuge and spawning sites.",
      "Climate change has also increased the frequency of red tides, which affect conchs through the transfer of biotoxins produced by these algae, a problem that directly affects people who eat them.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "NOM-013-SAG/PESC-2016, to regulate the use of conch species in waters under federal jurisdiction of the Gulf of Mexico and Caribbean Sea.",
        sustento: "DOF: 19/08/2016",
      },
      {
        instrumento: "2. Fishery Management Plan",
        disposicion: "Agreement publishing the Fishery Management Plan for the black or tomburro, lightning whelk or lix, horse or chacpel, tulip, milk or lancet, fighting or boxer, crown (molón or nolón) and chivita or noloncito conch species off the coast of the State of Campeche.",
        sustento: "DOF: 25/03/2014",
      },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permit.",
        sustento: "Technical opinion of IMIPAS. Article 36, Section III of the LGPAS (DOF: 24/04/2018).",
      },
      {
        instrumento: "4. Minimum size",
        disposicion: "Shell length (SL) of 30 cm for Triplofusus giganteus; 22 cm for Sinistrofulgur perversum; 20 cm for Lobatus gigas and Turbinella angulata; 18 cm for Macrostrombus costatus; 7 cm for Strombus pugilis; 4 cm for Melongena corona.",
        sustento: "Section 4.3, NOM-013-SAG/PESC-2016 (DOF: 19/08/2016).",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "By hand in the intertidal zone, and by free diving and scuba in the coastal zone down to 12 meters deep.",
        sustento: "Section 4.2.2, NOM-013-SAG/PESC-2016 (DOF: 19/08/2016). Technical assessment of IMIPAS.",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "Campeche: seasonal closure for all species from January 1 to March 14 and from July 16 to December 31. Yucatán: permanent closure for queen, milk, tomburro, chivita and chacpel conchs. Quintana Roo: seasonal closure in February and from May 1 to November 30 for queen conch (Lobatus gigas).",
        sustento: "DOF: 06/05/2008. DOF: 16/03/1994. DOF: 20/03/2015.",
      },
      {
        instrumento: "7. Quota",
        disposicion: "Variable catch quota by zone and bank in Quintana Roo.",
        sustento: "Technical assessment of IMIPAS.",
      },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boats.",
        sustento: "Technical assessment of IMIPAS. Article 4, Section XVII, LGPAS (DOF 24/04/2018).",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "108 permits covering 255 boats in three states: Campeche, Quintana Roo and Veracruz.",
        sustento: "Registers of Commercial Fishing Permits and Concessions in force as of April 2024.",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Coastal marine waters under federal jurisdiction off Veracruz, Tabasco, Campeche and Yucatán, between 2 and 12 m deep. Quintana Roo: 2-10 m and the intertidal zone of coastal lagoons. Queen conch may only be fished in the Banco Chinchorro Biosphere Reserve.",
        sustento: "Commercial fishing permit. DOF: 19/07/2017. NOM-013-SAG/PESC-2016 (DOF: 19/08/2016).",
      },
    ],
    status: {
      cards: [
        {
          especie: "West Indian chank (Turbinella angulata) and lightning whelk (Sinistrofulgur perversum)",
          zona: "Gulf of Mexico and Caribbean Sea",
        },
        {
          especie: "Queen conch (Lobatus gigas), milk conch (Macrostrombus costatus) and Florida horse conch (Triplofusus giganteus)",
          zona: "Gulf of Mexico and Caribbean Sea",
        },
      ],
      estrategia: "Annual catch quota for queen conch in Quintana Roo, and a variable harvest rate in the other Gulf of Mexico states.",
      tacticas: [
        "Fishing effort control",
        "Regulation of fishing gear and methods",
        "Seasonal closures in Campeche and Quintana Roo and a permanent one in Yucatán",
        "Minimum catch size",
        "Fishery refuge zones",
      ],
    },
    recomendaciones: [
      { recomendacion: "Do not increase fishing effort.", avance: "No information" },
      {
        recomendacion: "Amend NOM-013-SAG/PESC-2016 to ban scuba and hookah diving for conch, specifying that hand collection may only be done by free diving.",
        avance: "No information",
      },
      { recomendacion: "Establish the weight-length relationship for the different conch species.", avance: "No information" },
      {
        recomendacion: "Ban fishing outside the authorized fishing areas, in accordance with NOM-013-SAG/PESC-2016.",
        avance: "No information",
      },
    ],
  },
}

export default ficha
