import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Red and rock shrimp",
  zona: "Gulf of Mexico and Caribbean Sea",
  captura: "336 tonnes",
  descripcion: "Deep-water shrimp of high commercial value",
  ficha: {
    generalidades: {
      descripcion: [
        "In Quintana Roo, the offshore shrimp fishery is the third most important by catch (431 tonnes live weight), after grouper and lobster, and the second by economic value (25,373,000 pesos), after lobster. Fishing takes place in the area known as the \"Contoy fishing grounds\", by vessels from Quintana Roo and from other Gulf of Mexico states, mainly Campeche.",
        "The active local fleet has shrunk considerably and is based in Puerto Juárez, north of Cancún. Even so, this is the only fishery in the area that operates with technologically equipped vessels. The activity is estimated to directly benefit 60 families and indirectly 1,600 people in northern Quintana Roo, counting spending on the materials and equipment the sector requires and on processing and marketing plants.",
      ],
      embarcaciones:
        "The fishing unit is a large Florida-type shrimp vessel of more than 10 tonnes net tonnage, 19.5 to 23 meters long, with 350 to 850 horsepower (HP). It carries navigation equipment such as a magnetic compass, high-precision digital GPS, bottom echo sounder and in some cases radar, plus marine-band VHF and UHF radios. It is operated by a crew of up to six: captain, engineer, winch operator, cook and usually two deckhands (pacotilleros).",
      artesPesca:
        "The gear is a system of four trawl nets. During sets, two twin nets are deployed on each side (port and starboard), lowered into the sea on stainless steel cable mounted on an electromechanical winch. The nets have a mesh of no less than 44.45 mm (1 ¾\") in the wings, top panel or \"square\", body and intermediate section, and 38.1 mm (1 ½\") in the codend. They are fitted with turtle excluder devices (TEDs), mandatory during operation.",
      especiesObjetivo: [{ nombre: "Caribbean red (pink-spotted) shrimp" }, { nombre: "Rock shrimp" }],
      especiesAsociadas: [
        { nombre: "Pink shrimp" },
        { nombre: "Roughneck shrimp" },
        { nombre: "Scrawled cowfish" },
        { nombre: "Flounders" },
        { nombre: "Scrawled filefish" },
        { nombre: "Unicorn leatherjacket" },
        { nombre: "Red lionfish" },
        { nombre: "Scorpionfishes" },
        { nombre: "Lizardfishes and sea basses (chile)" },
        { nombre: "Frogfish" },
        { nombre: "Batfishes" },
        { nombre: "Atlantic guitarfish" },
        { nombre: "Southern stingray" },
        { nombre: "Roundel skate" },
        { nombre: "Ocellate skate" },
        { nombre: "Brazilian electric ray" },
        { nombre: "Butterfly rays" },
        { nombre: "Squid" },
        { nombre: "Octopus" },
        { nombre: "Swimming crabs" },
        { nombre: "Box crab" },
        { nombre: "Lined seahorse" },
      ],
    },
    indicadores: {
      indicadoresClave: [
        { etiqueta: "Offshore shrimp catch in Quintana Roo", unidad: "tonnes live weight (3rd fishery in the state)" },
        { etiqueta: "Production value", unidad: "million pesos (2nd in the state, after lobster)" },
        { etiqueta: "Families directly benefiting", unidad: "families in northern Quintana Roo" },
        { etiqueta: "People indirectly benefiting", unidad: "people in the sector and processing plants" },
        { etiqueta: "Average red shrimp catch since 2003", unidad: "tonnes whole weight a year (reference point)" },
        { etiqueta: "Average rock shrimp catch since 2003", unidad: "tonnes whole weight a year (reference point)" },
        { etiqueta: "Average fishing effort since 2002", unidad: "fishing days a year (4,198 days in 1993)" },
        { etiqueta: "Highest rock shrimp catch rate", unidad: "kg/fishing day in 2011 (571 in 2014 and 506 in 2017)" },
      ],
      capturaPorEstado: [
        {
          titulo: "Annual red and rock shrimp catch on the Contoy fishing grounds, 1980-2021",
          nota: "Series read from figure 1a of the National Fisheries Chart; values are approximate except those the CNP text gives exactly: 113.4 t of red shrimp in 2006, 30 t in 2019 and 5 t in 2020; and 27 t of rock shrimp in 2002, 18 t in 2005, 819 t in 2011, 700 t in 2014 and 685 t in 2017. The catch is given in tonnes of whole shrimp.",
          series: [{ estado: "Red shrimp (F. brasiliensis)" }, { estado: "Rock shrimp (S. brevirostris)" }],
        },
        {
          titulo: "Fishing effort on the Contoy fishing grounds, 1980-2021",
          nota: "Series read from figure 1b of the National Fisheries Chart; values are approximate except the 4,198 fishing days in 1993 cited in the text. Effort covers both species together: it stayed above 2,000 days after the 1994 closures and has averaged 806 days since 2002, when closures were extended to four and five months.",
          unidadIzquierda: "Fishing days",
          series: [{ estado: "Fishing days" }],
        },
        {
          titulo: "Catch rate (CPUE) of red and rock shrimp, 1980-2021",
          nota: "Series read from figure 1c of the National Fisheries Chart; values are approximate except those the CNP text gives exactly: 67, 52 and 72 kg/day of red shrimp in 2013, 2014 and 2015; and 415 kg/day of rock shrimp in 1989, 807 in 2011, 571 in 2014, 506 in 2017, 279 in 2019 and 370 in 2021. Red shrimp averages by closure period are 130 kg/day (1990-1993, no closure), 82 kg/day (1994-2001, two-month closures) and 124 kg/day (2005-2012, five-month closures).",
          unidadIzquierda: "kg/fishing day",
          series: [{ estado: "Red shrimp (F. brasiliensis)" }, { estado: "Rock shrimp (S. brevirostris)" }],
        },
      ],
    },
    ambiente: [
      "In the Atlantic, shrimp catches —especially rock shrimp— are affected by adverse weather such as \"northers\" (winter cold fronts) and hurricanes, which keep the shrimp fleet in port, most often in the months when rock shrimp is most abundant. Over the last 12 years rock shrimp has shown cyclical peaks of high productivity every 2 to 3 years, suggesting a possible link with environmental factors.",
      "Habitat vulnerability is evident in that juveniles are caught in coastal lagoons and adults in marine and coastal areas. Although they tolerate wide ranges of temperature and salinity, they grow best at 24-28 °C and salinities of 23 to 36 psu. Water temperature is an important trigger for spawning and favors growth and recruitment; more marked year-to-year variations have been seen in El Niño and La Niña years, with a strong influence on shrimp biomass.",
      "An example of potential changes from climate change is pink shrimp (P. duorarum): simulations with several oceanographic variables suggest that by 2050 its presence would fall to 32% and populations would be limited to Tabasco and Campeche; under a second scenario its range would almost disappear. Environmental factors therefore need to be built into the assessment and management of the shrimp fishery on the Contoy fishing grounds.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "NOM-002-SAG/PESC-2013, to manage the use of shrimp species. NOM-062-SAG/PESC-2014, for the use of the Satellite Location and Monitoring System for Fishing Vessels. NOM-061-SAG-PESC/SEMARNAT-2016, technical specifications of turtle excluder devices.",
        sustento: "DOF: 11/07/2013 · DOF: 03/07/2015 · DOF: 13/12/2016",
      },
      {
        instrumento: "2. Fishery Management Plan",
        disposicion: "Agreement publishing the Fishery Management Plan for red shrimp (Farfantepenaeus brasiliensis) and rock shrimp (Sicyonia brevirostris) on the Contoy fishing grounds, Quintana Roo.",
        sustento: "DOF: 25/03/2014",
      },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permits for offshore shrimp.",
        sustento: "Technical assessment of IMIPAS. Article 36, Section III of the LGPAS (DOF, 24/04/2018).",
      },
      { instrumento: "4. Minimum size" },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Four trawl nets with a mesh of no less than 44.45 mm (1 ¾\") in the wings, top panel \"square\", body and intermediate section, and 38.1 mm (1 ½\") in the codend. Fitted with turtle excluder devices (TEDs).",
        sustento: "Sections 4.3.1., 4.3.2.2. and 4.3.2.3. of NOM-002-SAG/PESC-2013 (DOF, 11/07/2013). NOM-061-SAG-PESC/SEMARNAT-2016 (DOF, 13/12/2016).",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "Variable seasonal closure issued every year or season to protect spawning and recruitment. Permanent closure in the coastal marine strip from 0 to 15 nautical miles from Isla Aguada, Campeche, to the border with Belize, except for the Contoy fishing grounds.",
        sustento: "NOM-009-SAG/PESC-2015 (DOF, 12/02/2016). Technical assessment of IMIPAS.",
      },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Large vessel of more than 10 t net tonnage, with four trawl nets fitted with turtle excluder devices; up to six fishers. Satellite tracking and monitoring system for fishing vessels.",
        sustento: "Sections 4.3.1., 4.3.2.2. and 4.3.2.3. NOM-002-SAG/PESC-2013 (DOF, 11/07/2013). National Fisheries Chart (DOF, 25/08/2006). NOM-062-SAG/PESC-2014 (DOF, 03/07/2015).",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "There are no commercial fishing permits or concessions specific to red and rock shrimp (they are covered by the region's commercial offshore shrimp permit).",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Permanent closure for all shrimp species in waters under federal jurisdiction of the Gulf of Mexico and Caribbean Sea, in the marine strip from 0 to 20 nautical miles from Isla Aguada, Campeche, to the border with Belize, except for the Contoy fishing grounds in Quintana Roo.",
        sustento: "NOM-002-SAG/PESC-2013 (DOF, 11/07/2013). Closure agreement published every year in the DOF.",
      },
    ],
    status: {
      cards: [
        { especie: "Red and rock shrimp", zona: "Contoy fishing grounds, Quintana Roo" },
      ],
      estrategia: "In Quintana Roo, the reference point is that catches must not fall below the average since 2003: 76 tonnes whole weight for red shrimp and 260 tonnes for rock shrimp.",
      tacticas: [
        "Fishing effort control",
        "Variable area and seasonal closure",
        "Regulation of fishing gear and methods",
      ],
    },
    recomendaciones: [
      { recomendacion: "Do not increase fishing effort.", avance: "No information" },
      { recomendacion: "Reduce effort where possible.", avance: "No information" },
      {
        recomendacion: "Keep close track of the implementation of the Fishery Management Plan for red and rock shrimp on the Contoy fishing grounds, Quintana Roo.",
        avance: "No information",
      },
      {
        recomendacion: "Step up inspection and enforcement in nursery areas and during offshore closures. Update the 2014 Management Plan.",
        avance: "No information",
      },
    ],
  },
}

export default ficha
