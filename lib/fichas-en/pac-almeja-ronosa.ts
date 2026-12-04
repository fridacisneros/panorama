import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { HOOKA, REC, SUSTENTO, zonaPesca } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "Venus clams (almeja roñosa)",
  zona: "Pacific coast",
  captura: "600 tonnes",
  descripcion: "Clams of the genus Chione from sandy and muddy bottoms of northwestern Mexico, harvested by diving",
  ficha: {
    generalidades: {
      descripcion: [
        "Roñosa clams have shells ornamented with ribs forming thin concentric ridges. They are moderately compressed, in white, yellow and cream tones. Like other bivalves, they feed mainly on phytoplankton by filtering. Adults measure 4 to 7 centimeters in shell length.",
        "Distribution varies by species, but in general they are found on the west coast of the Baja California Peninsula and in lagoon systems within the Gulf of California. They live on fine sand, silt and mud bottoms, from the intertidal zone to 90 meters deep. In Mexico, roñosa clams are harvested in the northwest: Baja California, Baja California Sur, Sonora and Sinaloa.",
      ],
      embarcaciones:
        "Small fiberglass boats with outboard engines and «hookah» surface-supplied diving gear with a compressor are used. Each boat carries up to three fishers (diver, line tender and boat operator). Clams are harvested by hand using a hook and collected in a mesh bag called a «jaba». Harvesting takes place down to 10 meters deep.",
      especiesObjetivo: [
        { nombre: "California venus (arrocera, chirla)" },
        { nombre: "Frilled venus" },
        { nombre: "Smooth venus (black clam)" },
        { nombre: "Gnidia venus (china clam)" },
      ],
    },
    indicadores: {
      capturaPorEstado: [
        {
          titulo: "Roñosa clam catch by state, 2000–2020 (CONAPESCA)",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "Temperature and food availability are the main factors controlling several biological processes in roñosa clams. In Chione californiensis, seasonal growth has been reported that stops in winter; in addition, the rise in sea temperature caused by «El Niño» favors spawning, while the drop caused by «La Niña» reduces spawning intensity. Gametes develop when chlorophyll a concentrations are higher. In Chionista fluctifraga a continuous spawning period has been observed, with more intense spawning in the warmest months (> 28 °C); reproductive activity in winter has been linked to nutrient accumulation from increased phytoplankton biomass.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      { instrumento: "2. Fishery Management Plan" },
      { instrumento: "3. Type of access", disposicion: "Commercial fishing permit for roñosa clam.", sustento: SUSTENTO.opinion2023 },
      {
        instrumento: "4. Minimum size",
        disposicion: "For Baja California, Baja California Sur, Sonora and Sinaloa: 45 mm shell length for Chione californiensis; 57 mm for Chione undatella; 35 mm for Chionista fluctifraga; 65 mm for Chionopsis gnidia.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Hand harvesting with a hook and a mesh bag called a «jaba», and «hookah» surface-supplied diving from a small boat.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "6. Closed season" },
      {
        instrumento: "7. Quota",
        disposicion: "Biennial catch quota (by resource and zone), at the user's request through CONAPESCA. Rate: up to 30% of the population above the minimum catch size, depending on the status of the resource.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "8. Fishing unit", disposicion: HOOKA, sustento: SUSTENTO.dictamenArt4 },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Baja California: 1 boat. Baja California Sur: 5 boats. Sonora: 13 boats. Sinaloa: 19 boats.",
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
        { especie: "Venus clams (Chione spp)", zona: "San Felipe (Baja California)" },
        { especie: "Venus clams (Chione spp)", zona: "Bahía Magdalena (Baja California Sur)" },
        { especie: "Venus clams (Chione spp)", zona: "Sinaloa" },
        {
          especie: "Venus clams (Chione spp)",
          zona: "Rest of Baja California, Baja California Sur and Sonora",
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
        recomendacion: "Under the LGPAS and the applicable regulations, do not increase the number of boats in lagoon systems and fishing areas that are Maximally Sustainably Fished in Baja California, Baja California Sur and Sinaloa.",
        avance: "No information",
      },
      {
        recomendacion: "In areas with Undetermined status, the number of boats will be set according to the availability of the resource in each area, after an assessment and opinion by INAPESCA, considering the profitability and management criteria set by the fisheries authority.",
        avance: "No information",
      },
      REC.nuevasZonas,
      REC.deteriorada,
      REC.vedas,
      REC.nom,
      REC.ordenamiento,
      { recomendacion: "Implement a fishery monitoring program through truthful and reliable completion of fishing logbooks.", avance: "No information" },
    ],
  },
}

export default ficha
