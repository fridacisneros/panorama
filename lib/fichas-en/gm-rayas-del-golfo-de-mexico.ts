import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Gulf of Mexico rays",
  zona: "Gulf of Mexico and Caribbean Sea",
  captura: "2,880 tonnes",
  descripcion: "Small-scale coastal ray fishery using longlines, gillnets and spears, concentrated in Campeche, Tabasco and Veracruz",
  ficha: {
    generalidades: {
      descripcion: [
        "The ray fishery is of great economic importance, as it provides an alternative source of income when other more valuable resources are scarce or closed. Almost the whole animal is used, and rays have the typical biology of K-strategists —slow growth, long gestation, low productivity and late maturity— which makes them highly vulnerable to intense and prolonged fishing.",
        "Rays are fished in marine waters under federal jurisdiction of the Gulf of Mexico, between 3 and 100 meters deep, mainly off Campeche and Tabasco.",
      ],
      embarcaciones:
        "The small-scale coastal ray fishery uses small boats up to 10.5 meters long, with an outboard engine of at most 115 rated horsepower. Two to three fishers work on board.",
      artesPesca:
        "The authorized gear is longlines (cimbras), gillnets and rubber-band or pneumatic spearguns; the latter may only be authorized in the state of Yucatán. The drifting longline in the marine zone allows at most 350 hooks, one hook per branch line, branch lines 5 to 7 meters long, a wire leader of at least 20 centimeters and a straight hook at least 64 millimeters long with a 22-millimeter gap, or a circle hook 45 millimeters long by 18 millimeters; it may be used outside a coastal strip of 18.53 kilometers (10 nautical miles) from the baseline used to measure the territorial sea. The bottom longline in the marine zone allows at most 500 hooks, with branch lines up to 5 meters long and the same leader and hook specifications. Each boat may use one bottom gillnet, at most 750 meters long and 50 meshes deep, of multifilament polyamide twine up to 2.4 millimeters thick or monofilament polyamide up to 2.1 millimeters thick, with a mesh of 152.4 millimeters (6 inches) or more. Nets and longlines may not be joined for use in series.",
      especiesObjetivo: [
        { nombre: "Southern stingray" },
        { nombre: "Spotted eagle ray" },
        { nombre: "Cownose ray" },
        { nombre: "Smooth butterfly ray" },
        { nombre: "Atlantic guitarfish" },
        { nombre: "Chupare stingray" },
        { nombre: "Roughtail stingray (no recorded common name)" },
      ],
      especiesAsociadas: [
        { nombre: "Gafftopsail catfish" },
        { nombre: "Atlantic sharpnose shark" },
        { nombre: "Bonnethead shark" },
        { nombre: "Lane snapper" },
        { nombre: "White grunt" },
        { nombre: "Blacktip shark" },
        { nombre: "Vermilion snapper" },
        { nombre: "Smooth puffer" },
        { nombre: "Barred grunt" },
        { nombre: "Gray snapper" },
        { nombre: "Cubera snapper" },
        { nombre: "Gray triggerfish" },
        { nombre: "Sand seatrout" },
        { nombre: "Blacknose shark" },
        { nombre: "Greater amberjack" },
        { nombre: "Northern red snapper" },
      ],
    },
    indicadores: {
      datosDestacados: [
        "Historically, more than 80% of production has come from Campeche, Tabasco and Veracruz.",
        "Catch composition by live weight and species in the Gulf of Mexico and Caribbean Sea: Hypanus americanus 75%, Aetobatus narinari 10%, Rhinoptera bonasus 7%, Gymnura micrura 4%, Pseudobatos lentiginosus 2%, Styracura schmardae 1% and Bathytoshia centroura less than 1%.",
      ],
      capturaPorEstado: [
        {
          titulo: "Ray catch in Tabasco, Campeche and Veracruz, 2005–2019",
          nota: "Series read from figure 2 of the National Fisheries Chart; annual values are approximate.",
        },
        {
          titulo: "Ray catch in Tamaulipas and Yucatán, 2005–2019",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "In marine organisms, environmental effects play an important role in biology and distribution. A change in a factor such as water temperature can disrupt the migrations, breeding aggregations and birthing seasons of many species, and affect fisheries in different ways.",
      "Environmental factors therefore need to be built into the assessment and management of the ray fishery in the Gulf of Mexico and Caribbean Sea.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "Official Mexican Standard NOM-029-PESC-2006, Responsible fishing of sharks and rays. Specifications for their use.",
        sustento: "DOF: 14/02/2007.",
      },
      { instrumento: "2. Fishery Management Plan", disposicion: "In progress." },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permit for sharks and marine finfish.",
        sustento: "Technical opinion of INAPESCA.",
      },
      { instrumento: "4. Minimum size" },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Longlines (cimbras), gillnets and rubber-band or pneumatic spearguns. Spearguns may only be authorized in the state of Yucatán.",
        sustento: "Sections 4.4.2.1, 4.4.2.2, 4.4.2.3 and 4.5.1 of NOM-029-PESC-2006.",
      },
      { instrumento: "6. Closed season" },
      { instrumento: "7. Quota" },
      { instrumento: "8. Fishing unit", disposicion: "Small boats.", sustento: "DOF: 14/02/2007." },
      { instrumento: "9. Current authorized effort" },
      {
        instrumento: "10. Fishing area",
        disposicion: "Fishing is prohibited: a) in closed areas and seasons; b) in a five-kilometer marine strip around the coral reef areas listed in Normative Appendix «E» of NOM-029-PESC-2006; c) in marine waters off the mouths of rivers and coastal lagoons, in an area bounded by a semicircle whose diameter spans the mouth of the water body and the adjacent shoreline up to 2.5 kilometers on each side of the mouth; and d) in a five-kilometer marine strip off the main sea turtle nesting beaches during the nesting seasons, beaches listed in Normative Appendix «B».",
        sustento: "Section 4.3.4 of NOM-029-PESC-2006.",
      },
    ],
    status: {
      cards: [
        { especie: "Southern stingray (Hypanus americanus)", zona: "Gulf of Mexico and Caribbean Sea" },
      ],
      estrategia: "Fishing effort control through commercial finfish permits, and regulation of fishing gear through NOM-029-PESC-2006.",
      tacticas: [
        "Fishing effort control through commercial finfish fishing permits",
        "Regulation of fishing gear under NOM-029-PESC-2006",
        "Areas closed to fishing: coral reefs, river and coastal lagoon mouths, and sea turtle nesting beaches",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "Apply the relevant management measures in the National Action Plan for the Management and Conservation of Sharks, Rays and Related Species (PANMCTR) and in NOM-029-PESC-2006.",
        avance: "No information",
      },
      {
        recomendacion: "Publish the Fishery Management Plan drawn up in a participatory way by INAPESCA, which sets out the management guidelines and strategies for this resource.",
        avance: "No information",
      },
      { recomendacion: "Do not increase fishing effort.", avance: "No information" },
    ],
  },
}

export default ficha
