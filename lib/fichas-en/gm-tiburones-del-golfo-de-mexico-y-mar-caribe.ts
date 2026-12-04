import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Gulf of Mexico and Caribbean sharks",
  zona: "Gulf of Mexico and Caribbean Sea",
  captura: "7,300 tonnes",
  descripcion: "Small-scale multispecies fishery for about 50 species, with a coastal and a medium-range fleet using longlines and gillnets",
  ficha: {
    generalidades: {
      descripcion: [
        "In Mexico, shark fishing is considered a small-scale multispecies fishery that follows the seasonal abundance of about 50 species, which provide valuable food, jobs and foreign currency to coastal communities. It is carried out by two types of fishing unit: the small-scale coastal fleet, operating along the coast with boats under 10 meters long, and the medium-range fleet, with vessels 10 to 27 meters long in coastal waters.",
        "Fishing takes place in marine waters under federal jurisdiction on the continental shelf of the Gulf of Mexico and Caribbean Sea.",
      ],
      embarcaciones:
        "Small boats with 115 horsepower outboard engines and a range of one to three days are used, with two to three fishers. There are also some medium-range vessels 10 to 27 meters long, with inboard engines, a range of 4 to 25 days and 4 to 8 fishers.",
      artesPesca: "Longlines and gillnets are used.",
      especiesObjetivo: [
        { nombre: "Atlantic sharpnose shark" },
        { nombre: "Bonnethead shark" },
        { nombre: "Blacktip shark" },
        { nombre: "Blacknose shark" },
        { nombre: "Scalloped hammerhead" },
        { nombre: "Bull shark" },
        { nombre: "Silky shark" },
        { nombre: "Smalltail shark" },
        { nombre: "Spinner shark" },
      ],
      especiesAsociadas: [
        { nombre: "Jacks" },
        { nombre: "King mackerel" },
        { nombre: "Cobia" },
        { nombre: "Amberjacks" },
        { nombre: "Groupers" },
        { nombre: "Snappers" },
        { nombre: "Rays" },
      ],
    },
    indicadores: {
      datosDestacados: [
        "The fishery targets about 50 species, following their seasonal abundance.",
        "Authorized effort is 1,781 small boats and 35 large vessels.",
        "The catch peaked in 1984 at 14,620 tonnes; after a long decline to 3,600 tonnes in 2014, it rebounded to 9,350 tonnes in 2018.",
      ],
      capturaPorEstado: [
        {
          titulo: "Total shark and dogfish (cazón) catch in the Gulf of Mexico and Caribbean Sea, 1937–2019 (Statistical Yearbooks)",
          nota: "Series read from figure 1 of the National Fisheries Chart; annual values are approximate.",
          series: [{ estado: "Total catch" }],
        },
      ],
    },
    ambiente: [
      "The presence of sharks in the coastal zone is linked to negative/positive sea surface temperature (SST) anomalies and to low/high formation of atmospheric disturbances, from low-pressure systems to hurricanes, in the Gulf of Mexico and Caribbean Sea.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "Official Mexican Standard NOM-029-PESC-2006, Responsible fishing of sharks and rays. Specifications for their use.",
        sustento: "DOF: 14/07/2007.",
      },
      { instrumento: "2. Fishery Management Plan", disposicion: "In progress." },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permits and concessions for sharks.",
        sustento: "Technical opinion of INAPESCA.",
      },
      { instrumento: "4. Minimum size", disposicion: "Research under way." },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Small-scale: in the marine zone, outside a coastal strip of 18.53 kilometers (10 nautical miles), one drifting longline per boat is allowed with at most 350 hooks and a wire leader of at least 20 centimeters; one bottom gillnet per boat, at most 750 meters long and 50 meshes deep, of multifilament polyamide twine up to 2.4 millimeters thick or monofilament polyamide up to 2.1 millimeters thick, with a minimum mesh of 154.4 millimeters (6 inches). In the coastal marine zone, one bottom longline per boat is allowed with at most 500 hooks, a wire leader of at least 20 centimeters and a straight hook at least 64 millimeters long with a 22-millimeter gap, or a circle hook 45 millimeters long with an 18-millimeter gap. Medium-range: one bottom longline per vessel, with at most 1,000 hooks, one per branch line, a wire leader of at least 20 centimeters and circle hooks at least 64 millimeters long with a 22-millimeter gap; longlines must carry a marker at their free end.",
        sustento: "NOM-029-PESC-2006 (DOF: 14/07/2007).",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "From March 1 to June 30 every year in Tamaulipas, Veracruz and Quintana Roo. From May 15 to June 15 and from August 1 to 29 every year in Tabasco, Campeche and Yucatán.",
        sustento: "DOF: 15/05/2014.",
      },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boats with outboard engines of up to 115 horsepower, 3 fishers, one longline and gillnets in accordance with sections 4.4.2.1, 4.4.2.2 and 4.4.2.3. Medium-range vessels of 10.5 to 23 meters with longlines in accordance with sections 4.5.1 and 4.5.2.",
        sustento: "NOM-029-PESC-2006 (DOF: 14/07/2007).",
      },
      {
        instrumento: "9. Current authorized effort",
        disposicion: "1,781 small boats and 35 large vessels.",
        sustento: "CONAPESCA databases.",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction on the continental shelf of the Gulf of Mexico and Caribbean Sea.",
        sustento: "DOF: 14/07/2007.",
      },
    ],
    status: {
      cards: [
        { especie: "Blacktip shark (Carcharhinus limbatus)", zona: "Gulf of Mexico and Caribbean Sea" },
        { especie: "Bull shark (Carcharhinus leucas)", zona: "Gulf of Mexico and Caribbean Sea" },
        { especie: "Scalloped hammerhead (Sphyrna lewini)", zona: "Gulf of Mexico and Caribbean Sea" },
        {
          especie: "Atlantic sharpnose shark (Rhizoprionodon terraenovae)",
          zona: "Gulf of Mexico and Caribbean Sea",
        },
        { especie: "Bonnethead shark (Sphyrna tiburo)", zona: "Gulf of Mexico and Caribbean Sea" },
        { especie: "Blacknose shark (Carcharhinus acronotus)", zona: "Gulf of Mexico and Caribbean Sea" },
      ],
      estrategia: "Fishing effort must not increase, and closed seasons must be observed.",
      tacticas: [
        "Fishing effort control",
        "Seasonal closure differing by state",
        "Regulation of fishing gear under NOM-029-PESC-2006",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "Publish the Fishery Management Plan for sharks and rays of the Gulf of Mexico and Caribbean Sea.",
        avance: "No information",
      },
      {
        recomendacion: "Do not issue new commercial fishing permits, except to replace vessels or renew permits.",
        avance: "No information",
      },
      { recomendacion: "Implement the fishery monitoring program through catch logbooks.", avance: "No information" },
    ],
  },
}

export default ficha
