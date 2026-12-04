import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Sea catfishes",
  zona: "Gulf of Mexico and Caribbean",
  captura: "4,921 tonnes",
  descripcion: "Sea catfish species of high commercial value in the Gulf of Mexico",
  ficha: {
    generalidades: {
      descripcion: [
        "The small-scale fishery for gafftopsail catfish is very important, mainly off Campeche and Tabasco, as is the fishery for hardhead catfish (curuco) in Veracruz. This importance comes from the abundance and commercial value of both species.",
        "The gafftopsail catfish stands out for the large volumes caught in the Gulf of Mexico. It supports a small-scale fishery that is a valuable source of jobs for coastal communities. The coastal fleet operates according to seasonal abundance; the catch is steady throughout the year, with peak production from May to September.",
      ],
      embarcaciones:
        "The sea catfish fishery uses boats 7.0 to 8.8 meters long, with two- and four-stroke outboard engines of 48 to 115 horsepower (HP), and two to five fishers.",
      artesPesca:
        "The main gear is the bottom longline with 300 to 3,000 hooks, Norwegian type sizes 5 and 6 and eagle claw or Japanese type sizes 10 to 12; handlines with circle hooks sizes 6 to 9 are also used. Small fish (white mullet, cojinuda, topota, chivito, sardine, bonito and cutlassfish) and squid are used as bait. Gillnets with an 11.4-centimeter mesh are also used.",
      especiesObjetivo: [{ nombre: "Gafftopsail catfish" }, { nombre: "Hardhead catfish (curuco)" }],
      especiesAsociadas: [
        { nombre: "Sand seatrout" },
        { nombre: "Atlantic goliath grouper" },
        { nombre: "Northern red snapper" },
        { nombre: "Southern stingray" },
        { nombre: "Scalloped hammerhead" },
        { nombre: "Spotted eagle ray" },
        { nombre: "Sand perch" },
        { nombre: "Dwarf sand perch" },
        { nombre: "Bigmouth sleeper" },
        { nombre: "Lane snapper" },
        { nombre: "Roundel skate" },
        { nombre: "Atlantic guitarfish" },
        { nombre: "Shoal flounder" },
        { nombre: "Inshore lizardfish" },
        { nombre: "Cobia" },
        { nombre: "Flounders (Bothus)" },
      ],
    },
    indicadores: {
      indicadoresClave: [
        { etiqueta: "Average size in Tabasco", unidad: "cm fork length (18 to 68)" },
        { etiqueta: "Average size in Campeche", unidad: "cm fork length, 2003-2018 (17 to 64)" },
        { etiqueta: "Catch rate in Tabasco (2017)", unidad: "kg/day on average" },
        { etiqueta: "Catch rate in southern Campeche (2017)", unidad: "kg/trip/day on average" },
        { etiqueta: "Fishing mortality (F)", unidad: "estimated range" },
        { etiqueta: "Exploitation rate (E)", unidad: "estimated range" },
      ],
      capturaPorEstado: [
        {
          titulo: "Gafftopsail catfish (Bagre marinus) — annual catch in the Gulf of Mexico and Caribbean Sea",
          nota: "Annual series read from figure 2 of the National Fisheries Chart (CNP 2025); values are approximate. The horizontal lines mark the estimated maximum sustainable yield and its confidence limits.",
          referencias: [{ etiqueta: "Upper limit" }, { etiqueta: "Estimated MSY" }, { etiqueta: "Lower limit" }],
          series: [{ estado: "Gulf of Mexico and Caribbean Sea" }],
        },
        {
          titulo: "Hardhead catfish (Ariopsis felis) — annual catch in the Gulf of Mexico and Caribbean Sea",
          nota: "Annual series read from figure 2 of the National Fisheries Chart (CNP 2025); values are approximate. The horizontal lines mark the estimated maximum sustainable yield and its confidence limits.",
          referencias: [{ etiqueta: "Upper limit" }, { etiqueta: "Estimated MSY" }, { etiqueta: "Lower limit" }],
          series: [{ estado: "Gulf of Mexico and Caribbean Sea" }],
        },
      ],
      participacionPorEspecie: [
        {
          titulo: "Gafftopsail catfish (Bagre marinus) — state shares 2016-2020",
          nota: "Percentages read from figure 1 of the National Fisheries Chart.",
        },
        {
          titulo: "Hardhead catfish (Ariopsis felis) — state shares 2016-2020",
          nota: "Percentages as they appear in panel d) of figure 1 of the CNP 2025, where they add up to 117.5% rather than 100%.",
        },
      ],
    },
    ambiente: [
      "Climate change has affected fishery resources: global warming has disrupted the timing of some biological processes, such as in marine and freshwater food webs. It has also brought extreme events —floods, droughts and storms— that alter the seasonality of resources, with unpredictable consequences for fisheries production. Temperate-water species have been shifting poleward, with changes in the size and productivity of their habitats and both positive and negative effects depending on region and latitude.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      { instrumento: "2. Fishery Management Plan" },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permits for small boats in the marine finfish fishery.",
        sustento: "Technical assessment of IMIPAS. Article 36, Section III of the LGPAS (DOF, 04/12/2023).",
      },
      { instrumento: "4. Minimum size", disposicion: "In progress." },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Bottom longline, baited handline and gillnets with an 11.4-centimeter mesh.",
        sustento: "Commercial fishing permits for small boats in the marine finfish fishery.",
      },
      { instrumento: "6. Closed season" },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boats.",
        sustento: "Commercial fishing permits for small boats in the marine finfish fishery.",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "There are no commercial fishing permits or concessions specific to sea catfishes (they are covered by the region's commercial marine finfish permit).",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction and lagoon systems of the Gulf of Mexico and Caribbean Sea.",
        sustento: "Commercial fishing permits for small boats in the marine finfish fishery.",
      },
    ],
    status: {
      cards: [
        { especie: "Gafftopsail catfish (Bagre marinus)", zona: "Gulf of Mexico and Caribbean Sea" },
        { especie: "Hardhead catfish (Ariopsis felis)", zona: "Gulf of Mexico and Caribbean Sea" },
      ],
      estrategia: "Variable harvest rate.",
      tacticas: [
        "Fishing effort control",
        "Regulation of fishing gear and methods",
        "Fishing area",
        "Fishery refuge zones",
      ],
      rmsNota: "Maximum sustainable yield (MSY) of gafftopsail catfish (Bagre marinus) estimated for each Gulf of Mexico and Caribbean Sea state, with its confidence intervals (table I, National Fisheries Chart 2025).",
    },
    recomendaciones: [
      {
        recomendacion: "Draw up a Fishery Management Plan for the resource and the group of species associated with the fishery.",
        avance: "No information",
      },
      {
        recomendacion: "Implement regulatory measures to protect the spawning period (June to August every year) and parental care.",
        avance: "No information",
      },
      { recomendacion: "Ban the use of gillnets in spawning seasons and areas.", avance: "No information" },
      { recomendacion: "Do not increase fishing effort.", avance: "No information" },
    ],
  },
}

export default ficha
