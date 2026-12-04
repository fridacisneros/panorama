import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Pacific spiny lobsters",
  zona: "Pacific coast",
  captura: "158 tonnes",
  descripcion: "Blue and green spiny lobsters (genus Panulirus) caught with lobster traps and by diving from Sonora to Chiapas",
  ficha: {
    generalidades: {
      descripcion: [
        "Mexico has five spiny lobster species of the genus Panulirus; four occur in the Pacific: red spiny lobster (Panulirus interruptus); blue spiny lobster, also called rock, black or painted lobster (Panulirus inflatus); green spiny lobster, also called güera, beach or Caribbean lobster (Panulirus gracilis); and pronghorn spiny lobster of the Pacific islands (Panulirus penicillatus).",
        "Along the coast from Sonora to Chiapas, the lobster fishery is made up mainly of two species, Panulirus inflatus (blue lobster) and Panulirus gracilis (green lobster), although a negligible share of Panulirus penicillatus (Revillagigedo lobster) has appeared mixed with blue lobster in island areas near the mainland where the species share the seabed unevenly. The fishing grounds are divided into region II, from Sonora to Colima, and region III, from Michoacán to Chiapas.",
      ],
      embarcaciones:
        "Small boats with 45 to 75 horsepower outboard engines are used. Off Jalisco, Michoacán and Guerrero, commercial fishing permits have been granted for small boats fitted with basic diving equipment: a compressor feeding one or two hoses about 100 meters long.",
      artesPesca:
        "The authorized gear is the lobster trap, built with wooden slats and galvanized wire or plastic mesh. For diving, the gear is a hook made of a 1.0 to 1.50 meter stainless steel rod fitted with a hook, usually size 7 or 8.",
      especiesObjetivo: [{ nombre: "Blue (black) spiny lobster" }, { nombre: "Green spiny lobster" }],
      especiesAsociadas: [
        { nombre: "Panamic soldierfish (bony fish)" },
        { nombre: "Grunt (bony fish)" },
        { nombre: "Peruvian moonfish (bony fish)" },
        { nombre: "Hermit crab (crustacean)" },
        { nombre: "Box crab (crustacean)" },
        { nombre: "Sand crab (crustacean)" },
        { nombre: "Radish murex (mollusk)" },
        { nombre: "Black murex (mollusk)" },
        { nombre: "Pink-mouthed murex (mollusk)" },
      ],
    },
    indicadores: {
      datosDestacados: [
        "The Pacific fishery is made up mainly of blue spiny lobster (Panulirus inflatus) and green spiny lobster (Panulirus gracilis).",
        "Authorized nominal effort totals 225 boats, led by Guerrero (65) and Jalisco (50).",
        "Diving with a hook is authorized off Jalisco, Michoacán and Guerrero.",
      ],
      capturaPorEstado: [
        {
          titulo: "Lobster catch in Sonora, Sinaloa, Nayarit, Jalisco and Colima, 2000–2020 (CONAPESCA)",
          nota: "Series read from figure 1A of the National Fisheries Chart; annual values are approximate.",
        },
        {
          titulo: "Lobster catch in Michoacán, Guerrero and Oaxaca, 2000–2020 (CONAPESCA)",
          nota: "Series read from figure 1B of the National Fisheries Chart; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "More broadly, rising sea temperatures have had a negative effect on the southern rock lobster (Jasus edwardsii), lowering its catch rate, a pattern also seen in other marine lobster species.",
      "Locally, red spiny lobster (Panulirus interruptus) reproduction is synchronized with the environment, mainly with sea surface temperature and coastal upwelling: maturation and hatching are shorter in warm temperatures and longer in cold ones. There is also an inverse relationship between sea surface temperature and upwelling, which affects the magnitude of settlement, which in turn is directly related to the commercial catch in later years. Monitoring of red lobster postlarval settlement between 2010 and 2018 shows that it coincides with weakening coastal upwelling and seasonal ocean warming.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "NOM-006-SAG/PESC-2016, to regulate the use of all lobster species in waters under federal jurisdiction of the Gulf of Mexico and Caribbean Sea, and of the Pacific Ocean including the Gulf of California.",
        sustento: "DOF: 07/09/2016.",
      },
      { instrumento: "2. Fishery Management Plan" },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permit for lobster.",
        sustento: "Technical opinion of INAPESCA. Article 36, Section III of the LGPAS (DOF: 19/01/2023).",
      },
      {
        instrumento: "4. Minimum size",
        disposicion: "Pacific Ocean, including the Gulf of California (Sonora, Sinaloa, Nayarit, Jalisco and Colima): blue spiny lobster (Panulirus inflatus) 82.5 mm carapace length, equivalent to an abdominal length of 175 mm for females and 160 mm for males; island spiny lobster (Panulirus penicillatus) 82.5 mm carapace length; green spiny lobster (Panulirus gracilis) 82.5 mm carapace length, equivalent to an abdominal length of 175 mm for females and 160 mm for males. For Michoacán, Guerrero, Oaxaca and Chiapas: blue lobster 75.0 mm and green lobster 75.0 mm carapace length.",
        sustento: "Section 4.2.2 of NOM-006-SAG/PESC-2016 (DOF: 07/09/2016).",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Lobster traps with escape vents; traps must be checked within 72 hours at most after being set.",
        sustento: "Sections 4.3.2 and 4.5.3 of NOM-006-SAG/PESC-2016 (DOF: 07/09/2016).",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "The seasonal closure for blue spiny lobster (Panulirus inflatus), green spiny lobster (Panulirus gracilis) and island spiny lobster (Panulirus penicillatus) remains in place from July 1 to October 30 every year, in waters under federal jurisdiction of the Gulf of California within a strip from zero to one hundred fathoms deep along the coasts of Sonora and Sinaloa, and in waters under federal jurisdiction of the Pacific Ocean from Nayarit to Chiapas, at the border with Guatemala.",
        sustento: "Agreement amending the closed seasons and areas for blue spiny lobster (Panulirus inflatus), green spiny lobster (P. gracilis) and red spiny lobster (P. interruptus) in waters under federal jurisdiction of the Pacific Ocean, including the Gulf of California (DOF: 31/08/2005).",
      },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boat up to 10.5 meters long, with an inboard or outboard engine of at most 115 rated horsepower, carrying 2 to 3 fishers.",
        sustento: "Section 4.3.2.1 of NOM-006-SAG/PESC-2016 (DOF: 07/09/2016). Article 4, Section XVII of the LGPAS (DOF: 19/01/2023).",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Sonora: 31 boats. Sinaloa: 38 boats. Nayarit: 2 boats. Jalisco: 50 boats. Colima: 4 boats. Michoacán: 35 boats. Guerrero: 65 boats.",
        sustento: "Registers of Commercial Fishing Permits and Concessions authorized and recorded in the Fisheries Administration System in December 2021.",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "In waters under federal jurisdiction of the Gulf of California and the Pacific Ocean.",
        sustento: "Commercial fishing permit.",
      },
    ],
    status: {
      cards: [
        {
          especie: "Blue and green spiny lobster (Panulirus inflatus, Panulirus gracilis)",
          zona: "Sinaloa, Jalisco, Michoacán, Oaxaca and Guerrero",
        },
        {
          especie: "Blue and green spiny lobster (Panulirus inflatus, Panulirus gracilis)",
          zona: "Sonora, Nayarit and Colima",
        },
      ],
      estrategia: "Harvest rate that keeps the population maximally sustainably fished.",
      tacticas: [
        "Fishing effort control",
        "Minimum catch size",
        "Protection of egg-bearing females",
        "Seasonal spawning closure by region",
        "Regulation of fishing gear and methods",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "As provided in the LGPAS and NOM-006-SAG/PESC-2016, do not increase current fishing effort in the states where the stock is maximally sustainably fished.",
        avance: "No information",
      },
      {
        recomendacion: "In areas with Development Potential, new permits will be decided according to the results of INAPESCA's studies and technical opinions.",
        avance: "No information",
      },
      {
        recomendacion: "Implement zoning and management programs by fishing zones and/or regions, as provided in the LGPAS and NOM-006-SAG/PESC-2016.",
        avance: "No information",
      },
      {
        recomendacion: "Update the minimum catch size of blue and green spiny lobster in NOM-006-SAG/PESC-2016, as well as the fishing gear and methods, according to the studies and technical opinions INAPESCA issues for that purpose.",
        avance: "No information",
      },
      {
        recomendacion: "Implement a fishery monitoring program through truthful and reliable completion of fishing logbooks, as provided in the LGPAS and NOM-006-SAG/PESC-2016.",
        avance: "No information",
      },
    ],
  },
}

export default ficha
