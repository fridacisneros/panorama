import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Abalone",
  zona: "Pacific coast",
  captura: "128 tonnes",
  descripcion: "Gastropods of the family Haliotidae from rocky areas and kelp beds, of great commercial importance on the west coast of Baja California",
  ficha: {
    generalidades: {
      descripcion: [
        "Abalones are gastropods of the family Haliotidae that live in rocky areas, mainly associated with kelp beds and seagrasses, as well as with sea urchin populations and other benthic organisms with which they share trophic relationships of protection and competition for substrate and food. They are nocturnal and avoid light, have separate sexes (dioecious) and external fertilization. Mexico's abalone species occur only on the west coast of the Baja California Peninsula and are of great commercial importance.",
        "The abalone fishery is one of the most important activities on the west coast of the Baja California Peninsula, from the US border to Isla Margarita in Baja California Sur. Fisheries management is specific to fishing zones I, II, III and IV, established in NOM-005-PESC-1993.",
      ],
      embarcaciones:
        "Fishing is done from a small boat with an outboard engine and «hookah» surface-supplied diving gear. Abalone is removed by hand with a graduated pry bar and collected in a catch bag («jaba»). Three fishers take part: diver, line tender and boat operator.",
      especiesObjetivo: [
        { nombre: "Green abalone" },
        { nombre: "Pink abalone" },
        { nombre: "Black abalone" },
        { nombre: "White abalone" },
        { nombre: "Red abalone" },
      ],
      especiesAsociadas: [
        { nombre: "Wavy turban snail" },
        { nombre: "Turban snail" },
        { nombre: "Red sea urchin" },
        { nombre: "Purple sea urchin" },
        { nombre: "Warty sea cucumber" },
        { nombre: "Giant keyhole limpet" },
        { nombre: "Kellet's whelk" },
        { nombre: "Wavy turban (burgado)" },
      ],
    },
    indicadores: {
      indicadoresClave: [
        { etiqueta: "Green abalone", unidad: "of the catch over the last ten years" },
        { etiqueta: "Pink abalone", unidad: "of the catch over the last ten years" },
        { etiqueta: "White abalone", unidad: "of the catch over the last ten years" },
        { etiqueta: "Black abalone", unidad: "of the catch over the last ten years" },
        { etiqueta: "Red abalone", unidad: "of the catch over the last ten years" },
      ],
      capturaPorEstado: [
        {
          titulo: "Abalone catch (meat weight) by state, 2000–2020 (CONAPESCA)",
          nota: "Series read from figure 1 of the 2023 National Fisheries Chart (abalone catch in meat weight for Baja California and Baja California Sur, 2000-2020, CONAPESCA); annual values are approximate.",
        },
      ],
      participacionApilada: {
        titulo: "State shares and species composition",
        nota: "The length of each bar is the state's share of the national abalone catch (Baja California Sur 65%, Baja California 35%) and the segments are the species composition within that state, adding up to 100% in each row. Black and red abalone make up 0.3% and 0.2% of the Baja California catch, so their segments are barely visible; their exact figures are in the boxes above.",
        estados: [
          { especies: [{ especie: "Green abalone" }, { especie: "Pink abalone" }] },
          {
            especies: [
              { especie: "Green abalone" },
              { especie: "Pink abalone" },
              { especie: "Black abalone" },
              { especie: "Red abalone" },
            ],
          },
        ],
      },
    },
    ambiente: [
      "Positive sea temperature anomalies associated with El Niño–Southern Oscillation have negative effects on abalone bank communities. Abalones are highly sensitive to temperature changes caused by climate events such as «El Niño», with negative effects on abalone larvae —which tolerate high temperatures poorly— and on giant kelp beds (Macrocystis pyrifera), with the resulting loss of food and lower recruitment success. The warm northern ocean events («The Blob»), which occurred for the first time from 2013 to 2015, hurt abalone populations on the Baja California Peninsula by inhibiting nutrient transport and lowering primary production. During El Niño–Southern Oscillation periods, bad weather reduces effective fishing days from Alaska (United States) to Baja California Sur.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "NOM-005-PESC-1993, to regulate the use of the populations of the different abalone species in waters under federal jurisdiction of the Baja California Peninsula.",
        sustento: "DOF: 21/12/1993.",
      },
      { instrumento: "2. Fishery Management Plan", disposicion: "In progress." },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permit for abalone.",
        sustento: "Technical opinion of INAPESCA. Article 36, Section III of the LGPAS (DOF: 19/01/2023).",
      },
      {
        instrumento: "4. Minimum size",
        disposicion: "Zone I: 165 mm red abalone; 150 mm green abalone; 140 mm pink and white abalone; 120 mm black abalone. Zone II: 145 mm green abalone; 135 mm pink and white abalone; 120 mm black abalone. Zone III: 140 mm green abalone; 130 mm pink abalone. Zone IV: 120 mm green abalone; 110 mm pink abalone.",
        sustento: "Section 3.4 of NOM-005-PESC-1993 (DOF: 21/12/1993).",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "«Hookah» surface-supplied diving; abalone is collected by hand in a catch bag («jaba») using a graduated pry bar certified by the Ministry of Agriculture.",
        sustento: "NOM-005-PESC-1993 (DOF: 21/12/1993).",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "Zone I: from August 1 to December 31 every year. Zone II: from September 1 to January 31 every year. Zone III: from September 1 to January 31 every year. Zone IV: from October 1 to February 28 every year.",
        sustento: "Agreement amending the abalone closure set in the notice of closed seasons and areas published in the DOF on March 16, 1994 (DOF: 07/07/2021).",
      },
      {
        instrumento: "7. Quota",
        disposicion: "Variable annual catch quota by species and fishing zone.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boat with an outboard engine and «hookah» surface-supplied diving gear. Abalone is removed by hand with a graduated pry bar certified by the Ministry of Agriculture, marked with the minimum catch size for each species. Three fishers take part: diver, line tender and boat operator.",
        sustento: "NOM-005-PESC-1993 (DOF: 21/12/1993). Article 4, Section XVII of the LGPAS (DOF: 19/01/2023).",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Baja California: 141 boats. Baja California Sur: 205 boats.",
        sustento: "Registers of Commercial Fishing Permits and Concessions authorized and recorded in the Fisheries Administration System in December 2021.",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction of the Pacific Ocean off the west coast of the Baja California Peninsula: kelp forests, rocky reefs and the areas set out in fishing permits.",
        sustento: "Commercial fishing permits.",
      },
    ],
    status: {
      cards: [
        { especie: "Green abalone (Haliotis fulgens)", zona: "Baja California Peninsula" },
        { especie: "Pink abalone (Haliotis corrugata)", zona: "Baja California Peninsula" },
      ],
      estrategia: "Variable annual catch quota by species and fishing area, estimated from management goals based on limit and target reference points.",
      tacticas: [
        "Fishing effort control",
        "Minimum catch size by species and fishing area",
        "Fixed seasonal spawning closure by area",
        "Regulation of fishing gear and methods",
        "Fishery refuge zones",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "Under the LGPAS and NOM-005-PESC-1993, do not increase fishing effort anywhere along the Pacific coast of the Baja California Peninsula.",
        avance: "No information",
      },
      {
        recomendacion: "Quotas for users who already hold a commercial fishing permit will be allocated as follows: (a) submit a quota request to CONAPESCA, preferably three months before the season opens; (b) INAPESCA will send CONAPESCA the work program for the assessment study and the logistical support needed from users; and (c) once the assessment is done, INAPESCA will issue the corresponding technical assessment.",
        avance: "No information",
      },
      {
        recomendacion: "If INAPESCA studies find a population to be depleted, INAPESCA will issue a technical opinion with recommendations and strategies for its recovery.",
        avance: "No information",
      },
      {
        recomendacion: "Implement zoning and management programs by region and/or defined areas, as provided in the LGPAS and NOM-005-PESC-1993.",
        avance: "No information",
      },
      {
        recomendacion: "Implement a fishery monitoring program through truthful and reliable completion of fishing logbooks.",
        avance: "No information",
      },
      {
        recomendacion: "To ensure divers' safety, limit diving to depths of less than 30 meters, as set in NOM-014-SAG/PESC-2015 (section 4.11, paragraph e).",
        avance: "No information",
      },
      {
        recomendacion: "Promote integrated fishing zones for commercially important benthic or semi-sessile resources, so that a single permit holder or organization can use all the resources in the same fishing zone.",
        avance: "No information",
      },
    ],
  },
}

export default ficha
