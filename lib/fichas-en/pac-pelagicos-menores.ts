import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Small pelagics",
  zona: "Pacific coast",
  captura: "810,000 tonnes",
  descripcion: "Complex of sardines, anchovy, mackerel and related species caught with purse seines by large vessels in northwestern Mexico",
  ficha: {
    generalidades: {
      descripcion: [
        "The fishing grounds are in marine waters under federal jurisdiction in northwestern Mexico, including the Gulf of California and the west coast of the Baja California Peninsula. By region of operation and landing port, the fleets are those of Ensenada (Baja California); San Carlos and Adolfo López Mateos, in Bahía Magdalena (Baja California Sur); Guaymas and Yavaros (Sonora); and Mazatlán (Sinaloa-Nayarit).",
        "The west coast of the Baja California Peninsula forms fishing region A. The coasts of the Gulf of California, Sinaloa, Nayarit and Jalisco (up to the 20° N parallel) form fishing region B. The marine zone from the 20°00' North parallel to the border with Guatemala (from northern Jalisco to Chiapas) forms region C.",
      ],
      embarcaciones:
        "The commercial catch is made by large vessels (>50 tonnes) fitted with a purse seine with purse line, a skiff, and at most nine or ten crew. The most common vessels today are 25–28 meters long with 141–180 tonnes of hold capacity (37.9%), followed by those over 180 tonnes (33.6%) and, lastly, those 23–25 meters long with 101–140 tonnes of hold capacity (28.5%).",
      especiesObjetivo: [
        { nombre: "Pacific sardine" },
        { nombre: "Northern anchovy" },
        { nombre: "Pacific thread herring" },
        { nombre: "Slender thread herring" },
        { nombre: "Middling thread herring" },
        { nombre: "Chub mackerel" },
        { nombre: "Pacific anchoveta" },
        { nombre: "Round herring" },
        { nombre: "Jack mackerel" },
        { nombre: "Leatherjackets (sardina piña)" },
      ],
    },
    indicadores: {
      datosDestacados: [
        "Small pelagics account for up to 50% of the national catch by landed weight and just under 10% of its economic value.",
        "Sonora contributes the most, 65.0%, followed by Sinaloa (13.2%), Baja California (12.1%) and Baja California Sur (9.7%).",
        "There are permits in force for 94 large vessels: 48 in Sonora, 12 in Sinaloa, 28 in Baja California and 6 in Baja California Sur.",
        "The catch goes to fishmeal and fish oil (75–80%), canned products for direct human consumption (15%) and fresh frozen (5–10%).",
      ],
      capturaPorEstado: [
        {
          titulo: "Small pelagics catch by fleet, 1970–2020 (thousand tonnes)",
          nota: "Series read from figure 1 of the National Fisheries Chart; annual values are approximate.",
          series: [{ estado: "Total" }, null, null, null, null],
        },
      ],
    },
    ambiente: [
      "The species in this resource are highly variable; their abundance and availability respond strongly to environmental variability (El Niño and La Niña events). Small pelagic populations also undergo major low-frequency changes (over 20 to 60 years).",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "NOM-003-SAG/PESC-2018, to regulate the use of small pelagic fish species with purse seiners in waters under federal jurisdiction of the Pacific Ocean, including the Gulf of California.",
        sustento: "DOF: 12/03/2019.",
      },
      {
        instrumento: "2. Fishery Management Plan",
        disposicion: "Agreement publishing the Fishery Management Plan for the Small Pelagics Fishery (sardines, anchovies, mackerel and related species) of Northwestern Mexico.",
        sustento: "DOF: 08/11/2012.",
      },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permit (or concession) for small pelagics.",
        sustento: "Technical opinion of INAPESCA.",
      },
      {
        instrumento: "4. Minimum size",
        disposicion: "Pacific sardine (Sardinops sagax): 150 mm standard length. Thread herring (Opisthonema spp): 160 mm standard length (140 mm in the southern Gulf of California). Northern anchovy (Engraulis mordax): 100 mm standard length. Maximum allowed share below minimum size: 33% for Pacific sardine, 38% for thread herring and 46% for anchovy.",
        sustento: "Sections 4.2, 4.2.1, 4.2.2 and 4.2.3 of NOM-003-SAG/PESC-2018 (DOF: 12/03/2019); Regulatory agreement (DOF: 08/10/2019).",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Large vessels fitted with a purse seine with purse line, a skiff and at most 10 crew. Nets 360 to 650 meters long and 40 to 100 meters deep, with 13 to 25 millimeter mesh. Sets are made during the dark of the moon (22 to 26 days centered on the new moon).",
        sustento: "NOM-003-SAG/PESC-2018 (DOF: 12/03/2019); Fishery Management Plan (DOF: 08/11/2012).",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "INAPESCA may recommend closed seasons and areas for the different species based on biological and fishery assessments, to be announced through regulatory Agreements published in the DOF.",
        sustento: "Section 4.6 of NOM-003-SAG/PESC-2018 (DOF: 12/03/2019).",
      },
      {
        instrumento: "7. Quota",
        disposicion: "Applies only as set by the Small Pelagics Fishery Management Plan and NOM-003-SAG/PESC-2018.",
        sustento: "Technical opinion of INAPESCA; to be announced through a regulatory Agreement published in the DOF.",
      },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Large vessels (>50 tonnes) fitted with a purse seine with purse line, a skiff and at most 10 crew.",
        sustento: "NOM-003-SAG/PESC-2018 (DOF: 12/03/2019).",
      },
      {
        instrumento: "9. Current authorized effort",
        disposicion: "48 vessels based in Sonora (Guaymas and Yavaros), 12 in Sinaloa (Mazatlán), 28 in Baja California (Ensenada) and 6 in Baja California Sur (Bahía Magdalena). Closed register in Sonora and Sinaloa.",
        sustento: "Section 4.14 of NOM-003-SAG/PESC-2018 (DOF: 12/03/2019). Technical opinion of INAPESCA.",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction in northwestern Mexico (Gulf of California, west coast of Baja California and Baja California Sur, including inside Bahía Magdalena), observing the management programs of the Biosphere Reserves and no-fishing areas (bay mouths, coastal lagoons and estuaries).",
        sustento: "NOM-003-SAG/PESC-2018 (DOF: 12/03/2019) and several Protected Natural Area decrees.",
      },
    ],
    status: {
      cards: [
        {
          especie: "Pacific sardine, thread herring, chub mackerel, Pacific anchoveta and northern anchovy",
          zona: "Gulf of California (Sonora and Sinaloa)",
        },
        { especie: "Pacific sardine (Sardinops sagax)", zona: "Ensenada, Baja California" },
        { especie: "Northern anchovy (Engraulis mordax)", zona: "Ensenada, Baja California" },
        { especie: "Small pelagics", zona: "Bahía Magdalena, Baja California Sur" },
      ],
      estrategia: "For Pacific sardine, thread herring and chub mackerel, an Annual Allowable Catch is set that cannot exceed the acceptable biological catch, estimated with a maximum sustainable yield harvest control rule. For the other species, the Annual Allowable Catch equals the average catch of the last three years.",
      tacticas: [
        "Fishing effort control (number of commercial fishing vessels)",
        "Minimum legal size, with a maximum percentage of bycatch below that size",
        "Regulation of fishing gear and methods",
        "Suspension of fishing by area and/or time",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "Do not increase the number of fishing permits in areas where the stock is fished at Maximum Sustainable Yield.",
        avance: "No information",
      },
      {
        recomendacion: "Set the Annual Allowable Catch Volume, tied to the acceptable biological catch, for each small pelagic stock at the level estimated for that stock.",
        avance: "No information",
      },
      {
        recomendacion: "Track catches through the season to check whether any stock is close to reaching its Annual Allowable Catch Volume or the share below the legal minimum size and, if so, publish a notice in the DOF suspending fishing.",
        avance: "No information",
      },
      {
        recomendacion: "In the region with development potential, make use of that potential through new permits, always backed by a Technical Opinion of INAPESCA on biological availability and technical feasibility.",
        avance: "No information",
      },
      { recomendacion: "Formalize the Fishing Subcommittees and make them operational.", avance: "No information" },
      { recomendacion: "Explore new areas with fishing potential south of the 20° North parallel.", avance: "No information" },
      {
        recomendacion: "Promote an onboard scientific observer program to assess the fishery's impact on associated species.",
        avance: "No information",
      },
      {
        recomendacion: "Do not allow fleets to move between the Baja California Peninsula regions and the Gulf of California (Sonora-Sinaloa) regions, except with express, temporary authorization from the fisheries authority for operational and maintenance reasons.",
        avance: "No information",
      },
      { recomendacion: "Implement the research lines set out in the Fishery Management Plan.", avance: "No information" },
    ],
  },
}

export default ficha
