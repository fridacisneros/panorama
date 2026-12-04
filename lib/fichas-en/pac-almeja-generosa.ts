import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { REC, SUSTENTO, zonaPesca } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "Geoduck clam",
  zona: "Pacific coast",
  captura: "2,350 tonnes",
  descripcion: "Siphon clam of the genus Panopea from soft bottoms, harvested by diving with water jets to loosen the substrate in northwestern Mexico",
  ficha: {
    generalidades: {
      descripcion: [
        "In Mexico the geoduck occurs on the Pacific coast, from Playas de Tijuana to Bahía Magdalena, Baja California Sur, and on the Gulf of California coast, from the Upper Gulf of California to the Altata-Ensenada de Pabellón estuarine-lagoon system in Sinaloa. It lives in soft sandy, clayey and sandy-muddy bottoms, from the intertidal zone to 110 meters deep.",
        "Geoduck is harvested in northwestern Mexico, mainly in Baja California, Baja California Sur, Sonora and Sinaloa. In Baja California it is caught on both coasts, most of all around San Felipe in the Gulf of California. In Baja California Sur, the main commercial area is Bahía Magdalena. In Sonora it is harvested from Bahía Lobos to El Colorado and from Puerto Lobos to Bahía Adair.",
      ],
      embarcaciones:
        "Small fiberglass boats with outboard engines are used, with «hookah» surface-supplied diving gear with a compressor and a motor pump that sends pressurized water to loosen the substrate; clams are harvested by hand and collected in a mesh bag called a «jaba». Each boat carries up to three fishers (diver, line tender and boat operator).",
      especiesObjetivo: [{ nombre: "Pacific geoduck (siphon clam)" }, { nombre: "Cortes geoduck (siphon clam)" }],
    },
    indicadores: {
      datosDestacados: ["The geoduck fishery formally began in 2005."],
      capturaPorEstado: [
        {
          titulo: "Geoduck catch by state, 2005–2020 (CONAPESCA)",
          nota: "Series read from figure 1 of the 2023 National Fisheries Chart (geoduck catch in Baja California, Baja California Sur and Sonora, 2005-2020, CONAPESCA); annual values are approximate. The split matches the one cited in the profile text: Baja California 60%, Sonora 24% and Baja California Sur 16%. Only Baja California Sur recorded catches from 2005 to 2008; Baja California and Sonora joined in 2009.",
        },
      ],
      participacionPorEspecie: [
        {
          titulo: "State shares of the Panopea globosa catch",
          nota: "Percentages from the 2023 National Fisheries Chart for Panopea globosa. The catch of the profile's other species, Panopea generosa, is recorded entirely in Baja California (100%).",
        },
      ],
    },
    ambiente: [
      "The environmental conditions of the geoduck (genus Panopea) life cycle show it adapts and reproduces between 22 and 26 °C; temperatures of 18 and 30 °C harm its growth and development, and at 14-16 °C embryonic development is shorter. On the northwest Pacific coast, Panopea generosa has been reported to reach sexual maturity in three years where food and temperature are optimal (12-14 °C). Salinities of 36 psu have also been reported to hinder its growth. Environmental reconstruction models for Panopea generosa on the Baja California Peninsula indicate that variation in sea surface temperature is directly related to individual growth, reducing its biological attributes —size structure, ages and growth—, which may be evidence of environmental stress resulting from climate variability (Pacific Decadal Oscillation, El Niño–Southern Oscillation and Arctic Climate Regime Index) and from its geographic distribution.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "NOM-014-SAG/PESC-2015, Specifications to regulate the use of geoduck (Panopea generosa and Panopea globosa) in waters under federal jurisdiction of the Pacific Ocean coast and the Gulf of California.",
        sustento: "DOF: 25/06/2015.",
      },
      {
        instrumento: "2. Fishery Management Plan",
        disposicion: "Management Plan for the Geoduck (Panopea spp) Fishery off the coasts of Baja California. Management Plan for the Geoduck (Panopea globosa) Fishery off the coasts of Sonora.",
        sustento: "DOF: 23/03/2012 (Baja California) and 07/11/2012 (Sonora).",
      },
      { instrumento: "3. Type of access", disposicion: "Commercial fishing permit for geoduck.", sustento: SUSTENTO.opinion2023 },
      {
        instrumento: "4. Minimum size",
        disposicion: "Panopea globosa: 130 mm shell length from the Upper Gulf of California to Puertecitos (Baja California), Bahía Magdalena and Punta Eugenia (Baja California Sur) and Sonora; 115 mm in Bahía de Los Ángeles (Baja California). Panopea generosa: 100 mm shell length on the Pacific coast from Santa Rosalillita (Baja California) to Punta Eugenia (Baja California Sur); 130 mm in the rest of the area.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "«Hookah» surface-supplied diving with a motor pump sending pressurized water (to loosen the substrate) and hand harvesting using a mesh bag called a «jaba» to bring the clams on board.",
        sustento: "Section 4.3 of NOM-014-SAG/PESC-2015 (DOF: 25/06/2015).",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "Panopea globosa: seasonal closure from January 25 to April 30 every year in Bahía Magdalena, Baja California Sur.",
        sustento: "Agreement establishing a seasonal closure for geoduck (Panopea globosa) in Bahía Magdalena, Baja California Sur (DOF: 16/04/2021).",
      },
      {
        instrumento: "7. Quota",
        disposicion: "Variable catch quota by zone, based on up to 1% of the population above the minimum catch size.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boat with an outboard engine of up to 85.76 kilowatts rated power (115 horsepower), an air compressor for «hookah» diving and a motor pump sending pressurized water to loosen the substrate so clams can be selected and harvested by hand. Up to three fishers (diver, line tender and boat operator) per boat.",
        sustento: "Section 4.3 of NOM-014-SAG/PESC-2015 (DOF: 25/06/2015). Article 4, Section XVII of the LGPAS (DOF: 19/01/2023).",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Baja California: 229 boats. Baja California Sur: 169 boats. Sonora: 44 boats.",
        sustento: SUSTENTO.registro2021,
      },
      {
        instrumento: "10. Fishing area",
        disposicion: zonaPesca("Baja California Sur, Baja California, Sonora and Sinaloa"),
        sustento: SUSTENTO.permisoAnp,
      },
    ],
    status: {
      cards: [
        {
          especie: "Geoduck clam (Panopea spp)",
          zona: "Pacific and Gulf of California coasts of Baja California",
        },
        { especie: "Geoduck clam (Panopea spp)", zona: "Bahía Magdalena (Baja California Sur)" },
        {
          especie: "Cortes geoduck (Panopea globosa)",
          zona: "Bahía Lobos to El Colorado and Puerto Lobos to Bahía Adair (Sonora)",
        },
        {
          especie: "Geoduck clam (Panopea spp)",
          zona: "Sinaloa and the rest of Baja California Sur and Sonora",
        },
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
        recomendacion: "Under the LGPAS and NOM-014-SAG/PESC-2015, do not increase fishing effort in lagoon systems and fishing areas that are Maximally Sustainably Fished.",
        avance: "No information",
      },
      {
        recomendacion: "Quotas for users who already hold a commercial fishing permit will be allocated as follows: (a) submit a quota request to CONAPESCA at least three months before the season opens, after which INAPESCA will communicate the work program for the assessment study and the logistical support needed; and (b) once the assessment is done, INAPESCA will issue the corresponding technical assessment.",
        avance: "No information",
      },
      REC.nuevasZonas,
      {
        recomendacion: "In areas with Undetermined status, the number of boats will be set according to the availability of the resource in each area, after an assessment and opinion by INAPESCA, considering the profitability and management criteria set by the fisheries authority.",
        avance: "No information",
      },
      {
        recomendacion: "If INAPESCA studies find a population to be Depleted, INAPESCA will issue a technical opinion with recommendations and strategies for its recovery. Set seasonal closures to protect the spawning period in all fishing areas.",
        avance: "No information",
      },
      { recomendacion: "Implement zoning and management programs by lagoon system and/or defined areas.", avance: "No information" },
      {
        recomendacion: "Implement a fishery monitoring program through truthful and reliable completion of fishing logbooks, under the LGPAS and NOM-014-SAG/PESC-2015.",
        avance: "No information",
      },
      {
        recomendacion: "To ensure divers' safety, limit diving to depths of less than 30 meters, under NOM-014-SAG/PESC-2015 (section 4.11, paragraph e).",
        avance: "No information",
      },
    ],
  },
}

export default ficha
