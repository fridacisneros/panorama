// Textos que la CNP repite en muchas fichas, traducidos una sola vez. No es una
// ficha: el índice ignora los archivos que empiezan con "_".

const r = (recomendacion: string) => ({ recomendacion, avance: "No information" })

// Recomendaciones de las fichas de recursos bentónicos del Pacífico (almejas,
// caracoles, callo de hacha…), en el orden en que suelen aparecer.
export const REC = {
  indeterminado: r(
    "In areas with Undetermined status, fishing effort will be set according to the availability of the resource in each area, after an assessment and opinion by INAPESCA, considering the profitability and resource management criteria set by the fisheries authority.",
  ),
  cuotas: r(
    "Quotas for users who already hold a commercial fishing permit will be allocated through a request to CONAPESCA (preferably three months before the season opens), after which INAPESCA will set the assessment work program and issue the corresponding technical assessment.",
  ),
  nuevasZonas: r(
    "For commercial fishing permit applications in new areas with Undetermined status, INAPESCA —with the applicants' support— will carry out a survey to locate the beds and estimate a preliminary quota; the technical assessment with the total quota will be issued after the population assessment.",
  ),
  deteriorada: r(
    "If INAPESCA studies find a population to be Depleted, INAPESCA will issue a technical opinion with recommendations and strategies for its recovery.",
  ),
  vedas: r("Set seasonal closures to protect the spawning period in all fishing areas."),
  nom: r("Prepare and publish the Official Mexican Standard to regulate the use of the resource."),
  ordenamiento: r(
    "Implement zoning and management programs by lagoon system and/or defined areas, as provided in the LGPAS and the applicable regulations.",
  ),
  bitacoras: r(
    "Implement a fishery monitoring program through truthful and reliable completion of fishing logbooks, as provided in the LGPAS and the applicable regulations.",
  ),
  buceo30: r(
    "To ensure divers' safety, limit diving to depths of less than 30 meters, as set in NOM-014-SAG/PESC-2015, section 4.11, paragraph e.",
  ),
  nom064: r(
    "Comply with Official Mexican Standard NOM-064-SAG/PESC/SEMARNAT-2013 on the fishing systems, methods and techniques prohibited in waters under federal jurisdiction of Mexico.",
  ),
}

export const SUSTENTO = {
  registro2021:
    "Registers of Commercial Fishing Permits and Concessions authorized and recorded in the Fisheries Administration System in December 2021.",
  permisoAnp: "Commercial fishing permit. Protected Natural Area and Fishery Refuge Zone declaration decrees.",
  opinion2023: "Technical opinion of INAPESCA. Article 36, Section III of the LGPAS (DOF: 19/01/2023).",
  dictamenArt4: "Technical assessment of INAPESCA. Article 4, Section XVII of the LGPAS (DOF: 19/01/2023).",
}

export const HOOKA =
  "Small boat with an outboard engine, fitted with an air compressor and «hookah» surface-supplied diving gear, and up to three fishers (diver, line tender and boat operator)."

export const zonaPesca = (estados: string) =>
  `Marine waters under federal jurisdiction and lagoon systems of ${estados}, as set out in commercial fishing permits, observing the guidelines of the Management Programs of Protected Natural Areas and the Fishery Refuge Zones published in the DOF.`
