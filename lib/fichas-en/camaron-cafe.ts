import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Brown shrimp",
  zona: "Gulf of Mexico and Caribbean Sea",
  captura: "11,071 tonnes",
  descripcion: "One of the most commercially important shrimp species",
  ficha: {
    generalidades: {
      descripcion: [
        "The shrimp fishery in northeastern Mexico is the most important in social and economic terms. It is a sequential fishery: this shrimp species is caught both in coastal lagoons and at sea (offshore). The dominant species in the catch is the brown shrimp, Penaeus aztecus. It supports the fishery in the northwestern Gulf of Mexico, mainly in the states of Tamaulipas and Veracruz. Together they account for 83% of total Gulf of Mexico production: Tamaulipas 71% and Veracruz 12%.",
      ],
      embarcaciones:
        "Florida-type vessels of more than 10 tonnes net tonnage are used, rigged with four trawl nets (two per side) fitted with turtle excluder devices. Vessels are 19 to 26 meters long, with engines of 272 to 1,150 horsepower (HP). The crew can be up to six fishers: captain, engineer, winch operator, cook, deckhand (pacotillero) and sailor. All vessels have electronic navigation and bottom echo-sounding equipment, SSB radios, high-frequency or VHF radios, a magnetic compass and a Satellite Tracking System, the latter mandatory for all large vessels under NOM-062-SAG/PESC-2014.",
      artesPesca:
        "The catch system uses twin nets of one of the following designs: flat, Portuguese, Hawaiian and semi-balloon. Net size depends on the vessel's power, usually between 45 and 70 feet of headrope. Trawl doors range from 6' x 32\" to 8' x 42\". Vessels must carry the rigid turtle excluder device set in NOM-002-SAG/PESC-2016 and its amendments, and in NOM-061-SAG-PESC/SEMARNAT-2016. In lagoon and estuarine systems the \"charanga\" is used: a trap-type fishing system installed in shallow areas of coastal lagoons or estuary channels where tidal currents flow.",
      especiesObjetivo: [{ nombre: "Brown shrimp" }],
      especiesAsociadas: [
        { nombre: "White shrimp" },
        { nombre: "Pink shrimp" },
        { nombre: "Rock shrimp" },
        { nombre: "Atlantic seabob" },
        { nombre: "Chile (lizardfish)" },
        { nombre: "Chile (lizardfish)" },
        { nombre: "Red snapper" },
        { nombre: "Flounder" },
        { nombre: "Paloma (moonfish)" },
        { nombre: "Squid" },
        { nombre: "Brown swimming crab" },
        { nombre: "Crab" },
        { nombre: "Angel shark" },
        { nombre: "Gurrubata (croaker)" },
      ],
    },
    indicadores: {
      capturaPorEstado: [
        {
          titulo: "Brown shrimp catch in Tamaulipas and Veracruz, 1995-2021",
          nota: "Series read from figure 1 of the CNP (Tamaulipas and Veracruz catch, 1995-2021); values are approximate. The 2010 maximum (14,595 t) and the 2013 minimum (7,561 t) are the ones cited in the profile text.",
          series: [{ estado: "Total" }, { estado: "Offshore" }, { estado: "Lagoon" }],
        },
        {
          titulo: "Tamaulipas: catch rate and fishing effort, 1995-2021",
          nota: "Series read from figure 2 of the CNP (1995-2021); values are approximate. Catch rate is on the left axis and fishing effort on the right.",
          unidadIzquierda: "kg/day",
          unidadDerecha: "Fishing days",
          series: [{ estado: "Catch rate" }, { estado: "Effort" }],
        },
        {
          titulo: "Veracruz: catch rate and fishing effort, 1995-2021",
          nota: "Series read from figure 2 of the CNP (1995-2021); values are approximate. Catch rate is on the left axis and fishing effort on the right.",
          unidadIzquierda: "kg/day",
          unidadDerecha: "Fishing days",
          series: [{ estado: "Catch rate" }, { estado: "Effort" }],
        },
      ],
      participacionPorEspecie: [
        {
          titulo: "State shares of Gulf of Mexico production",
          nota: "Percentages of total Gulf of Mexico shrimp production: the two states together account for 83%.",
        },
      ],
    },
    ambiente: [
      "The monthly scenarios provided by SEMARNAT's National Institute of Ecology and Climate Change (INECC) for two periods —near future (2015-2039) and far future (2075-2099)— indicate that in Tamaulipas rainfall will drop by 70 to 90 millimeters a year in the near future and by 100 to 170 millimeters a year in the far future; currently 711 mm of rain fall each year. The northern parts of the state, with the lowest annual rainfall (400-600 millimeters), will be severely affected, with maximum decreases of 15% and 28% respectively in each scenario. This could reduce the survival and growth of shrimp populations, resulting in lower catches.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "NOM-002-SAG/PESC-2013, to manage the use of shrimp species in waters under federal jurisdiction. NOM-062-SAG/PESC-2014, for the use of the Satellite Location and Monitoring System for Fishing Vessels. NOM-061-SAG-PESC/SEMARNAT-2016, technical specifications of the turtle excluder devices used by the shrimp trawl fleet.",
        sustento: "DOF: 11/07/2013 · DOF: 03/07/2015 · DOF: 13/12/2016",
      },
      {
        instrumento: "2. Fishery Management Plan",
        disposicion: "Agreement publishing the Fishery Management Plan for Brown Shrimp (Farfantepenaeus aztecus) and White Shrimp (Litopenaeus setiferus) off the coasts of Tamaulipas and Veracruz.",
        sustento: "DOF: 12/03/2014",
      },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial permit or fishing concession for shrimp.",
        sustento: "Technical assessment of IMIPAS. Article 36, Section III of the LGPAS (DOF, 24/04/2018).",
      },
      { instrumento: "4. Minimum size" },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Offshore, a large vessel of more than 10 tonnes net tonnage with four trawl nets fitted with turtle excluder devices; up to six fishers. In the Gulf of Mexico and Caribbean Sea, the mesh in the wings, top panel, body and intermediate section may not be smaller than 44.45 mm (1 ¾\") and in the codend 38.1 mm (1 ½\"). In lagoons, a charanga operated by one fisher, authorized for the estuarine lagoon systems of Tamaulipas and northern Veracruz.",
        sustento: "Sections 4.3.1., 4.3.2.2. and 4.3.2.3 of NOM-002-SAG/PESC-2013. NOM-061-SAG-PESC/SEMARNAT-2016. DOF: 21/11/1997.",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "Variable seasonal closure issued every year or season to protect the main biological events (spawning and recruitment).",
        sustento: "NOM-009-SAG/PESC-2015. Section 4.4, NOM-002-SAG/PESC-2013. Technical assessment of IMIPAS.",
      },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Large vessel: a vessel of more than 10 tonnes net tonnage with four trawl nets fitted with turtle excluder devices. Satellite tracking and monitoring system for fishing vessels. Tamaulipas and northern Veracruz: manual harvest using charangas.",
        sustento: "Sections 4.2.1., 4.3.1., 4.3.2.2. and 4.3.2.3. NOM-002-SAG/PESC-2013. National Fisheries Chart (DOF, 25/08/2006). NOM-062-SAG/PESC-2014. DOF: 21/11/1997.",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "There are no commercial fishing permits or concessions specific to brown shrimp.",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Trawling is banned, whatever the species, within the marine strip between 0 and 9.14 meters deep (0 and 5 fathoms).",
        sustento: "DOF: 11/07/2013",
      },
    ],
    status: {
      cards: [
        { especie: "Brown shrimp", zona: "Gulf of Mexico and Caribbean Sea" },
      ],
      estrategia: "Variable harvest rate that does not exceed maximum sustainable yield.",
      tacticas: [
        "Fishing effort control",
        "Variable area and seasonal closure",
        "Regulation of fishing gear and methods",
      ],
      figuras: [
        {
          titulo: "Kobe plot",
          alt: "Kobe phase plot of brown shrimp in the Gulf of Mexico: yearly trajectory from 1956 to 2021 by B/BMSY and F/FMSY, with the four status quadrants, the confidence intervals and the probability of each quadrant.",
          nota: "Historical status of brown shrimp (Penaeus aztecus) in the Gulf of Mexico, shown in a Kobe phase plot (figure 3 of the National Fisheries Chart).",
        },
      ],
    },
    recomendaciones: [
      { recomendacion: "Do not increase fishing effort.", avance: "No information" },
      { recomendacion: "Strengthen enforcement to effectively control the use of unauthorized fishing gear.", avance: "No information" },
      { recomendacion: "Follow the management guidelines set in this resource's Fishery Management Plan.", avance: "No information" },
    ],
  },
}

export default ficha
