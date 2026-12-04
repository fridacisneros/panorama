import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { REC, SUSTENTO } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "Pacific oysters",
  zona: "Pacific coast",
  captura: "6,225 tonnes",
  descripcion: "Rock oyster and Cortez oyster (Crassostrea) collected by diving with a steel bar from intertidal rocks and Pacific lagoon systems",
  ficha: {
    generalidades: {
      descripcion: [
        "The rock oyster (Striostrea prismatica) has a heavy, thick, scaly shell, dark brown to reddish outside, with a bright metallic mother-of-pearl interior; it is oval and elongated lengthwise. The Cortez oyster (Crassostrea corteziensis) has a shell of variable shape, elongated-oval and taller than it is long.",
        "Oysters live both at sea and in coastal areas, on rocks exposed to waves in the intertidal zone, and in estuaries, river mouths or coastal lagoons. They are a commercially important resource regionally and nationally, both in fisheries and aquaculture, because of demand for human consumption, their high nutritional value and their status as a premium product. The fishery varies in production, fishing effort and specialization, as well as in the physiographic and climatic factors of each region.",
      ],
      embarcaciones:
        "Small fiberglass boats with a capacity of 1 to 2 tonnes are used, rowed or powered by outboard engines of 40 to 75 horsepower. Two or three fishers take part (one boat operator and two divers).",
      artesPesca:
        "Oysters are collected with a steel bar (50 centimeters long with one or two points) to pry them off the rocks, and put into inflatable tubes, sacks or mesh bags, by breath-hold or free diving with basic gear at depths of 2 to 8 meters.",
      especiesObjetivo: [{ nombre: "Rock oyster" }, { nombre: "Cortez oyster" }],
      especiesAsociadas: [
        { nombre: "Blue spiny lobster" },
        { nombre: "Green spiny lobster" },
        { nombre: "Hubbs' octopus" },
        { nombre: "Jewel box (callo margarita)" },
        { nombre: "Pacific thorny oyster" },
        { nombre: "Owl limpet" },
        { nombre: "Mangrove mussel" },
        { nombre: "Bicolor parrotfish" },
        { nombre: "Snappers" },
      ],
    },
    indicadores: {
      datosDestacados: [
        "Nayarit is by far the main Pacific oyster producer, with peaks of 5,150 tonnes in 2017 and 5,250 tonnes in 2020.",
        "Authorized nominal effort totals 487 boats, led by Sinaloa (138) and Guerrero (111).",
        "The rock oyster catch benefits from La Niña, when clear water and smaller waves improve diving yields.",
      ],
      capturaPorEstado: [
        {
          titulo: "Pacific oyster catch by state, 2000–2020 (CONAPESCA)",
          nota: "Series read from figure 1 of the National Fisheries Chart; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "The rock oyster catch off Nayarit, Jalisco, Michoacán and Guerrero has benefited from La Niña, as sea temperature stays stable, leading to higher survival and larval settlement on rocky substrate. Positive temperature anomalies favor earlier maturity in females, with more food available, while negative anomalies tend to delay development.",
      "Catches above the average rate are more likely when sea conditions are good for fishing, because waves are smaller and the water is clear, the conditions divers look for to get better yields. In contrast, in El Niño years bad weather from tropical storms and/or hurricanes prevails, reducing fishing days and activity.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      { instrumento: "2. Fishery Management Plan" },
      { instrumento: "3. Type of access", disposicion: "Commercial fishing permit for oyster.", sustento: SUSTENTO.opinion2023 },
      { instrumento: "4. Minimum size" },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Breath-hold or free diving with basic gear (fins, mask) and hand collection with a steel bar, 2 to 8 meters deep, using mesh bags or inflatable tubes holding 20 to 40 kilograms to store the catch.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "Cortez oyster (Crassostrea corteziensis): from July 15 to November 15 in the Gulf of California and the Pacific Ocean, except in waters south of Teacapán, Sinaloa (Teacapán-Agua Brava lagoon ecosystem), where it runs from July 15 to February 15 of the following year. Rock oyster (Striostrea prismatica): from June 1 to August 31 from Sinaloa to Chiapas, with specific periods and areas in Guerrero (Pie de la Cuesta to Playa Revolcadero, Acapulco Bay and Puerto Marqués).",
        sustento: "Agreements amending the notice of 16/03/1994 on closed seasons and areas: Cortez oyster (DOF: 29/11/2013) and rock oyster (DOF: 29/09/2015).",
      },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boat 7 to 8.5 meters long, with an outboard engine of 40 to 75 horsepower. Two or three fishers work on each boat (one boat operator and two divers). Oysters are collected with a steel bar (50 centimeters long with one or two points) to pry them off the rocks, and put into inflatable tubes, sacks or mesh bags.",
        sustento: SUSTENTO.dictamenArt4,
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Baja California Sur: 25 boats. Sinaloa: 138 boats. Nayarit: 89 boats. Jalisco: 45 boats. Colima: 9 boats. Michoacán: 38 boats. Guerrero: 111 boats. Oaxaca: 32 boats.",
        sustento: SUSTENTO.registro2021,
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction and lagoon systems of the Mexican Pacific states, as set out in commercial fishing permits, observing the guidelines of the Management Programs of Protected Natural Areas and the Fishery Refuge Zones published in the DOF.",
        sustento: "Commercial fishing permit, Protected Natural Area and Fishery Refuge Zone Declaration Decrees.",
      },
    ],
    status: {
      cards: [
        { especie: "Oysters (Crassostrea spp)", zona: "Nayarit, Michoacán and Guerrero" },
        { especie: "Oysters (Crassostrea spp)", zona: "Isla Magdalena (Baja California Sur) and Jalisco" },
        {
          especie: "Oysters (Crassostrea spp)",
          zona: "Baja California, rest of Baja California Sur, Sinaloa and Colima",
        },
      ],
      estrategia: "Harvest rate that keeps the populations maximally sustainably fished.",
      tacticas: [
        "Fishing effort control",
        "Minimum catch size",
        "Spawning closure",
        "Fishery refuge zone",
        "Catch quota",
        "Bed rotation",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "As provided in the LGPAS and the applicable regulations, do not increase the fishing effort already applied to oyster populations that are Maximally Sustainably Fished in Nayarit, Michoacán and Guerrero.",
        avance: "No information",
      },
      {
        recomendacion: "In areas with Undetermined status, the number of boats will be set according to the availability of the resource in each area, after an assessment and opinion by INAPESCA, considering the profitability and resource management criteria set by the Fisheries Authority.",
        avance: "No information",
      },
      {
        recomendacion: "In areas with Development Potential status, new permits will be decided according to the results of INAPESCA's studies and technical opinions.",
        avance: "No information",
      },
      REC.nom,
      REC.ordenamiento,
      { recomendacion: "Set up a bed rotation program.", avance: "No information" },
      {
        recomendacion: "Set daily catch quotas per fisher and fishing days per week, under a co-management and shared-responsibility scheme with the organizations and fishers of each zone, region or bed.",
        avance: "No information",
      },
      REC.bitacoras,
      REC.buceo30,
    ],
  },
}

export default ficha
