import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Red grouper and black grouper",
  zona: "Gulf of Mexico and Caribbean Sea",
  captura: "3,700 tonnes",
  descripcion: "Slow-growing grouper species of high commercial value",
  ficha: {
    generalidades: {
      descripcion: [
        "The grouper fishery on the Yucatán Peninsula Shelf, or Campeche Bank, has been of great social, economic and cultural importance for the coastal communities of Yucatán. In the 1970s and 1980s it drove coastal development with port infrastructure, the growth of the artisanal and medium-range fleets, and the first processing plants in Progreso-Yucalpetén, starting exports mainly to the United States and supporting 12 thousand fishers and their families. For many years it was based mainly on red grouper, Epinephelus morio, whose production peaked in the early 1970s (19,000 t/year) and fell in the 1980s to 12,000 ± 1,300 t a year. The Campeche Bank red grouper stock is now classified as overfished and listed as vulnerable on the IUCN Red List.",
      ],
      embarcaciones:
        "Two Mexican commercial fleets take part in the Campeche Bank grouper fishery: small-scale (artisanal) and large (medium-range), with different fishing power, operating sequentially on different components of the population. The artisanal fleet uses small boats 6.5 to 7.5 m long, with an outboard engine of no more than 63.4 kW (85 HP) or an inboard engine of no more than 22.4 kW (30 HP), with or without dinghies; it has little range and makes same-day trips with two to three fishers. The medium-range fleet uses vessels with or without dinghies, 10 to 23 m long (82% between 13 and 19 m), with 150 to 250 HP engines in 77% of cases.",
      artesPesca:
        "For the artisanal fleet, the gear allowed under NOM-065-SAG/PESC-2014 is a longline with a main line of no more than 750 meters and 250 curved snapper-type hooks, sizes 10/0 to 12/0, or one handline per fisher with hooks of the same type. For the medium-range fleet: no more than four longlines with at most 500 hooks each, or one longline with at most 2,000 circle hooks (eagle claw) of size 14/0 or 15/0 or larger.",
      especiesObjetivo: [{ nombre: "Red grouper" }, { nombre: "Black grouper" }],
      especiesAsociadas: [
        { nombre: "Gag" },
        { nombre: "Scamp" },
        { nombre: "Yellowmouth grouper" },
        { nombre: "Yellowfin grouper" },
        { nombre: "Rock hind" },
        { nombre: "Red hind" },
        { nombre: "Speckled hind" },
        { nombre: "Yellowedge grouper" },
        { nombre: "Snowy grouper" },
        { nombre: "Atlantic goliath grouper" },
        { nombre: "Northern red snapper" },
        { nombre: "Blackfin snapper" },
        { nombre: "Silk snapper" },
        { nombre: "Queen snapper" },
        { nombre: "Vermilion snapper" },
        { nombre: "Mutton snapper" },
        { nombre: "Gray snapper" },
        { nombre: "Dog snapper" },
        { nombre: "Lane snapper" },
        { nombre: "Yellowtail snapper" },
        { nombre: "Tilefish" },
        { nombre: "Banded rudderfish" },
        { nombre: "Porgies" },
        { nombre: "Cobia" },
        { nombre: "Greater amberjack" },
        { nombre: "Almaco jack" },
        { nombre: "Great barracuda" },
        { nombre: "White grunt" },
        { nombre: "Hogfish" },
      ],
    },
    indicadores: {
      indicadoresClave: [
        { etiqueta: "Red grouper catch (2021-2023)", unidad: "tonnes a year on average (± 500)" },
        { etiqueta: "Black grouper catch (2019-2022)", unidad: "tonnes a year on average (± 180)" },
      ],
      capturaPorEstado: [
        {
          titulo: "Total red grouper (Epinephelus morio) catch on the Campeche Bank, 1970-2023",
          nota: "Series read from figure 1b of the National Fisheries Chart (Fisheries and Aquaculture Information System, Statistical Yearbooks of Aquaculture and Fisheries, CONAPESCA); annual values are approximate. The CNP distinguishes three periods: I, the growth of the fishery to maturity (1970-1975), with an average catch of 17,800 ± 1,175 tonnes and the record in 1972; II, the start of the decline (1976-1995), averaging 12,400 ± 1,400 tonnes with a low of 9,900 tonnes in 1983, linked to fishing of juveniles and the failure of the 1981 year class after the oil spill in the Campeche Sound; and III (1996-2023), which starts with a drop to 7,580 tonnes —57% below peak production— and continues declining to an average of 4,950 ± 500 tonnes over the last three years (2021-2023).",
          series: [{ estado: "Total catch" }],
          referencias: [{ etiqueta: "Average catch" }],
        },
        {
          titulo: "Red grouper catch by fleet on the Campeche Bank, 1970-2023",
          nota: "Series read from figure 1c of the National Fisheries Chart; annual values are approximate and the three fleets add up to the total catch in the previous chart. The period averages do match the figures cited in the text: from 1970 to 1975 the large fleet landed 8,800 ± 1,360 tonnes (50%), the Cuban fleet 6,200 ± 1,990 (35%) and the small-scale fleet 2,700 ± 870 (15%); from 1987 to 1995 the Mexican fleets averaged 11,150 ± 920 tonnes, with 7,335 ± 670 from the large fleet (65%) and 3,910 ± 845 from the small-scale fleet (35%), after mother ships with dinghies and hand longlines were replaced by long longlines of up to 2,000 hooks and Cuban activity declined; and from 2021 to 2023 the ratio reversed: 3,235 ± 538 tonnes from the small-scale fleet (65%) and 1,710 ± 105 from the large fleet (35%).",
          series: [{ estado: "Large fleet" }, { estado: "Small-scale fleet" }, { estado: "Cuban fleet" }],
        },
        {
          titulo: "Total and by-fleet catch of black grouper (Mycteroperca bonaci) on the Campeche Bank, 2000-2022",
          nota: "Series read from figure 2 of the National Fisheries Chart (Fisheries and Aquaculture Information System, CONAPESCA); annual values are approximate and the two fleets add up to the total catch. The period averages do match the figures cited in the text: I (2000-2011), 572 ± 197 tonnes a year, 90% from the medium-range fleet; II (2012-2018), 1,312 ± 175 tonnes, 59% from the medium-range fleet and 41% from the artisanal fleet; and III (2019-2022), 2,390 ± 180 tonnes, when the artisanal fleet already lands 56% of the total. Unlike red grouper, the black grouper catch has grown steadily: it almost doubled between the second and third periods.",
          series: [{ estado: "Both fleets" }, { estado: "Large fleet" }, { estado: "Small-scale fleet" }],
          referencias: [{ etiqueta: "Average catch" }],
        },
      ],
      participacionPorEspecie: [
        {
          titulo: "Share of grouper production by state in the Gulf of Mexico and Caribbean Sea (2018-2022 average)",
          nota: "Percentages from figure 1a of the National Fisheries Chart. Yucatán has lost weight in the regional catch: from 2013 to 2017 it landed 79.0% of the grouper recorded in the Gulf of Mexico and Caribbean Sea, and from 2018 to 2022 only 68.7%.",
        },
      ],
    },
    ambiente: [
      "Overfishing, the main threat to red grouper, is intertwined with environmental phenomena that affect its life cycle and populations. Rising temperatures, attributed to climate change, are altering the relatively stable thermal environment of this tropical species; high temperatures have been reported to inhibit reproductive maturity. Thermal anomalies such as sea surface temperature (SST), the Caribbean index (CAR) and the Atlantic Multidecadal Oscillation (AMO) have affected recruitment success on the Campeche Bank. Hurricanes alter the seabed and coral reefs, essential for feeding and spawning, and red tides, increasingly frequent and severe, can cause mass fish kills.",
      "Climate change also affects habitat engineering in the coastal zone, with sea-level rise outpacing the biogenic species that provide critical habitat for key species such as E. morio and E. itajara. Although some species may keep pace in migrating to their feeding and spawning areas (mangroves, salt flats and reefs), this will depend on sea-level rise being slow enough; many of these habitats have already suffered significant losses from industry or urban-coastal development.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "NOM-065-SAG/PESC-2014, to regulate the use of grouper and associated species in waters under federal jurisdiction along the coast of the Gulf of Mexico and Caribbean Sea.",
        sustento: "DOF: 03/07/2015",
      },
      {
        instrumento: "2. Fishery Management Plan",
        disposicion: "Agreement publishing the Fishery Management Plan for Red Grouper (Epinephelus morio) and associated species in the Yucatán Peninsula.",
        sustento: "DOF: 25/11/2014",
      },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permit for marine finfish.",
        sustento: "Technical opinion of IMIPAS. Article 36, Section III of the LGPAS (DOF, 24/04/2018).",
      },
      {
        instrumento: "4. Minimum size",
        disposicion: "The minimum catch size for red grouper (Epinephelus morio) is 36.3 cm total length.",
        sustento: "Section 4.8 of NOM-065-SAG/PESC-2014 (DOF: 03/07/2015).",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Large vessels: no more than four longlines with at most 500 hooks each, or one longline with at most 2,000 curved snapper-type hooks (eagle claw) of size 14/0 or 15/0 or larger. Small boats: one longline with a main line of no more than 750 meters and 250 hooks of size 10/0 to 12/0, and one handline per fisher.",
        sustento: "Sections 4.3, 4.3.1, 4.3.2, 4.3.3 and 4.3.4 of NOM-065-SAG/PESC-2014 (DOF: 03/07/2015).",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "Seasonal closure for all grouper species in waters under federal jurisdiction of the Gulf of Mexico off Tabasco, Campeche, Yucatán and Quintana Roo, from February 1 to March 31.",
        sustento: "DOF: 03/03/2017",
      },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Large vessels with or without dinghies and small boats with an outboard engine (rated power no more than 63.43 kW / 85 HP) or inboard engine (no more than 22.38 kW / 30 HP).",
        sustento: "Section 4.2 of NOM-065-SAG/PESC-2014 (DOF: 03/07/2015).",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "There are no commercial fishing permits or concessions specific to red or black grouper (they are covered by the region's commercial marine finfish permit).",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Waters under federal jurisdiction along the coast of the Gulf of Mexico and Caribbean Sea. Network of fishery refuge zones in Sian Ka'an (Espíritu Santo Bay), Akumal, Ascensión Bay, Banco Chinchorro and off the Municipality of Celestún, Yucatán.",
        sustento: "NOM-065-SAG/PESC-2014 (DOF: 03/07/2015). DOF: 30/11/2012, 13/04/2015, 23/09/2016, 31/05/2019, 02/10/2019.",
      },
    ],
    status: {
      cards: [
        { especie: "Red grouper (Epinephelus morio)", zona: "Campeche Bank" },
        { especie: "Black grouper (Mycteroperca bonaci)", zona: "Campeche Bank" },
      ],
      estrategia: "Variable harvest rate.",
      tacticas: [
        "Fishing effort control",
        "Regulation of fishing gear and methods",
        "Minimum catch size",
        "Seasonal and area closure",
        "Fishing area",
        "Fishery refuge zones",
      ],
      figuras: [
        {
          titulo: "Kobe plot — red grouper (Epinephelus morio)",
          alt: "Kobe phase plot of red grouper on the Campeche Bank: yearly trajectory from 1986 to 2020 by Bt/BMSY and F/FMSY, with the four status quadrants. The series starts in 1986 in the green quadrant (Bt/BMSY of 2.0 and F/FMSY of 0.6), crosses into the orange quadrant in 1988, enters the red one around 1992 and has stayed there since, with peak fishing mortality in 2012 (F/FMSY of 2.0) and 2020 at 1.1.",
          nota: "Status of the red grouper (Epinephelus morio) stock on the Yucatán Peninsula Shelf or Campeche Bank (panel a of figure 3 of the National Fisheries Chart). Since the early 1990s the fishery has stayed in the red quadrant: biomass below the level that would produce maximum sustainable yield and fishing mortality above the reference level.",
        },
        {
          titulo: "Kobe plot — black grouper (Mycteroperca bonaci)",
          alt: "Kobe phase plot of black grouper on the Campeche Bank: yearly trajectory from 2000 to 2021 by Bt/BMSY and F/FMSY, with the four status quadrants and the 50%, 80% and 95% confidence intervals around the last year. The series stays in the green quadrant from 2000 to 2012 with F/FMSY below 1; from 2013 fishing mortality soars, placing 2021 at a Bt/BMSY of 0.9 and an F/FMSY of 2.0, with a 60.9% probability of being in the red quadrant and 39.1% in the orange one.",
          nota: "Status of the black grouper (Mycteroperca bonaci) stock on the Yucatán Peninsula Shelf or Campeche Bank (panel b of figure 3 of the National Fisheries Chart). Unlike red grouper, black grouper stayed in the green quadrant until 2012 and its decline is recent: in 2021 the probability of being in the red quadrant (overfishing and biomass below MSY) is 60.9%, and 39.1% in the orange one; there is no probability of being in the green or yellow quadrants.",
        },
      ],
    },
    recomendaciones: [
      { recomendacion: "Promote fisheries zoning and planning in the State of Yucatán.", avance: "No information" },
      { recomendacion: "Promote the update of NOM-065-SAG/PESC-2014.", avance: "No information" },
      { recomendacion: "Do not increase fishing effort.", avance: "No information" },
      {
        recomendacion: "Assess whether to change the minimum catch size of red grouper (from 36.3 to 40.0 cm total length).",
        avance: "No information",
      },
      {
        recomendacion: "Promote a precautionary minimum catch size for black grouper (Mycteroperca bonaci) of 58.0 cm fork length.",
        avance: "No information",
      },
      {
        recomendacion: "Promote the implementation and strengthening of fishery refuge zones aimed at protecting juvenile red and black grouper.",
        avance: "No information",
      },
      { recomendacion: "Encourage the large fleet not to use dinghies for finfish fishing.", avance: "No information" },
      { recomendacion: "Design and promote programs to prevent the fishing, purchase and sale of illegal products.", avance: "No information" },
    ],
  },
}

export default ficha
