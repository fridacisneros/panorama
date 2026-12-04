import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { HOOKA, REC, SUSTENTO } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "Wavy turban snail (caracol panocha)",
  zona: "Pacific coast",
  captura: "470 tonnes",
  descripcion: "Herbivorous snails (Megastraea) of rocky areas on the west coast of the Baja California Peninsula, harvested by diving",
  ficha: {
    generalidades: {
      descripcion: [
        "The wavy turban snail (Megastraea undosa) and the turban snail (Megastraea turbanica) are opportunistic herbivores with high growth and fecundity rates, which makes them an attractive resource. They are typical of temperate seas and range in the northern hemisphere from Point Conception, California, United States, to Bahía Magdalena, Baja California Sur, Mexico. They are harvested on the west coast of the Baja California Peninsula, especially from Tijuana, Baja California, to Punta Abreojos, Baja California Sur, including islands near the peninsula. They live in rocky areas and sandy areas next to rocks.",
      ],
      embarcaciones:
        "The turban snail (Megastraea turbanica) is caught mainly on Isla Natividad, Baja California Sur, where it makes up to 30% of the island's snail catch, while Megastraea undosa supports the fishery in general in the rest of the state. In Baja California the catch is not reported by species, but both are caught throughout the state.",
      especiesObjetivo: [{ nombre: "Wavy turban snail" }, { nombre: "Turban snail" }],
      especiesAsociadas: [
        { nombre: "Red sea urchin" },
        { nombre: "Purple sea urchin" },
        { nombre: "Warty sea cucumber" },
        { nombre: "Giant keyhole limpet" },
        { nombre: "Kellet's whelk" },
        { nombre: "Wavy turban (burgado)" },
        { nombre: "Abalone (green, pink, black, white and red)" },
      ],
    },
    indicadores: {
      capturaPorEstado: [
        {
          titulo: "Wavy turban snail catch by state, 2000–2020 (CONAPESCA)",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "Differences in size and age of the wavy turban snail along the Baja California Peninsula show a latitudinal gradient related to temperature, which affects their food. A higher metabolic rate, probably due to rising temperatures, together with the availability or lower quality of food, can also harm weight growth. The wavy turban snail is highly sensitive to environmental variability and changes in water temperature. Between 2013 and 2015 an oceanographic phenomenon called «The Blob» formed between the Aleutians and the Gulf of Alaska, driven by high atmospheric pressure, strong solar radiation and weak winds over the sea surface, causing extreme positive temperature anomalies; carried south by the California Current, they combined with the 2015-2016 «El Niño» off the Baja California Peninsula.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      { instrumento: "2. Fishery Management Plan" },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permit or concession for wavy turban snail.",
        sustento: SUSTENTO.opinion2023,
      },
      {
        instrumento: "4. Minimum size",
        disposicion: "90 millimeters for Megastraea undosa and 100 millimeters for Megastraea turbanica.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Hand harvesting with a mesh bag called a «jaba».",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "6. Closed season", disposicion: "From November 1 to February 28 every year.", sustento: "Technical assessment of INAPESCA." },
      {
        instrumento: "7. Quota",
        disposicion: "Annual catch quota (by zone and bed), at the user's request through CONAPESCA, ratified every year through a technical assessment by INAPESCA.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "8. Fishing unit", disposicion: HOOKA, sustento: SUSTENTO.dictamenArt4 },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Baja California: 149 boats. Baja California Sur: 161 boats.",
        sustento: SUSTENTO.registro2021,
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction on the Pacific coast of the Baja California Peninsula, in the areas set out in commercial fishing permits, observing the guidelines of the Management Programs of Protected Natural Areas and the Fishery Refuge Zones published in the DOF.",
        sustento: SUSTENTO.permisoAnp,
      },
    ],
    status: {
      cards: [
        { especie: "Wavy turban snail (caracol panocha)", zona: "Baja California Sur" },
        { especie: "Wavy turban snail (caracol panocha)", zona: "Baja California" },
      ],
      estrategia: "Harvest rate through catch quotas by area and bed.",
      tacticas: [
        "Fishing effort control",
        "Spawning closure",
        "Minimum catch size",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "As provided in the LGPAS and the applicable regulations, do not increase fishing effort anywhere along the Pacific coast of the Baja California Peninsula.",
        avance: "No information",
      },
      REC.cuotas,
      REC.nom,
      {
        recomendacion: "Implement the zoning and management program as provided in the LGPAS, by defined area, with emphasis on the Baja California region, to promote integrated fishing zones for commercially important benthic or semi-sessile resources, so that a single permit holder or organization can use all the resources in the same fishing zone.",
        avance: "No information",
      },
      REC.bitacoras,
      REC.buceo30,
    ],
  },
}

export default ficha
