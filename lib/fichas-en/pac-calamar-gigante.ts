import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Jumbo squid",
  zona: "Pacific coast",
  descripcion: "Short-lived nektonic cephalopod caught with squid jigs and lights in the Gulf of California and off the west coast of Baja California",
  ficha: {
    generalidades: {
      descripcion: [
        "The jumbo squid (Dosidicus gigas) is nektonic and forms schools of uniform size made up of dozens of individuals near the coast; it is iteroparous and lives up to two years.",
        "It is found throughout the Mexican Pacific. The main fishing grounds lie in an area bounded by 22 and 28° N and 109 and 114° W, all year round, concentrating off Baja California Sur in spring and summer and off Sonora in autumn and winter.",
      ],
      embarcaciones:
        "The fishery takes place in marine waters under federal jurisdiction in northwestern Mexico, including the Gulf of California and the west coast of the Baja California Peninsula. Large vessels of more than 10 gross registered tonnes are used: vessels fishing by hand carry at most 10 jigs, and those with automatic squid-jigging machines may carry at most six machines with no more than 24 jigs per line. Small boats with outboard engines are also used, with up to three fishers and one jig per fisher operating at the same time. Both types of vessel have lights fitted to attract the squid. There is no recreational fishery.",
      especiesObjetivo: [{ nombre: "Jumbo squid" }],
    },
    indicadores: {
      datosDestacados: [
        "Jumbo squid abundance is highly variable and responds strongly to large-scale events such as El Niño and La Niña.",
        "At its peak (1995–2014) the fishery generated about 8,500 direct jobs a month in harvesting, plus 3,000–3,500 in processing.",
        "Industrial processing capacity reached about 300,000 tonnes of raw material a year (fresh weight) across BCS, Sonora, Baja California and Sinaloa.",
        "The mantle is the main part used industrially; most of the added value was generated in importing countries, mainly Japan, Korea and Spain.",
        "In recent years squid have tended not to attack the jigs, and the population has consisted of small individuals that reproduce at smaller sizes.",
      ],
      capturaPorEstado: [
        {
          titulo: "Jumbo squid catch by state, 1974–2020 (thousand tonnes)",
          nota: "Series read from figure 1 of the National Fisheries Chart; annual values are approximate.",
          series: [{ estado: "Total" }, null, null, null, null],
        },
      ],
    },
    ambiente: [
      "The jumbo squid is a migratory and highly variable resource whose abundance, distribution and availability respond strongly to large-scale environmental variability such as El Niño and La Niña. Faced with this variability, the species can change its life tactics: in recent years squid have tended not to attack the jigs, so the traditional gear and method become inefficient even when the resource is present. Its size structure has also changed, with a population of small individuals reproducing at smaller sizes.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      {
        instrumento: "2. Fishery Management Plan",
        disposicion: "Agreement publishing the Fishery Management Plan for Jumbo Squid (Dosidicus gigas).",
        sustento: "DOF: 14/07/2014.",
      },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permit for jumbo squid.",
        sustento: "Technical opinion of INAPESCA.",
      },
      { instrumento: "4. Minimum size", disposicion: "Not applicable." },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Lighting systems; squid jigs (10 to 24 for large vessels and at most 3 for small boats), hauled by squid-jigging machine or by hand.",
        sustento: "Section 4.6 of the Jumbo Squid Fishery Management Plan (DOF: 14/07/2014).",
      },
      { instrumento: "6. Closed season", disposicion: "Not applicable." },
      { instrumento: "7. Quota", disposicion: "Not applicable." },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Large vessel of more than 10 gross registered tonnes; vessels fishing by hand carry at most 10 jigs, and those with automatic squid-jigging machines at most six machines with no more than 24 jigs per line. Small boat with an outboard engine, with up to three fishers and one jig per fisher operating at the same time.",
        sustento: "Section 4.6 of the Jumbo Squid Fishery Management Plan (DOF: 14/07/2014).",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "250 large vessels and 2,000 small boats. Outside the Gulf of California, effort may be increased depending on availability and abundance in those areas.",
        sustento: "Technical opinion of INAPESCA.",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction of the central Gulf of California and the west coast of the Baja California Peninsula. The fleet must observe the rules and guidelines of the management programs of the Pacific Islands of the Baja California Peninsula, El Vizcaíno and Bahía de los Ángeles, Canales de Ballenas y de Salsipuedes Biosphere Reserves, and of the San Lorenzo Archipelago Marine Zone National Park.",
        sustento: "Section 4.11, paragraphs C and E, of NOM-014-SAG/PESC-2015 (DOF: 07/12/2016).",
      },
    ],
    status: {
      cards: [
        { especie: "Jumbo squid (Dosidicus gigas)", zona: "Gulf of California" },
        { especie: "Jumbo squid (Dosidicus gigas)", zona: "West coast of the Baja California Peninsula" },
      ],
      estrategia: "Proportional escapement of 40%.",
      tacticas: [
        "Fishing effort control (commercial fishing permits)",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "Do not increase fishing effort in the Gulf of California; existing permits may only be extended as provided in the General Law of Sustainable Fisheries and Aquaculture.",
        avance: "No information",
      },
      {
        recomendacion: "Use the resource according to its availability and abundance outside the Gulf of California, always backed by a technical opinion from INAPESCA on biological availability and on whether granting new fishing permits is technically feasible.",
        avance: "No information",
      },
      {
        recomendacion: "Set up a data collection system so that INAPESCA receives timely information from producers for fishery management.",
        avance: "No information",
      },
      {
        recomendacion: "Implement the management and research proposals in the Jumbo Squid Fishery Management Plan (DOF: 14/07/2014).",
        avance: "No information",
      },
    ],
  },
}

export default ficha
