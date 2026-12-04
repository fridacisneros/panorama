import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Pacific calico scallop",
  zona: "Pacific coast",
  captura: "1,200 tonnes",
  descripcion: "Bivalve mollusk (scallop) of sandy and muddy bottoms in northwestern Mexico, harvested by diving",
  ficha: {
    generalidades: {
      descripcion: [
        "The Pacific calico scallop ranges from Isla de Cedros, Baja California, on the Pacific coast, and throughout the Gulf of California to Paita, Peru. It has a hard, oblique and very convex shell, medium to large, slightly longer than high, up to 90 millimeters tall. Its color varies, with concentric patches of white, gray, orange, reddish brown or violet. It lives on sandy and muddy bottoms, from a few meters to 180 meters deep.",
        "It is harvested in northwestern Mexico, mainly in Baja California, Baja California Sur and Sonora. On the west coast of Baja California it is caught in Laguna Manuela and Estero San José. In Baja California Sur, the main commercial areas are the Bahía Magdalena-Almejas complex and Puerto Adolfo López Mateos. In Sonora it is harvested from Puerto Lobos to Bahía Adair.",
      ],
      embarcaciones:
        "Small fiberglass boats with outboard engines and «hookah» surface-supplied diving gear with a compressor are used. Each boat carries up to three fishers (diver, line tender and boat operator). Scallops are harvested by hand and collected in a mesh bag called a «jaba».",
      especiesObjetivo: [{ nombre: "Pacific calico scallop" }],
    },
    indicadores: {
      capturaPorEstado: [
        {
          titulo: "Pacific calico scallop catch by state, 1978–2020 (CONAPESCA)",
          nota: "Series read from figure 1 of the 2023 National Fisheries Chart (calico scallop catch in Baja California, Baja California Sur and Sonora, 1978-2020, CONAPESCA); annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "Unusually cold periods in the biological activity centers of Bahía Magdalena favor increases in calico scallop populations, as they help seagrass beds grow, where the larvae settle. The rise in sea surface temperature and the weakening of the California Current recorded in 2015 and 2016 affected the recruitment, survival and growth of calico scallops in Bahía Magdalena, Baja California Sur.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "NOM-004-SAG/PESC-2015, Specifications for the use of the Pacific calico scallop (Argopecten circularis) in waters under federal jurisdiction of Mexico.",
        sustento: "DOF: 06/10/2015.",
      },
      { instrumento: "2. Fishery Management Plan" },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permit for Pacific calico scallop.",
        sustento: "Section 4.3 of NOM-004-SAG/PESC-2015 (DOF: 06/10/2015). Technical opinion of INAPESCA. Article 36, Section III of the LGPAS (DOF: 19/01/2023).",
      },
      {
        instrumento: "4. Minimum size",
        disposicion: "Within lagoon areas (Manuela, Guerrero Negro or Estero San José, Ojo de Liebre and San Ignacio lagoons, the channels and estuaries of Puerto Adolfo López Mateos and the Ensenada de La Paz): 56 millimeters along the shell's longest diameter. In waters under federal jurisdiction of Baja California and Baja California Sur other than those: 60 millimeters along the shell's longest diameter.",
        sustento: "Sections 4.2.1 and 4.2.2 of NOM-004-SAG/PESC-2015 (DOF: 06/10/2015).",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Hand harvesting with a mesh bag called a «jaba» and «hookah» surface-supplied diving from a small boat.",
        sustento: "Section 4.4.2 of NOM-004-SAG/PESC-2015 (DOF: 06/10/2015).",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "Seasonal closure from December 15 to March 31 every year in marine waters under federal jurisdiction of Baja California and Baja California Sur.",
        sustento: "Notice establishing closed seasons and areas for fishing different species of aquatic fauna in waters under federal jurisdiction (DOF: 16/03/1994).",
      },
      {
        instrumento: "7. Quota",
        disposicion: "Variable catch quota by zone, based on 60% of the population above the minimum catch size.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boat with an outboard engine, fitted with an air compressor and «hookah» diving gear, and up to three fishers (diver, line tender and boat operator).",
        sustento: "Section 4.4.1 of NOM-004-SAG/PESC-2015 (DOF: 06/10/2015). Article 4, Section XVII of the LGPAS (DOF: 19/01/2023).",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Baja California: 9 boats. Baja California Sur: 376 boats. Sonora: 89 boats.",
        sustento: "Registers of Commercial Fishing Permits and Concessions authorized and recorded in the Fisheries Administration System in December 2021.",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction and lagoon systems of Baja California Sur, Baja California and Sonora, as set out in commercial fishing permits, observing the guidelines of the Management Programs of Protected Natural Areas and the Fishery Refuge Zones published in the DOF.",
        sustento: "Commercial fishing permits. Protected Natural Area and Fishery Refuge Zone declaration decrees.",
      },
    ],
    status: {
      cards: [
        {
          especie: "Pacific calico scallop (Argopecten ventricosus)",
          zona: "Bahía Concepción, Laguna San Ignacio and Laguna Ojo de Liebre (Baja California Sur)",
        },
        {
          especie: "Pacific calico scallop (Argopecten ventricosus)",
          zona: "Estero San José and Laguna Manuela (Baja California)",
        },
        {
          especie: "Pacific calico scallop (Argopecten ventricosus)",
          zona: "Bahía Magdalena, Bahía Almejas and the estuaries next to López Mateos (Baja California Sur)",
        },
        {
          especie: "Pacific calico scallop (Argopecten ventricosus)",
          zona: "Sonora and the rest of Baja California and Baja California Sur",
        },
      ],
      estrategia: "Catch quota and harvest rate.",
      tacticas: [
        "Fishing effort control",
        "Minimum catch size",
        "Spawning closure",
        "Fishery refuge zone",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "Under the LGPAS and NOM-004-SAG/PESC-2015, do not increase fishing effort in lagoon systems and fishing areas that are Maximally Sustainably Fished in Baja California and Baja California Sur.",
        avance: "No information",
      },
      {
        recomendacion: "In areas with Undetermined status, the number of boats will be set according to the availability of the resource in each area, after an assessment and opinion by INAPESCA, considering the profitability and management criteria set by the fisheries authority.",
        avance: "No information",
      },
      {
        recomendacion: "Quotas for users who already hold a commercial fishing permit will be allocated as follows: (a) submit a quota request to CONAPESCA, preferably three months before the season opens, after which INAPESCA will communicate the work program for the assessment study and the logistical support needed; and (b) once the assessment is done, INAPESCA will issue the corresponding technical assessment.",
        avance: "No information",
      },
      {
        recomendacion: "For commercial fishing permit applications in new areas with Undetermined status, INAPESCA —with the applicants' support— will carry out a survey to locate the beds and estimate a preliminary quota; the technical assessment with the total quota will be issued after the population assessment.",
        avance: "No information",
      },
      { recomendacion: "In areas with Depleted status, implement strategies to rebuild their populations.", avance: "No information" },
      {
        recomendacion: "Implement zoning and management programs by lagoon system and/or defined areas, in accordance with the LGPAS and NOM-004-SAG/PESC-2015.",
        avance: "No information",
      },
      {
        recomendacion: "Implement a fishery monitoring program through truthful and reliable completion of fishing logbooks, under the LGPAS and NOM-004-SAG/PESC-2015.",
        avance: "No information",
      },
      {
        recomendacion: "To ensure divers' safety, limit diving to depths of less than 30 meters, as set in NOM-014-SAG/PESC-2015 (section 4.11, paragraph e).",
        avance: "No information",
      },
    ],
  },
}

export default ficha
