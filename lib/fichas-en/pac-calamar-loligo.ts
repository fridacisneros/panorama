import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Market squid (loligo)",
  zona: "West coast of Baja California",
  captura: "2,000 tonnes",
  descripcion: "Short-lived, highly resilient squid caught with purse seines off Ensenada, Baja California",
  ficha: {
    generalidades: {
      descripcion: [
        "Demersal species ranging from Oregon, United States (46°N), to Ensenada, Baja California, Mexico (31°N). Its distribution is linked to the California Current. It lives in shallow areas of the continental shelf, from 25 to 200 meters deep, and feeds on fish and polychaetes. It has a short life cycle, living up to 245 days. In Baja California, squid from 7.5 to 22.0 centimeters mantle length have been reported. It is highly resilient: its population doubles in as little as 238 days. It is caught in marine waters under federal jurisdiction off the west coast of Baja California, up to 31° North.",
      ],
      embarcaciones:
        "Large vessel of 10 gross registered tonnes, worked by up to 10 fishers. It may be supported by an additional boat with lights to attract the squid. Fishing trips last one night.",
      artesPesca: "Purse seine with purse line and skiff.",
      especiesObjetivo: [{ nombre: "Market squid" }],
    },
    indicadores: {
      datosDestacados: [
        "Catches have fluctuated with the availability of the resource in the fishing area (off Ensenada, Baja California).",
        "INAPESCA has documented that the highest catch rates off Ensenada occur in June and October.",
      ],
      capturaPorEstado: [
        {
          titulo: "Market squid catch in Baja California, 2009–2014",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "Abundance rises in warm seasons (summer and autumn) in the southern part of the Baja California Peninsula, and falls in El Niño years. Its presence in the fishery appears to be related to northeast Pacific climate indices. In 2015-2016 there were no significant catches because of a drop in abundance linked to environmental factors.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)", disposicion: "None." },
      { instrumento: "2. Fishery Management Plan", disposicion: "None." },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permit.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "4. Minimum size", disposicion: "Not applicable." },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Purse seine with purse line and skiff.",
        sustento: "Commercial fishing permit.",
      },
      { instrumento: "6. Closed season", disposicion: "Not applicable." },
      { instrumento: "7. Quota", disposicion: "Not applicable." },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Large vessel and an additional boat with a lighting system.",
        sustento: "Commercial fishing permit.",
      },
      {
        instrumento: "9. Current authorized effort",
        disposicion: "15 vessels.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction off the west coast of Baja California, up to 31° North, observing the guidelines of the Pacific Islands of the Baja California Peninsula Biosphere Reserve (RBIPPBC).",
        sustento: "DOF: 07/12/2016.",
      },
    ],
    status: {
      cards: [
        { especie: "Market squid (Doryteuthis opalescens)", zona: "West coast of Baja California" },
      ],
      estrategia: "Harvest rate that protects the spawning stock.",
      tacticas: [
        "Fishing effort control through fishing permits",
      ],
    },
    recomendaciones: [
      { recomendacion: "Prepare and publish the Official Mexican Standard to regulate the fishery.", avance: "No information" },
      { recomendacion: "Prepare and publish the Fishery Management Plan to regulate the use of the resource.", avance: "No information" },
      {
        recomendacion: "Grant commercial fishing permits to vessels that hold development fishing permits. Additional commercial fishing permits will require a technical assessment by INAPESCA.",
        avance: "No information",
      },
      { recomendacion: "Promote full use of the resource.", avance: "No information" },
      {
        recomendacion: "If more than 30% of the catch is pre-spawning females, stop fishing, since this could put the population's biological viability at risk.",
        avance: "No information",
      },
      { recomendacion: "Attraction lights must not exceed 30,000 watts.", avance: "No information" },
      { recomendacion: "Promote a system for users to report information to INAPESCA promptly.", avance: "No information" },
    ],
  },
}

export default ficha
