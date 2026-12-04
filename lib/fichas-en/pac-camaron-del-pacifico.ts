import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Pacific shrimp",
  zona: "From the Gulf of California to the Gulf of Tehuantepec",
  captura: "31,500 tonnes",
  descripcion: "Fishery for blue, white, brown and crystal shrimp, with a large trawler fleet and a small-scale fleet using cast nets, suripera nets and line gillnets",
  ficha: {
    generalidades: {
      descripcion: [
        "The fishery operates with small boats in: a) inland waters, including the lagoon-estuarine systems of the Pacific Ocean; b) coastal marine waters of central-northern Sinaloa and of Sonora; and c) marine waters of the Upper Gulf of California.",
        "Large vessels operate in marine waters under federal jurisdiction, from the Gulf of California to the Gulf of Tehuantepec, including the west coast of the Baja California Peninsula.",
      ],
      embarcaciones:
        "Small boat: less than 10.5 meters long, with or without an outboard engine, with or without ice to preserve the catch and a maximum range of 3 days; at most 3 fishers on board. Large vessel: more than 10.5 meters long, with an inboard engine, flush deck, rigging (mast, main boom, outriggers, davit), fishing deck and wheelhouse with navigation, communication, echo-sounding and satellite tracking equipment, and a minimum range of 20 days; 6 to 8 fishers on board.",
      artesPesca:
        "Small boats use cast nets in lagoon-estuarine systems; suripera nets in the lagoon-estuarine systems of central-northern Sinaloa and Bahía Magdalena-Almejas, Baja California Sur; line gillnets in the marine waters of Sonora, from the Sinaloa border to Puerto Peñasco, and in the lagoon-estuarine systems of Sonora and northern Sinaloa; trawl nets in the marine waters of Sinaloa, and the «Magdalena I» trawl net in the lagoon-estuarine systems of Bahía Magdalena-Almejas. Large vessels use 2 trawl nets.",
      especiesObjetivo: [
        { nombre: "Blue shrimp" },
        { nombre: "White shrimp" },
        { nombre: "Brown shrimp" },
        { nombre: "Crystal shrimp" },
      ],
      especiesAsociadas: [
        { nombre: "Southern white shrimp" },
        { nombre: "Pacific seabob" },
        { nombre: "Rock shrimp" },
        { nombre: "Rock shrimp" },
        { nombre: "Zebra shrimp" },
        { nombre: "Botalón shrimp" },
      ],
    },
    indicadores: {
      datosDestacados: [
        "537 species have been identified in the bycatch: 74% fish and 17% crustaceans.",
        "Shrimp goes to direct human consumption, mostly frozen. The market is regional, national and international (United States, Japan and France).",
        "Annual per capita consumption in Mexico is 1.37 kilograms.",
        "There are 57 registered processing plants, 82% of them in Sonora, Sinaloa and Baja California.",
        "Share of the catch by species in 2013-2015 on large vessels: brown 67%, blue 26%, white 5% and crystal 2%. On small boats: blue 56%, white 33% and brown 11%.",
        "Authorized effort is 850 vessels, 93% of them in Sinaloa and Sonora.",
      ],
      capturaPorEstado: [
        {
          titulo: "Pacific shrimp catch by fleet, 2000–2015 (landing reports)",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
          series: [{ estado: "Pacific (total)" }, { estado: "Large vessels" }, { estado: "Small boats" }],
        },
      ],
    },
    ambiente: [
      "Blue and white shrimp catches fall in El Niño–Southern Oscillation (ENSO) years. Brown and crystal shrimp abundance rises under warm conditions in the marine environment.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)", disposicion: "NOM-002-SAG/PESC-2013.", sustento: "DOF: 11/07/2013." },
      { instrumento: "2. Fishery Management Plan", disposicion: "In progress." },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial permit or fishing concession for shrimp.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "4. Minimum size", disposicion: "Not applicable." },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Large vessel: trawl net with 50.8 millimeter (2 inch) mesh and 38.1 millimeter (1½ inch) mesh in the codend, with turtle excluder devices (TEDs) and bycatch reduction devices (BRDs); the headrope must not exceed 36.57 meters (120 feet). Small boat: trawl net with a minimum mesh of 44.4 millimeters (1¾ inches) and 38.1 millimeters (1½ inches) in the codend, with a footrope of at most 18.3 meters (60 feet); cast net with a minimum mesh of 37.5 millimeters (1½ inches); suripera net with a minimum mesh of 31.75 millimeters (1¼ inches); line gillnets with a minimum mesh of 63.50 millimeters (2½ inches) and a maximum length of 200 meters, with a hanging ratio of 50 to 70%.",
        sustento: "Sections 4.3.2.1 and 4.3.2.3 and Normative Appendices «A», «B» and «C» of NOM-002-SAG/PESC-2013.",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "Seasonal closure to protect spawning and growth, with variable dates, usually between March and September each year.",
        sustento: "Section 4.4 of NOM-002-SAG/PESC-2013. Technical assessment of INAPESCA.",
      },
      { instrumento: "7. Quota", disposicion: "Not applicable." },
      { instrumento: "8. Fishing unit", disposicion: "Large vessels and small boats.", sustento: "Technical assessment of INAPESCA." },
      {
        instrumento: "9. Current authorized effort",
        disposicion: "850 vessels, 93% of them in Sinaloa and Sonora.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Small boats in: a) inland waters, including the lagoon-estuarine systems of the Pacific Ocean; b) coastal marine waters of central-northern Sinaloa and of Sonora; and c) marine waters of the Upper Gulf of California. Large vessels in marine waters under federal jurisdiction, from the Gulf of California to the Gulf of Tehuantepec, including the west coast of the Baja California Peninsula. In all cases, the rules set in the management programs of the Pacific Islands of the Baja California Peninsula and El Vizcaíno Biosphere Reserves, the Upper Gulf of California and Colorado River Delta Biosphere Reserve, and the Agreement establishing the refuge area for the protection of the vaquita (Phocoena sinus) must be observed.",
        sustento: "NOM-002-SAG/PESC-2013. DOF: 07/12/2016, 01/09/2000, 25/09/2009 and 08/09/2005.",
      },
    ],
    status: {
      cards: [
        { especie: "Shrimp (Litopenaeus spp, Farfantepenaeus spp)", zona: "Pacific coast" },
      ],
      estrategia: "Keep a minimum spawning biomass at the end of the fishing season.",
      tacticas: [
        "Fishing effort control",
        "Variable area and seasonal spawning and growth closure",
        "Regulation of fishing gear",
      ],
    },
    recomendaciones: [
      { recomendacion: "Prepare and publish the Fishery Management Plan to regulate the use of the resource.", avance: "No information" },
      { recomendacion: "Do not increase fishing effort.", avance: "No information" },
      { recomendacion: "Improve the quality of the information provided by fishers.", avance: "No information" },
      {
        recomendacion: "Strengthen inspection and enforcement so that the fishery's management measures are effective.",
        avance: "No information",
      },
      { recomendacion: "Make fishers' participation in shrimp research and sampling programs mandatory.", avance: "No information" },
      {
        recomendacion: "Implement a fishery monitoring program to assess its impact, coordinated and supervised by INAPESCA.",
        avance: "No information",
      },
      { recomendacion: "Set up a Fishery Committee as a coordination and support mechanism for management.", avance: "No information" },
      {
        recomendacion: "Amend NOM-002-SAG/PESC-2013 to include the suripera net as authorized gear for shrimp fishing in the Upper Gulf of California.",
        avance: "No information",
      },
    ],
  },
}

export default ficha
