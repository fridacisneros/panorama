import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Snook and fat snook",
  zona: "Gulf of Mexico and Caribbean Sea",
  captura: "7,956 tonnes",
  descripcion: "Euryhaline fish of commercial and sport importance",
  ficha: {
    generalidades: {
      descripcion: [
        "Small-scale snook fishing is done mainly with gillnets and is one of the most traditional and important fisheries in the Gulf of Mexico, as snook is a good-quality food of high commercial value. Centropomus undecimalis supports a fishery worked by a fleet that follows seasonal changes in abundance linked to spawning and feeding; it is easily accessible to coastal communities, fetches a high price on the national market and is a valuable source of jobs. Production of the other species varies by locality according to their geographic range; in order of abundance they are the fat snook and the largescale fat snook.",
      ],
      embarcaciones:
        "Small boats 7.0 to 8.2 meters long are used, with two- and four-stroke outboard engines of 48 to 115 horsepower (HP); each boat carries two to four fishers.",
      artesPesca:
        "In Campeche, Tabasco, Veracruz and Tamaulipas snook is caught with gillnets, and fat snook with gillnets and cast nets. Gillnets can have a mesh of 2.5 to 7.0 inches and 10 to 25 panels depending on the permit holder. There are several fishing methods: bottom, midwater, encircling, corralling, buoyed or drift-set.",
      especiesObjetivo: [{ nombre: "Common snook" }, { nombre: "Largescale fat snook" }, { nombre: "Fat snook" }],
      especiesAsociadas: [
        { nombre: "Tarpon snook" },
        { nombre: "Atlantic Spanish mackerel" },
        { nombre: "Gafftopsail catfish" },
        { nombre: "Spotted seatrout" },
        { nombre: "Sand seatrout" },
        { nombre: "Silver seatrout" },
        { nombre: "Atlantic sharpnose shark" },
        { nombre: "Sharks" },
        { nombre: "Atlantic tripletail" },
        { nombre: "Gray snapper" },
        { nombre: "King mackerel" },
        { nombre: "Florida pompano" },
        { nombre: "Almaco jack" },
        { nombre: "Greater amberjack" },
        { nombre: "Cobia" },
        { nombre: "Permit" },
        { nombre: "Striped mullet" },
        { nombre: "White mullet" },
        { nombre: "Crevalle jack" },
        { nombre: "Atlantic croaker" },
        { nombre: "Southern kingfish" },
        { nombre: "Southern stingray" },
        { nombre: "Aquavina (sand perch)" },
        { nombre: "Sheepshead" },
        { nombre: "Blue catfish" },
        { nombre: "Flathead catfish" },
        { nombre: "Atlantic tarpon" },
        { nombre: "Common carp" },
        { nombre: "Grass carp" },
        { nombre: "Silver carp" },
      ],
    },
    indicadores: {
      indicadoresClave: [
        { etiqueta: "Size of common snook (C. undecimalis)", unidad: "cm total length" },
        { etiqueta: "Size of largescale fat snook (C. poeyi)", unidad: "cm total length" },
        { etiqueta: "Size of fat snook (C. parallelus)", unidad: "cm total length" },
        { etiqueta: "Catch rate in Campeche", unidad: "kg/trip/day" },
        { etiqueta: "Catch rate in Tabasco", unidad: "kg/trip/day" },
      ],
      capturaPorEstado: [
        {
          titulo: "Snook and fat snook catch in Veracruz, Campeche and Tabasco, 1978–2020 (CONAPESCA)",
          nota: "Figure 1a of the CNP. Series rebuilt from the figure; values are approximate.",
        },
        {
          titulo: "Snook and fat snook catch in Tamaulipas, Yucatán and Quintana Roo, 1978–2020 (CONAPESCA)",
          nota: "Figure 1b of the CNP. Series rebuilt from the figure; values are approximate.",
        },
      ],
      participacionPorEspecie: [
        {
          titulo: "State shares of snook and fat snook catches, 2016–2020",
          nota: "Figure 1c of the CNP. Source: Statistical Yearbooks and databases of Aquaculture and Fisheries, CONAPESCA.",
        },
      ],
    },
    ambiente: [
      "Climate change has affected fishery resources: global warming has disrupted the timing of some biological processes, such as in marine and freshwater food webs. It also brings extreme events —floods, droughts and storms— with unpredictable consequences for fisheries production. Temperate-water species have been shifting poleward, with changes in the size and productivity of their habitats and both positive and negative effects depending on region and latitude.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "NOM-033-SAG/PESC-2014, responsible fishing in the Champayán Lagoon System and Tamesí River (Tamaulipas). NOM-037-PESC-2004, responsible fishing in the Usumacinta wetlands lagoon system (Chiapas, Tabasco and Campeche). Specifications for the use of fishery resources.",
        sustento: "DOF: 23/12/14 · DOF: 29/05/07",
      },
      {
        instrumento: "2. Fishery Management Plan",
        disposicion: "Agreement publishing the Fishery Management Plan for snook (Centropomus undecimalis) of the Gulf of Mexico and Caribbean Sea.",
        sustento: "DOF 25/03/2014",
      },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permits/concessions for marine finfish.",
        sustento: "Technical assessment of IMIPAS.",
      },
      { instrumento: "4. Minimum size" },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Snook is caught with gillnets, and fat snook mainly with gillnets and cast nets.",
        sustento: "Commercial fishing permits for small boats in the marine finfish fishery.",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "Closure agreement for largescale fat snook and common snook in the Gulf of Mexico from May 15 to June 30 from the Soto la Marina inlet, Tamaulipas, to the Chachalacas inlet, Veracruz; and from July 1 to August 15 from the Chachalacas inlet to the Tonalá inlet, on the Veracruz–Tabasco border.",
        sustento: "DOF: 16/03/1994",
      },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boats.",
        sustento: "Commercial fishing permits for small boats in the marine finfish fishery.",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "There are no commercial fishing permits or concessions specific to snook (it is covered by the region's commercial marine finfish permit).",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction, rivers and lagoon systems of the Gulf of Mexico and Caribbean Sea, observing the guidelines of the Akumal temporary partial fishery refuge zone in Quintana Roo.",
        sustento: "Commercial fishing permits for small boats in the marine finfish fishery. DOF: 13/04/2015.",
      },
    ],
    status: {
      cards: [
        { especie: "Snook", zona: "Veracruz, Tabasco and Quintana Roo" },
        { especie: "Snook", zona: "Tamaulipas, Campeche and Yucatán" },
      ],
      estrategia: "Variable harvest rate.",
      tacticas: [
        "Fishing effort control",
        "Regulation of fishing gear and methods",
        "Fishing area",
        "Variable area and seasonal closure",
      ],
      rmsNota: "Table I of the National Fisheries Chart. Maximum sustainable yield (MSY) of snook estimated for each Gulf of Mexico and Caribbean Sea state, with its lower (CI -) and upper (CI +) confidence intervals.",
    },
    recomendaciones: [
      {
        recomendacion: "Prepare and publish a specific Official Mexican Standard to regulate the use of snook in coastal and marine areas.",
        avance: "No information",
      },
      { recomendacion: "Update NOM-060-SAG/PESC-2016 for inland water bodies.", avance: "No information" },
      {
        recomendacion: "Implement the management guidelines, strategies and actions set out in the snook Fishery Management Plan.",
        avance: "No information",
      },
      { recomendacion: "Do not increase fishing effort.", avance: "No information" },
      {
        recomendacion: "For common snook (C. undecimalis), catch should be made with gillnets of 6.0-inch mesh.",
        avance: "No information",
      },
      {
        recomendacion: "Set a spawning closure from July to August every year across the Gulf of Mexico and Caribbean Sea.",
        avance: "No information",
      },
    ],
  },
}

export default ficha
