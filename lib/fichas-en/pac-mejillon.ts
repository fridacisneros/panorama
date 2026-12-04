import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { REC, SUSTENTO } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "Mussels",
  zona: "Pacific coast",
  captura: "130 tonnes",
  descripcion: "Bivalves of the family Mytilidae from rocky and muddy areas of the Pacific and Gulf of California, collected by hand and by diving as a subsistence resource",
  ficha: {
    generalidades: {
      descripcion: [
        "The mussel is a widely distributed bivalve of the family Mytilidae. In Mexico it is found along the Pacific coast and the Gulf of California. The species identified are: Mytilus californianus, which lives attached to rocks in exposed areas, in the upper intertidal zone, forming colonies, and can be found down to about 50 meters deep; Modiolus capax, which lives attached to various substrates (rock, stone, mud), from low-tide level to 50 meters deep, in sheltered areas inside bays; and Mytella guyanensis, on mud banks or swampy mangroves, attached to stones or half-buried in muddy sand, from the intertidal zone to the upper sublittoral zone. The wild mussel («choro») is a subsistence resource.",
      ],
      embarcaciones:
        "Mussels are collected by hand at low tide and by diving. The California mussel (Mytilus californianus) catch shows a stable trend with significant peaks; the maximum was recorded in 2010, with values rising from 2018 to 2020.",
      especiesObjetivo: [
        { nombre: "California mussel (choro)" },
        { nombre: "Horse mussel" },
        { nombre: "Mangrove mussel" },
        { nombre: "Mediterranean mussel" },
        { nombre: "Blue mussel" },
        { nombre: "Mussel (Mytella strigata)" },
      ],
      especiesAsociadas: [{ nombre: "Gooseneck barnacle" }],
    },
    indicadores: {
      capturaPorEstado: [
        {
          titulo: "Mussel catch in Baja California, 2000–2020 (CONAPESCA)",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "Previous studies on other mussel species indicate that environmental factors such as temperature and food availability are related to growth and reproduction. Like many benthic organisms, the mussel is highly sensitive to environmental variability and changes in water temperature. Catch records were strongly affected in the 1980s by the combined effects of the 1982-1983 ENSO, among other events in 1991-1992 and 1997-1998. Between 2013 and 2015 the oceanographic phenomenon «The Blob» formed between the Aleutians and the Gulf of Alaska, inhibiting nutrient transport to the detriment of primary production and leaving little food in the water column, a key factor for filter feeders such as mussels.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      { instrumento: "2. Fishery Management Plan" },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permit and concession for mussel.",
        sustento: SUSTENTO.opinion2023,
      },
      {
        instrumento: "4. Minimum size",
        disposicion: "80 millimeters shell length for Mytilus californianus in Baja California. Other species, based on INAPESCA studies.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Hand collection with a spatula and a mesh bag called a «jaba».",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "6. Closed season" },
      {
        instrumento: "7. Quota",
        disposicion: "Annual or biennial catch quota (by species, zone and bed).",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boat with an outboard engine, fitted with an air compressor and «hookah» surface-supplied diving gear, and up to three fishers (diver, line tender and boat operator), where the area is cliffs or reefs.",
        sustento: SUSTENTO.dictamenArt4,
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Baja California: 2 boats. Sonora: 8 boats.",
        sustento: SUSTENTO.registro2021,
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction and lagoon systems of the Gulf of California, including the Pacific coast of Baja California and the Gulf coast of Baja California Sur and Sonora, as set out in commercial fishing permits, observing the guidelines of the Management Programs of Protected Natural Areas and the Fishery Refuge Zones published in the DOF.",
        sustento: SUSTENTO.permisoAnp,
      },
    ],
    status: {
      cards: [
        { especie: "California mussel (choro)", zona: "Baja California, Baja California Sur and Sonora" },
      ],
      estrategia: "Harvest rate that keeps the populations maximally sustainably fished.",
      tacticas: [
        "Fishing effort control",
        "Minimum catch size",
        "Bed rotation",
        "Spawning closure",
        "Fishery refuge zone",
        "Regulation of fishing gear and methods",
        "Individual harvest of adult organisms",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "As provided in the LGPAS and the applicable regulations, in areas with Undetermined status fishing effort will be set according to the availability of the resource in each area, after an assessment and opinion by INAPESCA, considering the profitability and resource management criteria set by the fisheries authority.",
        avance: "No information",
      },
      REC.cuotas,
      REC.nuevasZonas,
      {
        recomendacion: "As a precaution, remove mussels one by one and avoid collecting whole clusters, so as not to harm juveniles and associated species.",
        avance: "No information",
      },
      {
        recomendacion: "Fish by rotating beds and leave patches of adult mussels as breeding stock.",
        avance: "No information",
      },
      REC.nom,
      REC.ordenamiento,
      REC.bitacoras,
    ],
  },
}

export default ficha
