import type { TraduccionEspecie } from "@/lib/especies-data.en"

// Fauna asociada: los filos se dejan en latín; sólo se traduce la nota de valor comercial.
const filos = (lista: string): { nombre: string }[] =>
  lista.split(",").map((f) => ({ nombre: f === "C*" ? "Chordata (commercial value)" : f }))

const ficha: TraduccionEspecie = {
  nombre: "Caribbean holopelagic sargassum",
  zona: "Mexican Caribbean",
  captura: "945,000 tonnes (proposed annual harvest)",
  descripcion: "Floating brown macroalga that washes up in huge amounts on the Mexican Caribbean coast; a resource with potential uses in fertilizers, biofuels, bioplastics and biomaterials",
  ficha: {
    generalidades: {
      descripcion: [
        "Sargassum (genus Sargassum) is a marine macroalga in the group of brown algae; it has the most complex morphology in the group and lives in tropical, subtropical and temperate seas worldwide. The body of the alga (thallus) is shrub-like and made up of structures such as the cauloid, the axes of the thallus; the phylloid, the leaf- or blade-like part attached to the axes; and the vesicle, also called pneumatocyst or aerocyst, an air-filled sphere that keeps the thallus afloat. The most common forms of holopelagic Sargassum found in the Atlantic are: Sargassum natans I, with characteristic spine-like appendages on the vesicles; Sargassum fluitans III, with characteristic thorns on the axis; and S. natans VIII, with neither spiny appendages nor thorns.",
        "358 taxonomically accepted sargassum species names are recognized, with different reproductive pathways (sexual and asexual) and lifestyles: benthic species (attached to the seabed) and holopelagic species (free-floating). The Atlantic Ocean has more than 60 benthic species and two holopelagic ones —Sargassum natans and S. fluitans—, both documented in Mexico, with three morphotypes or ecotypes recorded for the Mexican region. Holopelagic species reproduce vegetatively by growth and fragmentation; because their nitrogen and phosphorus needs are minimal, they find room to grow in slightly enriched waters in frontal zones or river plumes. Under optimal light, temperature and salinity, these species can grow much faster, doubling their biomass in 9 to 20 days.",
        "Traditionally, the main sources of holopelagic sargassum in the Atlantic were the Sargasso Sea and the Gulf of Mexico. However, its distribution and abundance have changed with the formation of the «Great Atlantic Sargassum Belt» (GASB), a recently developed source farther south, in the North Equatorial Recirculation Region (NERR), between Brazil and West Africa. Since then, large amounts of holopelagic sargassum have been reported in the central Atlantic and the Caribbean Sea. Naturally, sargassum forms surface aggregations known as neustonic rafts, roughly circular (patches) or in long lines (windrows), which can reach tens of meters wide —up to 50 meters, covering 2,000 square meters— and be surrounded by open ocean. These rafts travel with ocean currents, also driven by surface winds, and can pile up along persistent surface convergence zones. In the open sea, large accumulations of holopelagic sargassum form a unique and irreplaceable marine ecosystem that helps fix carbon and absorb heavy metals, and provides shelter, anchorage, food and migration routes for many marine species. For this reason, it is recommended that the resource be harvested following the technical guidelines set by the Mexican authority, using a sargassum vessel fitted with attachments to remove organisms.",
        "Small amounts of sargassum washing up on the mainland and island coasts help prevent coastal erosion and provide nutrients for dune vegetation. On the other hand, the large existing biomass of holopelagic sargassum is considered a potentially exploitable natural resource, usable as raw material for animal feed supplements, fertilizers, biofuels, bioplastics, bioremediation agents and water treatment purifiers, fibers and dyes for the textile and footwear industries, and biomaterials for making bricks, among others.",
      ],
      embarcaciones:
        "Sargassum vessel fitted with a sargassum collection system. The Ocean Sargassum Vessel designed by the Mexican Navy (SEMAR), named ARM Natans BSO-101, is 43.80 meters long, 9.44 meters wide and has a maximum draft of 3.56 meters, with a collection capacity of 250 tonnes of sargassum; it can stay at sea for up to five days.",
      artesPesca: "Sargassum collection system made up of machinery and collection belts installed on the sargassum vessel.",
      especiesObjetivo: [{ nombre: "Sargassum" }, { nombre: "Sargassum" }, { nombre: "Sargassum" }],
      especiesAsociadas: [
        ...filos("Annelida"),
        ...filos(Array(22).fill("Arthropoda").join(",")),
        ...filos("Chaetognatha,Chordata,C*,C*,C*,C*,Chordata,Chordata,C*,C*,C*,C*,Chordata,Chordata,Chordata,C*,Chordata,Chordata,Chordata,C*"),
        ...filos("Mollusca,Mollusca,Mollusca,Nematoda,Nemertea,Platyhelminthes"),
      ],
    },
    indicadores: {
      datosDestacados: [
        "Estimates of the total holopelagic sargassum biomass in the Mexican Caribbean —the sargassum that reaches the beaches— ranged from 13,207.9 to 63,252.7 tonnes in 2018-2024.",
        "Biomass peaked in 2022 at 63,252.7 tonnes, followed by 2018 with 54,197.5 and 2019 with 50,935.8. The lowest values were in 2023 and 2024, with 28,441.2 and 13,207.9 tonnes respectively.",
        "Biomass behaves differently each year, with lows and highs in different months: in 2018 the highest biomass occurred between July and August, and in 2022 between April and May. Overall, biomass is highest between April and August.",
        "Volumes of floating sargassum detected in Landsat satellite images (average wet volume, km³): 4,021 in 2016; 1,871 in 2017; 19,063 in 2018; 14,207 in 2019 and 48,834 in 2020. The average annual dry volume is 402, 187, 1,906, 1,421 and 4,883 km³, respectively.",
      ],
      capturaPorEstado: [
        {
          titulo: "Estimated biomass of holopelagic sargassum reaching the Mexican Caribbean, 2018–2024",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
          series: [{ estado: "Mexican Caribbean" }],
        },
      ],
    },
    ambiente: [
      "The causes and origin of these influxes are multifaceted and complex. They include rising sea surface temperatures, nutrient inputs from multiple sources, the abnormal wind regimes of 2009 to 2010 in the east-central Atlantic, changes in upwelling patterns off northeast Africa and in the open ocean, changes in Saharan dust dispersal patterns, changes in the mixed layer linked to nutrient supply, or all of these together.",
      "The Mexican Caribbean coast is particularly prone to holopelagic sargassum influxes because the Yucatán Peninsula forms a frontal barrier to the westward transport driven by the Cayman Current and the winds.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      { instrumento: "2. Fishery Management Plan" },
      {
        instrumento: "3. Type of access",
        disposicion: "Development fishing permit.",
        sustento: "Article 24, Section III of the LGPAS (DOF: 01/04/2024). Regulations of the Fisheries Law, article 20 on development fishing and its guidelines, set out in Chapter III, articles 69 to 78 (DOF: 28/01/2004).",
      },
      { instrumento: "4. Minimum size" },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Ocean Sargassum Vessel designed by the Mexican Navy, named ARM Natans BSO-101, 43.80 meters long, 9.44 meters wide and with a maximum draft of 3.56 meters, with a collection capacity of 250 tonnes of sargassum; it can stay at sea for up to five days. It is fitted with a sargassum collection system made up of machinery and collection belts.",
        sustento: "Technical Sheet of the Ocean Sargassum Vessel (SEMAR, 01/04/2022).",
      },
      { instrumento: "6. Closed season" },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Sargassum vessel fitted with a sargassum collection system.",
        sustento: "Technical Sheet of the Ocean Sargassum Vessel (SEMAR, 01/04/2022).",
      },
      { instrumento: "9. Authorized nominal effort" },
      { instrumento: "10. Fishing area" },
    ],
    status: {
      cards: [
        { especie: "Holopelagic sargassum (Sargassum natans, S. fluitans)", zona: "Mexican Caribbean" },
      ],
      estrategia: "The estimated average annual volume of floating sargassum in the western Caribbean, based on high-resolution Landsat satellite images (30 × 30 kilometer pixels) from January 2016 to December 2020, is 29,835 km³/year, although it varies considerably between years and between months of the same year. The estimate assumes that floating sargassum is spread out and that its volume could shrink to a third when collected, equivalent to a collected wet volume of about 9,945 km³/year (9,945,000 tonnes); the collected wet sargassum is dried, which reduces it at a 10:1 ratio. Its status is therefore set, as a precaution, as underfished, and an annual harvest of 945 km³/year (945,000 tonnes) is proposed. The management strategy is a catch quota per fishing season.",
      tacticas: [
        "To be developed",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "Research and technological innovation: carry out scientific research and technological innovation to develop fishing gear and methods that achieve good catches while minimizing bycatch, and to regulate gear and methods properly. Carry out studies to estimate the biomass of the resource and set the corresponding reference points; given how variable sargassum arrivals are, biomass estimates should include risk and uncertainty analysis to propose scenarios.",
        avance: "No information",
      },
      {
        recomendacion: "Governance: develop and strengthen fisheries management of holopelagic sargassum in Mexican marine areas through regulations and fisheries policy and management instruments, such as technical assessments and the corresponding Fishery Management Plan. The governance process should be participatory, centered on producers and involving municipal, state and federal governments within their respective remits, with support from academia.",
        avance: "No information",
      },
      {
        recomendacion: "Management strategies and tactics: use the information from development fishing permits to set the catch quota for each fishing season. The efficiency and yield of the fishing unit need to be proposed and evaluated in order to define the nominal effort for controlling fishing effort.",
        avance: "No information",
      },
      {
        recomendacion: "Knowledge management: develop and implement the Integrated Coastal Zone Management (ICZM) approach using the information generated through development fishing permits.",
        avance: "No information",
      },
    ],
  },
}

export default ficha
