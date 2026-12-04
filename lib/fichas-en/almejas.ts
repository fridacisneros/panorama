import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Clams",
  zona: "Gulf of Mexico and Caribbean Sea",
  captura: "30,211 tonnes",
  descripcion: "Commercially important bivalve mollusks of lagoon and estuarine systems",
  ficha: {
    generalidades: {
      descripcion: [
        "In recent years the mollusk catch has fallen considerably, from 7,129 thousand tonnes in 2015 to 5,959 thousand tonnes in 2018. Farmed mollusk production in the Americas is 3.69% of the 17,304 thousand tonnes reported worldwide for 2018, with China the largest producer at 14.4 million tonnes; in economic and production terms, mollusk aquaculture is steadily replacing wild harvest in meeting demand worldwide.",
        "Geographic distribution and fishing areas: clams live in different environments —coastal lagoons, low-salinity estuaries and riparian areas with slight marine influence— and are found buried in soft to sandy substrates. They are widely distributed from Tamaulipas to Quintana Roo; however, the fisheries are concentrated in Tamaulipas and Veracruz.",
        "According to the 2018 Statistical Yearbook of Aquaculture and Fisheries, clams rank 12th nationally by volume and 11th by commercial value, with a negative growth rate (-6.29%) over the last 10 years. National production totals 30,211 tonnes: Veracruz is the 4th producer with 2,096 tonnes (6.94%) and Tamaulipas ranks 8th with 7 tonnes (0.02%).",
        "In value, Gulf of Mexico clams lag far behind those of the Pacific: the fishery's total value in 2018 was 752.5 million pesos, with the Pacific contributing 97.4% (733.1 million) and the Gulf of Mexico 2.6% (19.3 million).",
      ],
      embarcaciones:
        "The basic fishing unit is one fisher with a 3-meter boat used as a container for the catch, together with plastic half-drums, crates, or bags with floats or inner tubes fitted with a net. Larger units have 5 or 10 fishers on 7.5-meter fiberglass boats with outboard engines of up to 60 HP that act as mother boats.",
      artesPesca:
        "Clams are harvested by hand, by free diving or with shovels in clear, shallow waters, while in muddy or sandy bottoms long-handled scoops operated from the boat are used, or clams are found by feeling the bottom with feet and hands.",
      especiesObjetivo: [{ nombre: "Gallo clam" }, { nombre: "Burra or casco clam" }, { nombre: "Bola clam" }],
      especiesAsociadas: [{ nombre: "Roñosa clam" }],
    },
    indicadores: {
      datosDestacados: [
        "Clams rank 12th nationally by volume and 11th by commercial value (2018 Statistical Yearbook of Aquaculture and Fisheries).",
        "National production totals 30,211 tonnes.",
        "Veracruz is the 4th producer with 2,096 tonnes, 6.94% of the total.",
        "Tamaulipas is the 8th producer with 7 tonnes, 0.02% of the total.",
      ],
      capturaPorEstado: [
        {
          titulo: "Clam catch: national, Campeche, Tabasco and Tamaulipas, 1987–2019 (Statistical Yearbooks)",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
          series: [{ estado: "National" }, null, null, null],
        },
      ],
    },
    ambiente: [
      "Climate change is altering the distribution of marine and freshwater species, whose habitats are changing in size and productivity. Environmental parameters strongly influence clams: climate variability and change affect spawning, reproduction, growth, recruitment and the entry of individuals into the mature population.",
      "The combination of fishing with habitat alteration from pollution, weather events and/or changes in coastal transport (from dredging of inlets and bar destabilization) changes estuarine environmental conditions, which can push fisheries to critical levels for their use, and even deplete the resource.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      { instrumento: "2. Fishery Management Plan" },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permit for clams.",
        sustento: "Technical assessment of INAPESCA. Article 36, Section III of the LGPAS (DOF: 19/01/2023).",
      },
      {
        instrumento: "4. Minimum size",
        disposicion: "R. flexuosa 25 mm; R. cuneata and C. orbicularis 35 mm; M. campechiensis 47 mm; I. alatus 51 mm.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Free diving and long-handled scoop.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "6. Closed season" },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boat with or without an outboard engine.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Veracruz: 9 boats.",
        sustento: "Registers of Commercial Fishing Permits and Concessions of the Fisheries Administration System.",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Lagoon systems, estuaries and riparian areas of the Gulf of Mexico.",
        sustento: "Commercial fishing permit.",
      },
    ],
    status: {
      cards: [
        { especie: "Northern Laguna Madre and La Pesca", zona: "Tamaulipas" },
        { especie: "Laguna Madre", zona: "Tamaulipas" },
        { especie: "Estero El Tordo and Laguna San Andrés", zona: "Tamaulipas" },
        {
          especie: "Laguna La Mancha, Laguna Mandinga, northern and southern Alvarado lagoon system and Laguna Mezcalapa",
          zona: "Veracruz, Tabasco and Campeche",
        },
      ],
      estrategia: "Variable seasonal harvest rate, based on historical catches and nominal effort.",
      tacticas: [
        "Fishing effort control",
        "Minimum catch size",
      ],
    },
    recomendaciones: [
      { recomendacion: "Do not increase the number of commercial fishing permits.", avance: "No information" },
      {
        recomendacion: "Reduce and spread fishing effort across harvest areas, and keep permit holders informed and trained.",
        avance: "No information",
      },
      {
        recomendacion: "Develop aquaculture research for all species, given the environmental changes in lagoon systems, promoting restocking with hatchery seed.",
        avance: "No information",
      },
      { recomendacion: "Promote the sanitary classification and certification of clam harvest areas.", avance: "No information" },
      {
        recomendacion: "Work continuously with state authorities toward controlled management of the resource and constant enforcement.",
        avance: "No information",
      },
      {
        recomendacion: "Do not allow fishing effort on any of the listed species in the core zones of Protected Natural Areas.",
        avance: "No information",
      },
      {
        recomendacion: "State in commercial clam fishing permits that catching the black clam (Polymesoda caroliniana) and the flat tree oyster (Isognomon alatus) is prohibited, as both are listed at risk in NOM-059-SEMARNAT-2010.",
        avance: "No information",
      },
    ],
  },
}

export default ficha
