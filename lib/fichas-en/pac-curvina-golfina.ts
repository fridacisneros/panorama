import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { SUSTENTO } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "Gulf corvina",
  zona: "Pacific coast",
  captura: "4,250 tonnes",
  descripcion: "Demersal fish endemic to the Upper Gulf of California, caught with an encircling gillnet during its spawning aggregation",
  ficha: {
    generalidades: {
      descripcion: [
        "The Gulf corvina is endemic to the Gulf of California, demersal and with a broad diet. It reaches up to 80 centimeters long and can live up to 9 years. It is fished in marine waters under federal jurisdiction of the Upper Gulf of California and Colorado River Delta.",
      ],
      embarcaciones:
        "The fishing unit consists of fiberglass panga-type boats under 10 meters long, with outboard engines of 60 to 120 horsepower. Three fishers take part and use the «Encircling Fishing System», which surrounds the school with the net to trap it.",
      especiesObjetivo: [{ nombre: "Gulf corvina" }],
      especiesAsociadas: [
        { nombre: "Bigeye croaker" },
        { nombre: "Dwarf weakfish" },
        { nombre: "White seabass" },
        { nombre: "Striped corvina" },
        { nombre: "Pacific sierra" },
      ],
    },
    indicadores: {
      datosDestacados: [
        "95% of the catch is recorded from January to April.",
        "It is caught at three Upper Gulf of California localities: Golfo de Santa Clara (Sonora), which lands 55%, and El Zanjón and San Felipe (Baja California), which land 45%.",
      ],
      capturaPorEstado: [
        {
          titulo: "Gulf corvina catch by state, 1987–2020 (CONAPESCA)",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "Based on the information analyzed, no relationship has been found between sea surface temperature anomalies and recruitment in the Gulf corvina (Cynoscion othonopterus) population in the Upper Gulf of California from 2002 to 2020.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "NOM-063-PESC-2005, Responsible fishing of Gulf corvina (Cynoscion othonopterus) in waters under federal jurisdiction of the Upper Gulf of California and Colorado River Delta. Specifications for its use.",
        sustento: "DOF: 16/08/2007.",
      },
      {
        instrumento: "2. Fishery Management Plan",
        disposicion: "Agreement publishing the Fishery Management Plan for Gulf corvina (Cynoscion othonopterus) of the northern Gulf of California.",
        sustento: "DOF: 06/11/2012.",
      },
      { instrumento: "3. Type of access", disposicion: "Commercial fishing permit for Gulf corvina.", sustento: SUSTENTO.opinion2023 },
      {
        instrumento: "4. Minimum size",
        disposicion: "Minimum catch size of 65 cm total length, with a tolerance of 35% of the number of fish below that size.",
        sustento: "Section 4.6 of NOM-063-PESC-2005 (DOF: 16/08/2007).",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Monofilament gillnet with 14.6 cm (5¾ inch) mesh and at most 293 meters (160 fathoms) of hung netting (one net per boat), and one handline per fisher, except in the restricted area of the Agreement regulating fishing gear, systems, methods, techniques and hours in the northern Gulf of California (DOF: 24/09/2020).",
        sustento: "Sections 4.2 and 4.4 of NOM-063-PESC-2005, Responsible fishing of Gulf corvina in waters under federal jurisdiction of the Upper Gulf of California and Colorado River Delta (DOF: 16/08/2007).",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "Seasonal closure for Gulf corvina (Cynoscion othonopterus) in marine and estuarine waters under federal jurisdiction of the Upper Gulf of California and Colorado River Delta Biosphere Reserve, from May 1 to August 31 every year.",
        sustento: "DOF: 25/08/2005.",
      },
      {
        instrumento: "7. Quota",
        disposicion: "Variable annual quota.",
        sustento: "Technical assessment of INAPESCA. Section 4.10 of NOM-063-PESC-2005 (DOF: 16/08/2007).",
      },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Fiberglass panga-type boats with outboard engines of 60 to 120 horsepower and 3 to 4 fishers, using an encircling fishing system.",
        sustento: "Section 4.6 of the Fishery Management Plan for Gulf corvina (Cynoscion othonopterus) of the northern Gulf of California (DOF: 06/11/2012).",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Baja California: 302 boats. Sonora: 435 boats.",
        sustento: SUSTENTO.registro2021,
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction of the Upper Gulf of California and Colorado River Delta, observing the guidelines of the Management Program of the Upper Gulf of California and Colorado River Delta Biosphere Reserve, within the boundary coordinates set in its founding Decree of June 10, 1993.",
        sustento: "NOM-063-PESC-2005 (DOF: 25/09/2009).",
      },
    ],
    recomendaciones: [
      {
        recomendacion: "As provided in the LGPAS and NOM-063-PESC-2005, do not increase fishing effort in San Felipe (Baja California), Golfo de Santa Clara and the Cucapá communities.",
        avance: "No information",
      },
      { recomendacion: "Implement the zoning and management program as provided in the LGPAS.", avance: "No information" },
      {
        recomendacion: "Update NOM-063-PESC-2005 to comply with the Agreement regulating fishing gear, systems, methods, techniques and hours for small boats and large vessels in the northern Gulf of California and setting landing sites and monitoring systems (DOF: 24/09/2020).",
        avance: "No information",
      },
      {
        recomendacion: "Take the necessary actions to ensure compliance with management measures, in particular catch quotas and the number of authorized boats.",
        avance: "No information",
      },
      {
        recomendacion: "Implement a fishery monitoring program through truthful and reliable completion of fishing logbooks, as provided in the LGPAS and NOM-063-PESC-2005.",
        avance: "No information",
      },
    ],
  },
}

export default ficha
