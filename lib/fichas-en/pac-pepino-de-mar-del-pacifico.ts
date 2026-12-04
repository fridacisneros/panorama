import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { HOOKA, REC, SUSTENTO } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "Pacific sea cucumber",
  zona: "Pacific coast",
  captura: "135 tonnes",
  descripcion: "Holothurian echinoderm of the west coast of Baja California; a secondary fishery to red sea urchin",
  ficha: {
    generalidades: {
      descripcion: [
        "Sea cucumbers are a group of marine invertebrates within the echinoderms, in the class Holothuroidea. Several holothurian species living in Mexican waters have direct economic value, and a large potential stock is estimated along the country's coasts. The warty sea cucumber is a resource of local and regional socioeconomic importance, forming a secondary fishery to red sea urchin in Baja California.",
        "In the Mexican Pacific the species harvested commercially is Apostichopus parvimensis (synonym Parastichopus parvimensis), which lives in temperate waters. It is caught mainly on the west coast of the Baja California Peninsula, from the US border to Punta Abreojos, in Baja California Sur.",
      ],
      embarcaciones:
        "Sea cucumbers are caught from a small boat with an outboard engine and «hookah» surface-supplied diving gear. They are harvested by hand and collected in a catch bag («jaba»). Three fishers take part: diver, line tender and boat operator.",
      especiesObjetivo: [
        { nombre: "Warty sea cucumber" },
        { nombre: "White sea cucumber (Holothuria inhabilis)" },
        { nombre: "Impatient sea cucumber" },
      ],
      especiesAsociadas: [
        { nombre: "Giant California sea cucumber" },
        { nombre: "Red sea urchin" },
        { nombre: "Purple sea urchin" },
        { nombre: "Wavy turban snail" },
        { nombre: "Turban snail" },
        { nombre: "Giant keyhole limpet" },
        { nombre: "Kellet's whelk" },
        { nombre: "Wavy turban (burgado)" },
        { nombre: "Abalone (green, pink, black, white and red)" },
      ],
    },
    indicadores: {
      datosDestacados: ["Baja California accounts for 83% of the sea cucumber catch and Baja California Sur for 17%."],
      capturaPorEstado: [
        {
          titulo: "Sea cucumber catch (live weight) by state, 1991–2020 (CONAPESCA)",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "Like many benthic organisms, the sea cucumber is highly sensitive to environmental variability and changes in water temperature. Between 2013 and 2015 an oceanographic phenomenon called «The Blob» formed between the Aleutians and the Gulf of Alaska, driven by a combination of three hydrometeorological variables: high atmospheric pressure, strong solar radiation and weak winds over the sea surface. This warmed the sea surface with extreme positive anomalies which, later carried south by the California Current, combined with the 2015-2016 «El Niño» off the Baja California Peninsula, inhibiting gamete release and nutrient transport to the detriment of primary production.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      { instrumento: "2. Fishery Management Plan" },
      { instrumento: "3. Type of access", disposicion: "Commercial fishing permit for sea cucumber.", sustento: SUSTENTO.opinion2023 },
      { instrumento: "4. Minimum size" },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Hand harvesting with a mesh bag called a «jaba». «Hookah» surface-supplied diving.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "6. Closed season" },
      {
        instrumento: "7. Quota",
        disposicion: "Annual catch quota (by zone and bed), at the user's request through CONAPESCA, ratified every year through a technical assessment by INAPESCA.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "8. Fishing unit", disposicion: HOOKA, sustento: SUSTENTO.dictamenArt4 },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Baja California: 178 boats. Baja California Sur: 88 boats. Sonora: 6 boats.",
        sustento: SUSTENTO.registro2021,
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction on the west coast of the Baja California Peninsula, from the US border to Punta Abreojos (Baja California Sur) and islands next to the peninsula; in the Gulf of California and on the Mexican Pacific coast, after a technical assessment by INAPESCA. Restrictions set in the San Cosme–Punta Coyote Corridor and Isla Natividad Fishery Refuge Zones.",
        sustento: SUSTENTO.permisoAnp,
      },
    ],
    status: {
      cards: [
        { especie: "Warty sea cucumber (Apostichopus parvimensis)", zona: "Baja California" },
        { especie: "Warty sea cucumber (Apostichopus parvimensis)", zona: "Baja California Sur" },
        { especie: "Holothuria inhabilis and Holothuria impatiens", zona: "Baja California Peninsula" },
      ],
      estrategia: "Harvest rate by area and bed, below 10% of the population size estimated from the average body-wall weight, depending on the status of the resource.",
      tacticas: [
        "Fishing effort control",
        "Seasonal closure",
        "Fishing areas by cooperative",
        "Fishing closures during environmental emergencies (ENSO, harmful algal blooms, among others)",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "Under the LGPAS and the applicable regulations, do not increase fishing effort on Apostichopus parvimensis in fishing areas where the resource is Depleted.",
        avance: "No information",
      },
      {
        recomendacion: "For Holothuria inhabilis and Holothuria impatiens, with Undetermined status, the number of boats will be set according to the availability of the resource in each area, after an assessment and opinion by INAPESCA, considering the profitability and management criteria set by the fisheries authority. In new areas with Undetermined status, INAPESCA —with the applicants' support— will carry out a survey to locate the beds and estimate a preliminary quota; the technical assessment with the total quota will be issued after the population assessment.",
        avance: "No information",
      },
      {
        recomendacion: "Quotas for users who already hold a commercial fishing permit will be allocated as follows: (a) submit a quota request to CONAPESCA, preferably three months before the season opens, after which INAPESCA will communicate the work program for the assessment study and the logistical support needed; and (b) once the assessment is done, INAPESCA will issue the corresponding technical assessment.",
        avance: "No information",
      },
      REC.bitacoras,
      REC.buceo30,
      REC.nom,
      {
        recomendacion: "Implement the zoning and management program by defined area, with emphasis on the Baja California region, to promote integrated fishing zones for commercially important benthic or semi-sessile resources, so that a single permit holder or organization can use all the resources in the same fishing zone.",
        avance: "No information",
      },
    ],
  },
}

export default ficha
