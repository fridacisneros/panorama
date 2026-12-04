import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Pacific tunas",
  zona: "Pacific coast",
  captura: "116,500 tonnes",
  descripcion: "Highly migratory pelagic fish caught with purse seines and pole-and-line in the Eastern Pacific",
  ficha: {
    generalidades: {
      descripcion: [
        "Tunas belong to the family Scombridae and are pelagic; they are usually found in the epipelagic layer of the water column and rarely below 200 meters deep. Tunas of the genus Thunnus comprise about a dozen species of oceanic fish. They swim at cruising speeds of 3 to 7 kilometers per hour, but can reach 70 kilometers per hour and, exceptionally, exceed 110 kilometers per hour over short distances. They are caught in Mexico's Exclusive Economic Zone and in international waters of the Eastern Pacific Ocean (up to 150° West).",
      ],
      embarcaciones:
        "The fishing unit consists of purse seiners with variable hold capacity (40 to 1,542 tonnes) and purse seines up to 1,850 meters long and up to 28 panels deep. There is also a pole-and-line fleet, and tunas are caught in sport fishing.",
      especiesObjetivo: [{ nombre: "Yellowfin tuna" }, { nombre: "Bluefin tuna" }],
      especiesAsociadas: [
        { nombre: "Skipjack tuna" },
        { nombre: "Albacore" },
        { nombre: "Bigeye tuna" },
        { nombre: "Black skipjack" },
        { nombre: "Bonito" },
      ],
    },
    indicadores: {
      datosDestacados: [
        "The record catch of 183,000 tonnes was reached in 2003.",
        "Mazatlán, Sinaloa is the main landing port, followed by Manzanillo, Colima and Puerto Chiapas, Chiapas.",
        "These ports account for 80% of tuna landings in Mexico.",
        "Mexico has 61 purse seiners and 13 pole-and-line vessels, according to the IATTC.",
      ],
      capturaPorEstado: [
        {
          titulo: "Yellowfin tuna catch, 1983–2018 (CONAPESCA)",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
          series: [{ estado: "Catch (t)" }],
        },
      ],
    },
    ambiente: [
      "Changes in sea temperature cause a series of shifts in the distribution of tunas, through fluctuations in the populations they feed on and, for yellowfin tuna, in recruitment.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "NOM-001-SAG/PESC-2013, Responsible tuna fishing: specifications for purse-seine fishing operations. NOM-022-SAG/PESC-2015, to regulate the use of tuna species with pole-and-line vessels in waters under federal jurisdiction.",
        sustento: "DOF: 16/01/2014 and 12/06/2015.",
      },
      {
        instrumento: "2. Fishery Management Plan",
        disposicion: "Fishery Management Plan for Yellowfin Tuna (Thunnus albacares) of the Mexican Pacific Ocean. Management Plan for the Bluefin Tuna (Thunnus orientalis) fishery in the Eastern Pacific.",
        sustento: "DOF: 16/07/2014 and 07/04/2021.",
      },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permit and concessions.",
        sustento: "Technical opinion of INAPESCA. Article 36, Section III of the LGPAS (DOF: 19/01/2023).",
      },
      { instrumento: "4. Minimum size" },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Purse seine (with a safety panel for yellowfin fishing) up to 1,850 meters long and up to 200 meters deep (12 to 18 panels), depending on the size and capacity of the vessel; tuna is caught by encircling. Bamboo, acrylic or fiberglass pole 2.5 to 3 meters long and hooks at least 68 mm long by 33.5 mm wide, at most 20 poles per vessel.",
        sustento: "Section 4.2 of NOM-001-SAG/PESC-2013 (DOF: 16/01/2014). Sections 4.7 and 4.8 of NOM-022-SAG/PESC-2015 (DOF: 12/06/2015). Section 4.6 of the Yellowfin Tuna Fishery Management Plan (DOF: 16/07/2014).",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "To encourage the sustainable use of tuna species, the Ministry sets closed seasons and areas through the procedure of NOM-009-ESC-1993, and adopts the management measures agreed within the IATTC, announcing them through Agreements published in the DOF.",
        sustento: "Resolution of the Inter-American Tropical Tuna Commission (IATTC). Technical assessment of INAPESCA. Sections 4.1.9 and 4.1.10 of NOM-001-SAG/PESC-2013 (DOF: 16/01/2014).",
      },
      {
        instrumento: "7. Quota",
        disposicion: "Bluefin tuna: biennial catch quota based on the IATTC stock assessments.",
        sustento: "Resolution of the Inter-American Tropical Tuna Commission (IATTC). Technical assessment of INAPESCA (DOF: 30/04/2020).",
      },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Large purse seiners, pole-and-line vessels and sport fishing boats. A pole-and-line vessel is a large vessel up to 28 meters long, with a catch preservation system, inboard engine and a carrying capacity of 50 to 200 tonnes, which fishes with fiberglass (sometimes bamboo) poles fitted with a line and a barbless hook with a lure.",
        sustento: "Commercial fishing permit. Section 3.7 of NOM-022-SAG/PESC-2015 (DOF: 12/06/2015).",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Large vessels: 57 purse seiners and 7 pole-and-line. Small boats: Oaxaca, 215 boats; Nayarit, 20 boats.",
        sustento: "Registers of Commercial Fishing Permits and Concessions authorized and recorded in the Fisheries Administration System in December 2021.",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Mexico's Exclusive Economic Zone and international waters of the Eastern Pacific Ocean (up to 150° West), observing the rules and guidelines of the management programs of the Pacific Islands of the Baja California Peninsula Biosphere Reserve.",
        sustento: "DOF: 07/12/2016.",
      },
    ],
    status: {
      cards: [
        { especie: "Yellowfin tuna (Thunnus albacares)", zona: "Eastern Pacific Ocean (IATTC, 2021)" },
        { especie: "Pacific bluefin tuna (Thunnus orientalis)", zona: "Eastern Pacific" },
      ],
      estrategia: "Harvest rate that keeps the population maximally sustainably fished.",
      tacticas: [
        "Fishing effort control",
        "Seasonal closure",
        "Catch quota",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "Do not increase overall fishing effort. Do not authorize new vessels (not included in the Eastern Pacific Ocean purse-seine fleet register), except to replace vessels removed from the register, provided the capacity of the replacement vessel or vessels does not exceed that of those replaced.",
        avance: "No information",
      },
      {
        recomendacion: "For pole-and-line fishing, do not increase the number of vessels in the IATTC regional vessel register.",
        avance: "No information",
      },
      {
        recomendacion: "Help regulate fishing on floating objects in the Eastern Pacific to reduce the mortality of undersized yellowfin tuna and allow the Maximum Sustainable Yield to increase.",
        avance: "No information",
      },
      { recomendacion: "Keep the catch of bluefin tuna younger than two years or under 12 kg low.", avance: "No information" },
      { recomendacion: "Contribute to the assessment and management of tuna resources in the relevant international forums.", avance: "No information" },
    ],
  },
}

export default ficha
