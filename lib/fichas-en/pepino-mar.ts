import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Sea cucumber",
  zona: "Gulf of Mexico and Caribbean Sea",
  captura: "1,458 tonnes",
  descripcion: "Echinoderm of high commercial value in Asian markets",
  ficha: {
    generalidades: {
      descripcion: [
        "According to official statistics, Mexico's sea cucumber catch from 2012 to 2018 was between 762 and 2,762 tonnes a year, 88% of it from the Gulf of Mexico and Caribbean Sea and the remaining 12% from the Mexican Pacific. 94% of the Gulf of Mexico catch comes from Yucatán, where the dominant species is the three-rowed sea cucumber (Isostichopus badionotus), followed by Holothuria floridana. Except for the three-rowed sea cucumber, for which fishing windows with set catch quotas have been opened, all other commercially valuable species have been under a permanent closure in the Gulf of Mexico since 2013.",
      ],
      artesPesca:
        "The three-rowed sea cucumber is caught by hookah (surface-supplied) diving. The diver wears one or two fixed weights on a belt, to which the hose from the tank storing the compressor's air is tied. A fishing trip involves two divers, a hose tender and the captain (sometimes a fifth person to gut the catch). The diver is towed until reaching a patch of sea cucumbers, which are collected in a bag called a \"buxaca\". The equipment includes fins, mask, snorkel, regulators, weights, filter, compressor (5.5 HP, 60-100 psi), receiver tanks, high-pressure hose and buxaca.",
      especiesObjetivo: [{ nombre: "Three-rowed sea cucumber" }],
      especiesAsociadas: [
        { nombre: "Florida sea cucumber" },
        { nombre: "Furry sea cucumber" },
        { nombre: "Donkey dung sea cucumber" },
        { nombre: "Gray sea cucumber" },
      ],
    },
    indicadores: {
      indicadoresClave: [
        { etiqueta: "Three-rowed sea cucumber catch (2010-2018)", unidad: "tonnes a year on average (fresh gutted weight)" },
        { etiqueta: "Beach price (2017-2018)", unidad: "MXN per kilogram fresh gutted" },
        { etiqueta: "Estimated biomass (2018)", unidad: "tonnes gutted weight (LRP: 1,875)" },
        { etiqueta: "CPUE (2018)", unidad: "kg per boat per fishing day" },
      ],
      participacionPorEspecie: [
        {
          titulo: "State shares of sea cucumber production, 2010-2018",
          nota: "Figure 1a of the National Fisheries Chart. Since the fishery began, Yucatán has produced the most in the Gulf of Mexico and Caribbean Sea.",
        },
      ],
      capturaPorEstado: [
        {
          titulo: "Annual production of three-rowed sea cucumber (I. badionotus) in Yucatán, 2010-2018",
          nota: "Series read from figure 1b of the National Fisheries Chart (Fisheries and Aquaculture Information Systems, CONAPESCA); annual values are approximate, but their average matches the 1,458 tonnes cited in the text. From 2010 to 2018 more than 90% of production was I. badionotus, with a low of 600 tonnes in 2015 and a high of 2,486 tonnes in 2013. Before this period, from 2001 to 2007, the catch was under 200 tonnes a year and came from several species (I. badionotus, H. floridana, H. mexicana and A. multifidus).",
          series: [{ estado: "Catch" }],
          referencias: [{ etiqueta: "Average catch" }],
        },
        {
          titulo: "Estimated biomass of three-rowed sea cucumber (I. badionotus) in the Yucatán Peninsula, 2010-2019",
          nota: "Series read from figure 1c of the National Fisheries Chart (fishery-independent IMIPAS surveys in the Yucatán Peninsula); annual values are approximate, except the three cited in the text: 11,058 tonnes in 2010, the highest biomass on record in 2013 (17,442 tonnes) and 4,306 tonnes in 2018. The three peaks (2010, 2013 and 2016) occurred in different fishing areas. Up to 2018 biomass always stayed above the Limit Reference Point, set in 2011 at 3,000 tonnes whole weight (1,875 tonnes gutted weight).",
          series: [{ estado: "Biomass" }],
          referencias: [{ etiqueta: "Average biomass" }, { etiqueta: "LRP (whole weight)" }],
        },
        {
          titulo: "Catch per unit effort of three-rowed sea cucumber (I. badionotus), 2010-2018",
          nota: "Series read from figure 1d of the National Fisheries Chart (fishery-dependent assessments); annual values are approximate, except the average of 400 kilograms in 2010 and 73 kilograms in 2018 cited in the text.",
          unidadIzquierda: "kg/boat/day",
          referencias: [{ etiqueta: "Average CPUE" }],
        },
        {
          titulo: "Total reported catch of Florida sea cucumber (H. floridana), 2010-2014",
          nota: "Series read from figure 2a of the National Fisheries Chart. All catch records of Florida sea cucumber come from development fishing permits in the Yucatán Peninsula: 211 tonnes in 2010, a high of 449 tonnes in 2011 and 271 tonnes in 2012, the last development fishing season. No quota was set in 2010; in 2011 and 2012 it was 300 and 270 tonnes, with an authorized effort of 60 small boats. Since 2013 there have been no commercial fishing permits for Florida sea cucumber or any species other than I. badionotus; only catches under one tonne were recorded in Tamaulipas in 2010 and 2014.",
          series: [{ estado: "Catch" }],
        },
        {
          titulo: "Estimated biomass of Florida sea cucumber (H. floridana) in the Yucatán Peninsula, 2010-2014",
          nota: "Series read from figure 2b of the National Fisheries Chart (total biomass estimated by IMIPAS in the Yucatán Peninsula); the values for 2010 (6,341 tonnes), 2011 (the highest, 7,233 tonnes) and 2012 (4,500 tonnes) are those cited in the text, and those for 2013 and 2014 are approximate. After 2012 the resource's density fell by 90% and biomass dropped below the 3,000-tonne LRP, which is why a permanent closure was set.",
          series: [{ estado: "Biomass" }],
          referencias: [{ etiqueta: "LRP" }],
        },
      ],
    },
    ambiente: [
      "The overall mean temperature ± SE in the range of the Florida sea cucumber (H. floridana), off the coast of Campeche, in 2010-2023 has been 29 ± 0.05 °C, with a minimum of 24-25 °C in 2013 and a maximum of 33 °C in 2016. No relationship was found between temperature and the density recorded each year, so annual temperature variation has not proved decisive for changes in the density of this resource.",
      "The overall mean temperature ± SE in the range of the three-rowed sea cucumber (I. badionotus) is 25 ± 0.04 °C. The highest in situ biomasses were recorded in 2010 and 2013; in 2013 the temperature was two degrees below average, which may be related to recruitment in the shallowest sites of zones I and II, where the largest patch along the Yucatán coast was found that year.",
    ],
    ambienteGraficas: [
      {
        titulo: "Mean temperature (± SE) in the range of the Florida sea cucumber (H. floridana), Campeche",
        nota: "Series read from figure 5a of the National Fisheries Chart: mean temperature per sampling year off the coast of Campeche, with the dotted line of the overall mean of 29 °C. Annual values are approximate and years without sampling have no point. The lowest annual mean is in 2013 and the highest in 2016. Annual temperature variation has not proved decisive for changes in the density of this resource.",
        unidadIzquierda: "°C",
        series: [{ estado: "Mean temperature" }],
        referencias: [{ etiqueta: "Overall mean" }],
      },
      {
        titulo: "Mean temperature (± SE) in the range of the three-rowed sea cucumber (I. badionotus), Yucatán",
        nota: "Series read from figure 5b of the National Fisheries Chart: mean temperature per sampling year off the coast of Yucatán, with the dotted line of the overall mean of 25 °C. Annual values are approximate and years without sampling have no point. In 2013, the year with the highest in situ biomass, the temperature was two degrees below average.",
        unidadIzquierda: "°C",
        series: [{ estado: "Mean temperature" }],
        referencias: [{ etiqueta: "Overall mean" }],
      },
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      {
        instrumento: "2. Fishery Management Plan",
        disposicion: "Agreement publishing the Fishery Management Plan for three-rowed sea cucumber (Isostichopus badionotus) and Florida sea cucumber (Holothuria floridana) in the Yucatán Peninsula.",
        sustento: "DOF: 12/05/2015",
      },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permit for three-rowed sea cucumber Isostichopus badionotus.",
        sustento: "Technical opinion of IMIPAS.",
      },
      {
        instrumento: "4. Minimum size",
        disposicion: "23 cm dorsal length for three-rowed sea cucumber (I. badionotus). 13 cm dorsal length for Florida sea cucumber (H. floridana).",
        sustento: "Fishery Management Plan (DOF: 12/05/2015).",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Surface-supplied diving with \"hookah\" equipment for catching I. badionotus.",
        sustento: "Fishery Management Plan (DOF: 12/05/2015).",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "NOM-009-PESC-1993. Permanent closure. Agreement amending the notice of closed seasons and areas (published 16/03/1994) to set the catch quota for three-rowed sea cucumber (Isostichopus badionotus) off the State of Yucatán in 2018.",
        sustento: "DOF: 25/04/2013. DOF: 06/04/2018.",
      },
      {
        instrumento: "7. Quota",
        disposicion: "Varies with the availability of the resource.",
        sustento: "Technical assessment of IMIPAS.",
      },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small fiberglass boats 20 to 22 feet long, with outboard engines of variable power (40 to 115 HP).",
        sustento: "Fishery Management Plan (DOF: 12/05/2015). Commercial fishing permits for sea cucumber.",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "There are no commercial fishing permits or concessions for H. floridana. For I. badionotus there are 189 commercial fishing permits covering 561 boats.",
        sustento: "DOF: 06/04/2018. CONAPESCA database.",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Permanent closure for all sea cucumber species since April 7, 2018 in marine waters under federal jurisdiction off the Yucatán Peninsula, from the Tabasco–Campeche border to the border with Belize. Agreement establishing a temporary partial fishery refuge zone off the Municipality of Celestún, Yucatán.",
        sustento: "DOF: 06/04/2018. DOF: 02/10/2019.",
      },
    ],
    status: {
      cards: [
        {
          especie: "Three-rowed sea cucumber (Isostichopus badionotus)",
          zona: "Gulf of Mexico and Caribbean Sea",
        },
        { especie: "Florida sea cucumber (Holothuria floridana)", zona: "Gulf of Mexico and Caribbean Sea" },
        {
          especie: "Three-rowed sea cucumber (Isostichopus badionotus)",
          zona: "Gulf of Mexico and Caribbean Sea",
        },
      ],
      estrategia: "Catch quota based on the abundance and biomass set out in a technical assessment issued by IMIPAS.",
      tacticas: [
        "Fishing effort control",
        "Regulation of fishing gear and methods",
        "Minimum catch size",
        "Seasonal and area closure",
        "Fishing area",
        "Fishery refuge zones",
        "Closure of areas with high recruitment or low densities",
        "Bed rotation",
      ],
      figuras: [
        {
          titulo: "Kobe plot — three-rowed sea cucumber (Isostichopus badionotus)",
          alt: "Kobe phase plot of the three-rowed sea cucumber on the Yucatán Peninsula: yearly trajectory from 2010 to 2019 by Bt/BMSY and Ft/FMSY, with the four status quadrants. The series runs through the green quadrant from 2010 to 2016, with biomass falling from 3.4 to 1.2 times the level at maximum sustainable yield and fishing mortality always below 0.5; from 2017 it moves into the left-hand yellow quadrant, with Bt/BMSY close to 0.5 and Ft/FMSY of 0.58 in 2017, 0.33 in 2018 and 0.13 in 2019.",
          nota: "Status trend of the three-rowed sea cucumber (Isostichopus badionotus) stock on the Yucatán Peninsula, based on fishery-dependent data (figure 6 of the National Fisheries Chart). Since 2017 biomass has been below the level that would produce maximum sustainable yield, although fishing mortality stays below the reference level.",
        },
      ],
    },
    recomendaciones: [
      { recomendacion: "Promote fisheries zoning and planning in the Yucatán Peninsula.", avance: "No information" },
      { recomendacion: "Update the Fishery Management Plan.", avance: "No information" },
      { recomendacion: "Prepare an Official Mexican Standard for the use of sea cucumber.", avance: "No information" },
      {
        recomendacion: "Promote ending the practice of hookah diving with compressors and hoses for catching Florida sea cucumber (H. floridana).",
        avance: "No information",
      },
      {
        recomendacion: "Set up translocation sites and fishery refuge zones to help sea cucumber populations recover.",
        avance: "No information",
      },
      {
        recomendacion: "Promote co-management through the Fishery Management Advisory Committee for sea cucumber.",
        avance: "No information",
      },
      {
        recomendacion: "Do not allow the catch of sea cucumber species other than I. badionotus anywhere in the Gulf of Mexico and Caribbean Sea.",
        avance: "No information",
      },
      { recomendacion: "Strengthen inspection and enforcement to stamp out illegal fishing.", avance: "No information" },
    ],
  },
}

export default ficha
