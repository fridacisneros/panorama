import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Gulf of Mexico pink shrimp",
  zona: "Campeche Bank (Gulf of Mexico)",
  captura: "1,500 tonnes",
  descripcion: "Mainstay of the medium-range shrimp fleet of Campeche and Ciudad del Carmen, most concentrated on the Campeche Bank",
  ficha: {
    generalidades: {
      descripcion: [
        "The shrimp fishery ranks first in Mexico by economic value and second by catch volume. Production has grown at an average annual rate of 1.67% over the last 10 years. Shrimp is the top fishery export, mainly to the United States, Vietnam and France. Commercial shrimp species in the Gulf of Mexico include pink shrimp (Farfantepenaeus duorarum), brown shrimp (Farfantepenaeus aztecus), white shrimp (Litopenaeus setiferus), red shrimp (Farfantepenaeus brasiliensis) and rock shrimp (Sicyonia brevirostris).",
        "Pink shrimp is one of the most important resources for the medium-range shrimp fleet of Campeche and Ciudad del Carmen. The species is most concentrated in the southeastern Gulf of Mexico, on the Campeche Bank, where a fishery developed from 1950 that came to account for 70% of Gulf of Mexico production.",
        "Pink shrimp ranges from Chesapeake Bay and Florida throughout the Gulf of Mexico to Isla Mujeres, Quintana Roo. In Mexico, it is most concentrated in shallow coastal waters in the northeastern part of Laguna de Términos and Sabancuy, to Isla Arena and Celestún, extending to the northeastern Campeche Bank. It occurs from one meter deep off the north coast of Campeche to 70 meters on the Campeche Bank, but is caught mainly on bottoms 30 to 70 meters deep. For national security reasons, free access has been restricted in maritime exclusion and prevention areas because of oil extraction.",
      ],
      embarcaciones:
        "Large Florida-type vessels of more than 10 tonnes net tonnage are used, with four trawl nets fitted with turtle excluder devices (TEDs); the crew can be up to six fishers: captain, engineer, winch operator, cook, deckhand (pacotillero) and sailor. Vessels are 19.33 to 26.23 meters long (58% are 20 to 22 meters) and engines range from 272 to 1,150 horsepower. All vessels carry electronic navigation and bottom echo-sounding equipment, SSB and VHF radios, a magnetic compass and a Satellite Tracking System, mandatory under NOM-062-SAG/PESC-2014.",
      artesPesca:
        "The catch system uses twin nets of one of the following designs: flat, Portuguese, Hawaiian and semi-balloon. Size depends on the vessel's power, with a headrope of 13.7 to 21.3 meters; trawl doors range from 6' x 32\" to 8' x 42\". Vessels must carry the rigid turtle excluder device set in NOM-002-SAG/PESC-2016. The system has good relative catch efficiency and low selectivity, catching shrimp over a wide size range.",
      especiesObjetivo: [{ nombre: "Pink shrimp" }],
      especiesAsociadas: [
        { nombre: "Rock shrimp" },
        { nombre: "Red shrimp" },
        { nombre: "Roughneck shrimp" },
        { nombre: "Northern red snapper" },
        { nombre: "Gray snapper" },
        { nombre: "Lane snapper" },
        { nombre: "Gray triggerfish" },
        { nombre: "Scrawled cowfish" },
        { nombre: "Flounder" },
        { nombre: "Yellowtail snapper" },
        { nombre: "Longfin inshore squid" },
        { nombre: "Southern stingray" },
        { nombre: "Atlantic sharpnose shark" },
        { nombre: "Bonnethead shark" },
      ],
    },
    indicadores: {
      datosDestacados: [
        "Pink shrimp came to account for 70% of Gulf of Mexico shrimp production.",
        "Catch and fishing effort show a marked downward trend: from a peak of 17,500 tonnes in 1972 to about 1,500 tonnes in 2020.",
      ],
      capturaPorEstado: [
        {
          titulo: "Catch and fishing effort on the Campeche Bank, 1950–2020 (INAPESCA)",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
          series: [{ estado: "Catch (t)" }, { estado: "Fishing trips" }],
        },
        {
          titulo: "Catch rate (kg of whole shrimp per trip) on the Campeche Bank, 1975–2020 (INAPESCA)",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
          series: [{ estado: "kg / trip" }],
        },
      ],
    },
    ambiente: [
      "Several studies have pointed to the effect of changing environmental conditions on the life history of pink shrimp. On the Campeche Bank, sea surface temperature shows a long-term upward trend, which has been linked to historical shifts in the seasonal pattern of recruitment and to density-dependent stock-recruitment relationships (low adult abundance and declining recruitment).",
      "Specifically, a negative relationship with surface temperature and a positive one with salinity were found: higher temperatures and lower salinity reduce recruitment. Declining trends in primary production linked to a drop in carrying capacity on the Campeche Bank were also detected. These processes create uncertainty about the success of management measures aimed at restoring the catch.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "NOM-002-SAG/PESC-2013, to manage the use of shrimp species in waters under federal jurisdiction. NOM-062-SAG/PESC-2014, for the use of the Satellite Location and Monitoring System for Fishing Vessels. NOM-061-SAG-PESC/SEMARNAT-2016, on turtle excluder devices for the shrimp trawl fleet.",
        sustento: "DOF: 11/07/2013 · DOF: 03/07/2015 · DOF: 13/12/2016",
      },
      {
        instrumento: "2. Fishery Management Plan",
        disposicion: "Agreement publishing the Fishery Management Plan for pink shrimp (Farfantepenaeus duorarum) of the Campeche Bank.",
        sustento: "DOF: 28/03/2014",
      },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permits / concessions for offshore shrimp.",
        sustento: "Technical assessment of INAPESCA. Article 36, Section III of the LGPAS (DOF: 19/01/2023).",
      },
      { instrumento: "4. Minimum size" },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Four trawl nets with a mesh of no less than 44.45 mm (1 ¾\") in the wings, top panel or square, body and intermediate section, and 38.1 mm (1 ½\") in the codend, fitted with turtle excluder devices (TEDs).",
        sustento: "NOM-002-SAG/PESC-2013 (DOF: 11/07/2013). NOM-061-SAG-PESC/SEMARNAT-2016 (DOF: 13/12/2016).",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "Variable seasonal closure issued every year or season to protect spawning and recruitment. Permanent area closure in Laguna de Términos and its inlets. Permanent closure in the marine strip from 0 to 15 nautical miles from Isla Aguada, Campeche, to the border with Belize, including the lagoons and coastal areas of the Yucatán Peninsula, except for the Contoy fishing grounds.",
        sustento: "NOM-009-SAG/PESC-2015 (DOF: 12/02/2016). Technical assessment of INAPESCA.",
      },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Vessel of more than 10 tonnes net tonnage, with four trawl nets fitted with turtle excluder devices, up to six fishers and a satellite tracking system.",
        sustento: "NOM-002-SAG/PESC-2013 (DOF: 11/07/2013). National Fisheries Chart (DOF: 25/08/2006). NOM-062-SAG/PESC-2014 (DOF: 03/07/2015).",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "There are no commercial fishing permits or concessions specific to pink shrimp (it is covered by the region's commercial offshore shrimp permit).",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction of the Gulf of Mexico and Caribbean Sea. The permanent closure in the marine strip from 0 to 20 nautical miles from Isla Aguada, Campeche, to the border with Belize, including the lagoons and coastal areas of the Yucatán Peninsula, except for the Contoy fishing grounds, Quintana Roo, is reaffirmed.",
        sustento: "NOM-002-SAG/PESC-2013 (DOF: 11/07/2013). Notice of indefinite closure in Laguna de Términos and its inlets (DOF: 04/11/1996). Closure agreement published every year in the DOF.",
      },
    ],
    status: {
      cards: [
        { especie: "Pink shrimp (Farfantepenaeus duorarum)", zona: "Campeche Sound" },
      ],
      estrategia: "Variable harvest rate.",
      tacticas: [
        "Control of the fishing area",
        "Regulation of fishing gear",
        "Variable seasonal and area closure",
        "Permanent area closure in the coastal strip (0 to 20 miles), from Isla Aguada to the border with Belize",
      ],
    },
    recomendaciones: [
      { recomendacion: "Do not increase fishing effort.", avance: "No information" },
      { recomendacion: "Keep setting closed seasons and areas.", avance: "No information" },
      { recomendacion: "Step up inspection and enforcement in nursery areas and during offshore closures.", avance: "No information" },
      {
        recomendacion: "Keep close track of the implementation of the Fishery Management Plan for pink shrimp (Farfantepenaeus duorarum) of the Campeche Bank.",
        avance: "No information",
      },
    ],
  },
}

export default ficha
