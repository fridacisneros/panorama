import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { REC, SUSTENTO } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "Pacific river prawns",
  zona: "Pacific coast",
  captura: "130 tonnes",
  descripcion: "River prawns (Macrobrachium) from inland waters draining to the Pacific, caught with traps, cast nets and tapo-bolso",
  ficha: {
    generalidades: {
      descripcion: [
        "Several Macrobrachium species are known in Mexico, living in rivers from Baja California to Chiapas. River prawns are of commercial and social importance for riverside communities, which harvest them for sale and for their own consumption. The Cauque river prawn (Macrobrachium americanum) is caught under open access in Sinaloa, by riverside communities on the Fuerte, Sinaloa, Culiacán and Baluarte rivers. The longarm river prawn (Macrobrachium tenellum) is caught in Nayarit, in the municipalities of Santiago Ixcuintla and Rosamorada.",
      ],
      embarcaciones:
        "Small fiberglass boats 10.5 meters long with outboard engines are used, without a deck and with a maximum load of 3 tonnes. The gear is the «tapo-bolso» (bag trap) and the «atarraya» (cast net), as well as cylindrical traps made of sardine-type mesh on a wooden frame. In rivers, prawns are caught by hand with traps.",
      especiesObjetivo: [{ nombre: "Longarm river prawn (camarón moya)" }, { nombre: "Cauque river prawn" }],
      especiesAsociadas: [
        { nombre: "Pinto river prawn" },
        { nombre: "Western river prawn (zurdito)" },
        { nombre: "Digueti river prawn (cauque)" },
        { nombre: "Redclaw crayfish (Australian lobster)" },
      ],
    },
    indicadores: {
      capturaPorEstado: [
        {
          titulo: "River prawn catch by state, 2000–2020 (CONAPESCA)",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "Estimates of the annual production rate of the longarm river prawn (Macrobrachium tenellum) in Nayarit show a downward trend in the population's production rate, possibly as an effect of environmental or biological indices.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      { instrumento: "2. Fishery Management Plan" },
      { instrumento: "3. Type of access", disposicion: "Commercial fishing permit for river prawn.", sustento: SUSTENTO.opinion2023 },
      { instrumento: "4. Minimum size" },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Traps, cast nets and acachales (artisanal pots), worked in the currents of rivers and streams at depths of less than 2 meters.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "Closure for «langostino» (Macrobrachium americanum) and «chacal» (Macrobrachium tenellum) in inland waters under federal jurisdiction draining to the Pacific Ocean, from August 1 to October 31 every year.",
        sustento: "Agreement establishing closed seasons and areas for fishing different species of aquatic fauna in inland waters under federal jurisdiction of Mexico (DOF: 31/03/2010).",
      },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "In Nayarit, small boats with outboard engines and «tapo-bolso» and «atarraya» gear. In Sinaloa, only cylindrical traps made of sardine-type mesh on a wooden frame.",
        sustento: SUSTENTO.dictamenArt4,
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Sinaloa: 29 boats. Nayarit: 57 boats. Jalisco: 7 boats. Colima: 70 boats. Michoacán: 33 boats. Guerrero: 275 boats. Oaxaca: 10 boats. Chiapas: 44 boats.",
        sustento: SUSTENTO.registro2021,
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Inland waters under federal jurisdiction draining to the Pacific Ocean.",
        sustento: "Commercial fishing permit.",
      },
    ],
    status: {
      cards: [
        { especie: "Longarm river prawn (Macrobrachium tenellum)", zona: "Nayarit" },
        { especie: "Cauque river prawn (Macrobrachium americanum)", zona: "Sinaloa" },
      ],
      estrategia: "Harvest rate that keeps the populations maximally sustainably fished.",
      tacticas: [
        "Fishing effort control",
        "Regulation of fishing gear and methods",
        "Seasonal spawning closure",
        "Fishing area",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "As provided in the LGPAS and the applicable regulations, do not increase current fishing effort in lagoon systems and fishing areas that are Maximally Sustainably Fished in Nayarit.",
        avance: "No information",
      },
      {
        recomendacion: "In Sinaloa, fishing effort will be set according to the availability of the resource in each area, after an assessment and opinion by INAPESCA, considering the profitability and resource management criteria set by the fisheries authority.",
        avance: "No information",
      },
      REC.bitacoras,
    ],
  },
}

export default ficha
