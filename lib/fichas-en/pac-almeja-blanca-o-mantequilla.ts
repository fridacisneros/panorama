import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Ponderous dosinia (white or butter clam)",
  zona: "Pacific coast",
  captura: "290 tonnes",
  descripcion: "Clam of fine sand and sandy-silt bottoms in northwestern Mexico, harvested by hookah diving",
  ficha: {
    generalidades: {
      descripcion: [
        "The white or butter clam (Dosinia ponderosa) ranges from Laguna Ojo de Liebre, Baja California Sur, Mexico, to the coast of Peru. Its valves are flattened, compressed and round, white inside and out, with concentric bands of different shades. It is a facultative suspension feeder that prefers fine sand, sandy-silt and coarse silt bottoms. In the Mexican Pacific, shell lengths range from 1.8 to 13 centimeters. They are mainly gonochoric, and five stages of gonad development have been described: undifferentiated/resting, developing, mature, spawning and post-spawning. The spawning period varies by area, but continuous reproduction with spawning throughout the year has been reported, most intense from April to June and from September to November.",
        "In Mexico, the fishing grounds include marine waters under federal jurisdiction and lagoon systems of the Gulf of California, including the west coast of the Baja California Peninsula. It is harvested mainly off Baja California (south of San Felipe, Puertecitos and Bahía San Luis Gonzaga), Baja California Sur (Bahía de La Paz and Bahía Magdalena), Sonora (Puerto Peñasco, Desemboque de Caborca, Puerto Libertad, Guaymas, Ciudad Obregón, Yavaros, Huatabampo and Agiabampo) and Sinaloa (Bahía de Altata-Ensenada del Pabellón).",
      ],
      embarcaciones:
        "The fishing unit for white clam consists of small fiberglass boats with outboard engines and «hookah» surface-supplied diving gear with a compressor. Each boat carries up to three fishers (diver, line tender and boat operator). Clams are harvested by hand, sometimes using a small hook to move the sand, and collected in a mesh bag called a «jaba».",
      especiesObjetivo: [{ nombre: "Ponderous dosinia (white, butter or plate clam)" }],
    },
    indicadores: {
      indicadoresClave: [
        { etiqueta: "White clam size", unidad: "cm shell length" },
        { etiqueta: "Sonora's share", unidad: "of the total volume harvested" },
      ],
      capturaPorEstado: [
        {
          titulo: "White clam catch by state, 2000–2020 (CONAPESCA)",
          nota: "Series read from figure 1 of the 2023 National Fisheries Chart (white clam catch in Baja California, Baja California Sur, Sonora and Sinaloa, 2000-2020, CONAPESCA); annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "Temperature and food availability are the main factors controlling several biological processes in the white clam. In particular, spawning has been reported to intensify in warm sea temperatures and to decrease slightly in the coldest months. Other factors, such as environmental quality in terms of pollution, harm the white clam's physiological condition.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      { instrumento: "2. Fishery Management Plan" },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permit for white or butter clam.",
        sustento: "Technical opinion of INAPESCA. Article 36, Section III of the LGPAS (DOF: 19/01/2023).",
      },
      { instrumento: "4. Minimum size", disposicion: "80 millimeters shell length.", sustento: "Technical assessment of INAPESCA." },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Hand harvesting with a hook, a mesh bag called a «jaba» and «hookah» surface-supplied diving, from a small boat.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "6. Closed season" },
      {
        instrumento: "7. Quota",
        disposicion: "Biennial catch quota by zone, of up to 30% of the population above the minimum catch size.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boat with an outboard engine and a maximum overall length of 10.5 meters, fitted with an air compressor and «hookah» diving gear, and up to three fishers (diver, line tender and boat operator).",
        sustento: "Technical assessment of INAPESCA. Article 4, Section XVII of the LGPAS (DOF: 19/01/2023).",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Baja California: 15 boats. Baja California Sur: 25 boats. Sonora: 67 boats. Sinaloa: 2 boats.",
        sustento: "Registers of Commercial Fishing Permits and Concessions authorized and recorded in the Fisheries Administration System in December 2021.",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction and lagoon systems of Baja California, Baja California Sur and Sonora, as set out in commercial fishing permits, observing the guidelines of the Management Programs of Protected Natural Areas and the Fishery Refuge Zones published in the DOF.",
        sustento: "Commercial fishing permit. Protected Natural Area and Fishery Refuge Zone declaration decrees.",
      },
    ],
    status: {
      cards: [
        { especie: "Ponderous dosinia (Dosinia ponderosa)", zona: "Sonora" },
        { especie: "Ponderous dosinia (Dosinia ponderosa)", zona: "Baja California and Baja California Sur" },
      ],
      estrategia: "Harvest rate that keeps the population maximally sustainably fished.",
      tacticas: [
        "Catch quota",
        "Fishing effort control",
        "Minimum catch size",
        "Bed rotation",
        "Spawning closure",
        "Fishery refuge zone",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "As provided in the LGPAS and the applicable regulations, do not increase fishing effort in Sonora.",
        avance: "No information",
      },
      {
        recomendacion: "In areas with Undetermined status, fishing effort will be set according to the availability of the resource in each area, after an assessment and opinion by INAPESCA, considering the profitability and resource management criteria set by the fisheries authority.",
        avance: "No information",
      },
      {
        recomendacion: "For commercial fishing permit applications in new areas with Undetermined status, INAPESCA —with the applicants' support— will carry out a survey to locate the beds and estimate a preliminary quota. The technical assessment recommending the total quota will be issued once the population assessment is done, using the information available from the fishery monitoring program.",
        avance: "No information",
      },
      {
        recomendacion: "Quotas for users who already hold a commercial fishing permit will be allocated through a request to CONAPESCA (preferably three months before the season opens), after which INAPESCA will set the assessment work program and issue the corresponding technical assessment.",
        avance: "No information",
      },
      {
        recomendacion: "If INAPESCA studies find a population to be Depleted, INAPESCA will issue a technical opinion with recommendations and strategies for its recovery.",
        avance: "No information",
      },
      { recomendacion: "Set seasonal closures to protect the spawning period in all fishing areas.", avance: "No information" },
      { recomendacion: "Prepare and publish the Official Mexican Standard to regulate the use of the resource.", avance: "No information" },
      {
        recomendacion: "Implement zoning and management programs by lagoon system and/or defined areas, as provided in the LGPAS and the applicable regulations.",
        avance: "No information",
      },
      {
        recomendacion: "Implement a fishery monitoring program through truthful and reliable completion of fishing logbooks, as provided in the LGPAS and the applicable regulations.",
        avance: "No information",
      },
      {
        recomendacion: "To ensure divers' safety, limit diving to depths of less than 30 meters, as set in NOM-014-SAG/PESC-2015, section 4.11, paragraph e.",
        avance: "No information",
      },
    ],
  },
}

export default ficha
