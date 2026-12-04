import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Gulf of Mexico striped and white mullet",
  zona: "Tamaulipas and Veracruz",
  captura: "8,872 tonnes",
  descripcion: "Striped and white mullet caught with gillnets in Laguna Madre and Tamiahua lagoon; the roe («hueva») is the most valuable product on the market",
  ficha: {
    generalidades: {
      descripcion: [
        "In the Gulf of Mexico the striped mullet (Mugil cephalus) fishery ranks fifteenth in Mexico's fisheries production and twentieth by economic value. The white mullet (Mugil curema) fishery ranks 37th by production and 46th by value. Both species are of great interest to the people living along the lagoons, rivers and estuaries of the Tamaulipas and Veracruz coasts, mainly because of the strong demand for striped and white mullet roe, which fetches a higher price on the market.",
        "Laguna Madre (Texas and Tamaulipas) is the largest hypersaline water body in the world. It stretches along 445 kilometers of coastline, from Corpus Christi Bay, Texas, in the north, to the Soto la Marina river, Tamaulipas, in the south. The Río Bravo delta, which covers about 75 kilometers of coastline, splits Laguna Madre in two: the Texas Laguna Madre to the north and the Tamaulipas Laguna Madre to the south.",
        "Tamaulipas is the largest striped mullet producer in the Gulf of Mexico: until 2014 Laguna Madre contributed about 90% of its catch, and in recent years an average of 76%; next in importance are the Morales and San Andrés lagoons and nearby rivers such as the Soto la Marina, Carrizales, Tigre and Barberena. Laguna Madre lies between 23° and 25° North and 97° and 98° West, borders the municipalities of Matamoros, San Fernando and Soto la Marina, and is the largest coastal lagoon in Mexico, at 5,854 square kilometers (about 200,000 hectares), with a 200-kilometer frontage on the Gulf.",
        "Veracruz is the largest white mullet producer in the Gulf of Mexico, with Tamiahua lagoon contributing about 70%, followed by the Alvarado and Cetmaco lagoons. Tamiahua lagoon, covering 88,000 hectares, is in the north of the state, between 22°06' and 21°18' North and 97°23' and 97°46' West; it is bounded to the north by the Pánuco river through the Chijol canal and the Pueblo Viejo lagoon, to the south by the Tuxpan river, to the east by the sandy island barrier known as Cabo Rojo and to the west by a broad area of cattle pasture and farmland. It has two inlets: Boca de Corazones in the south and Boca de Tampachiche in the north. It is elongated, 77 kilometers long, with its main axis running northeast-southeast and a maximum width of 22 kilometers.",
      ],
      embarcaciones:
        "Small fiberglass panga-type boats are used, 22 feet long (6.6 meters), 5 feet wide and 2 feet deep, with outboard engines of 45 to 55 horsepower.",
      artesPesca:
        "Monofilament gillnets are worked from the boat, 450 to 1,650 meters long in total, with 4-inch mesh for striped mullet and 3-inch mesh for white mullet, as set in NOM-016-SAG/PESC-2014. These nets sometimes combine sections of different mesh sizes and twine thicknesses.",
      especiesObjetivo: [{ nombre: "Striped mullet" }, { nombre: "White mullet" }],
      especiesAsociadas: [
        { nombre: "Spotted seatrout" },
        { nombre: "Sand seatrout" },
        { nombre: "Red drum" },
        { nombre: "Spot" },
        { nombre: "Atlantic croaker" },
        { nombre: "Black drum" },
        { nombre: "Sheepshead" },
        { nombre: "Fringed flounder (white mojarra)" },
        { nombre: "Striped mojarra" },
        { nombre: "Silver jenny" },
        { nombre: "Barred grunt" },
        { nombre: "Common snook" },
        { nombre: "Fat snook" },
        { nombre: "Spinycheek sleeper" },
        { nombre: "Southern kingfish" },
      ],
    },
    indicadores: {
      datosDestacados: [
        "68% of the striped mullet catch in the Gulf of Mexico comes from Tamaulipas.",
        "Veracruz is the top white mullet producer in the Gulf of Mexico, with 94%; Tamiahua lagoon has contributed an average of 63% of that catch.",
        "Striped mullet first spawn at about three years old, at an average size of 26 centimeters for males and 30 centimeters for females; this is the most heavily fished age in Laguna Madre.",
        "In Laguna Madre, fish caught with 101-millimeter (4-inch) mesh nets are over 38 centimeters and give the highest economic return during the spawning period, because of the price the roe fetches on the market.",
        "White mullet first spawn at about three years old, at an average size of 23 centimeters for females and 25 for males; on average, 35% of the catch is below the size recommended in the standard.",
      ],
      capturaPorEstado: [
        {
          titulo: "Striped mullet catch in Tamaulipas and Veracruz, 1980–2019 (Statistical Yearbooks)",
          nota: "Series read from figure 1 of the National Fisheries Chart; annual values are approximate.",
        },
        {
          titulo: "Striped mullet catch in Tabasco, Campeche, Yucatán and Quintana Roo, 1980–2019 (Statistical Yearbooks)",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
        },
        {
          titulo: "White mullet catch in Veracruz, Tamaulipas and Campeche, 1980–2019 (Statistical Yearbooks)",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "Climate change has affected fishery resources, disrupting the timing of some biological processes, such as in marine and freshwater food webs. It has also brought extreme events —floods, droughts, storms— that upset the stability of resources, with unpredictable consequences for fisheries production. Temperate-water species have been shifting poleward, with resulting changes in the size and productivity of their habitats; depending on region and latitude, this will have both positive and negative effects on fisheries and aquaculture. The impact on fisheries is not due to climate alone: it is one more factor added to those already affecting the activity.",
      "Studies are therefore needed to measure and understand the negative effects, so that decisions can be made with an ecosystem approach, the legal framework can be improved to address this, and communities can take part in adaptation measures, since physical changes will affect aquatic resources, ecosystems and people. Priority should be given to helping people adapt to the problems foreseen in fisheries and aquaculture.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)", disposicion: "For both resources, NOM-016-SAG/PESC-2014.", sustento: "DOF: 29/07/2015." },
      {
        instrumento: "2. Fishery Management Plan",
        disposicion: "Fishery Management Plan for striped mullet (Mugil cephalus) and white mullet (Mugil curema) off the coasts of Tamaulipas and Veracruz.",
        sustento: "DOF: 31/03/2014.",
      },
      { instrumento: "3. Type of access", disposicion: "Commercial fishing permit for marine finfish.", sustento: "CONAPESCA." },
      {
        instrumento: "4. Minimum size",
        disposicion: "30 centimeters for Mugil cephalus and 26 centimeters for Mugil curema.",
        sustento: "Section 4.2.2 of NOM-016-SAG/PESC-2014.",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Gillnet with a mesh of at least 102 millimeters (4 inches) for striped mullet and at least 76 millimeters (3 inches) for white mullet.",
        sustento: "Section 4.3.2 of NOM-016-SAG/PESC-2014.",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "Joint closure agreement for both resources, from December 1 to 31 and from February 1 to 28 every year. Amendment to the closure agreement specifically for Laguna Madre, Tamaulipas, which applies in addition to the above, from September 1 to November 10.",
        sustento: "DOF: 16/10/2015.",
      },
      { instrumento: "7. Quota", disposicion: "Not applicable." },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boats with outboard engines of up to 75 horsepower.",
        sustento: "Section 4.4 of NOM-016-SAG/PESC-2014.",
      },
      { instrumento: "9. Current authorized effort", disposicion: "2,491 permits and 9,448 boats.", sustento: "CONAPESCA." },
      { instrumento: "10. Fishing area", disposicion: "Not applicable." },
    ],
    status: {
      cards: [
        { especie: "Striped mullet (Mugil cephalus)", zona: "Tamaulipas" },
        { especie: "Striped mullet (Mugil cephalus)", zona: "Veracruz" },
        { especie: "White mullet (Mugil curema)", zona: "Veracruz" },
        { especie: "White mullet (Mugil curema)", zona: "Tamaulipas" },
      ],
      estrategia: "In Laguna Madre, the striped mullet (M. cephalus) catch should be kept at around 3,000 tonnes, in line with the limit reference point. For both resources, keep the same management scheme based on closed seasons, mesh size and minimum catch size, and design recovery strategies through analyses and assessments in each annual fishing season, mainly for the state of Veracruz.",
      tacticas: [
        "Joint closure for both resources",
        "Minimum mesh size by species",
        "Minimum catch size",
        "Research: carry out the biological and fisheries studies proposed in the action lines of the Fishery Management Plan for striped and white mullet in Tamaulipas and Veracruz, to help conserve and recover the populations of both resources",
      ],
    },
    recomendaciones: [
      { recomendacion: "Do not increase fishing effort.", avance: "No information" },
      {
        recomendacion: "For both species, in the states where they are maximally sustainably fished, keep catches below maximum sustainable yield; where they are overfished, reduce effort as much as possible.",
        avance: "No information",
      },
    ],
  },
}

export default ficha
