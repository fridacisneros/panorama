import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { REC, SUSTENTO } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "Sea urchin",
  zona: "Pacific coast",
  captura: "1,400 tonnes",
  descripcion: "Red and purple sea urchins of rocky bottoms and kelp beds on the west coast of Baja California",
  ficha: {
    generalidades: {
      descripcion: [
        "Two species are harvested in the sea urchin fishery on the west coast of the Baja California Peninsula: red sea urchin (Strongylocentrotus franciscanus) and purple sea urchin (Strongylocentrotus purpuratus). They range from the US border to Punta Eugenia, Baja California Sur, including the islands next to the peninsula, on rocky bottoms associated with kelp beds, from the low-tide line (purple urchin) to 30 meters deep (red urchin). Although there is not enough harvest information, the sea urchin Tripneustes depressus lives on rocky reefs 3 to 30 meters deep; it occurs within the Gulf of California (29° N) and is common in the southern Gulf of California and along the Mexican coast and oceanic islands to the Galápagos, Ecuador.",
        "In Baja California, the sea urchin fishery is divided into four management zones: Zone I, from the US border to Punta Banda; Zone II, from Punta Banda to Punta Colonet; Zone III, from Punta Colonet to El Socorro (south of Bahía Falsa); and Zone IV, from El Socorro to Punta Blanca.",
      ],
      embarcaciones:
        "The sea urchin fishery uses small boats under 10.5 meters long with outboard engines of at most 115 horsepower, fitted with an air compressor to supply the diver. Three fishers take part (diver, line tender and boat operator) using «hookah» surface-supplied diving gear. Urchins are removed by hand with a metal hook or a pry tool («arrancador») to detach them from the rock.",
      especiesObjetivo: [{ nombre: "Red sea urchin" }, { nombre: "Purple sea urchin" }, { nombre: "Sea urchin (Tripneustes depressus)" }],
      especiesAsociadas: [
        { nombre: "Warty sea cucumber" },
        { nombre: "Wavy turban snail" },
        { nombre: "Turban snail" },
        { nombre: "Giant keyhole limpet" },
        { nombre: "Kellet's whelk" },
        { nombre: "Wavy turban (burgado)" },
        { nombre: "Abalone (green, pink, black, white and red)" },
      ],
    },
    indicadores: {
      datosDestacados: [
        "Baja California Sur has few official records between 2004 and 2007.",
        "On Isla Natividad there are records for red sea urchin, with a maximum catch of 60.5 tonnes in 2005 and 6.8 tonnes in 2007.",
      ],
      capturaPorEstado: [
        {
          titulo: "Red and purple sea urchin catch in Baja California, 1973–2020 (CONAPESCA)",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
          series: [{ estado: "Red sea urchin" }, { estado: "Purple sea urchin" }],
        },
      ],
      participacionApilada: {
        titulo: "State share and species composition",
        nota: "The length of the bar is the state's share of the national sea urchin catch (Baja California 100%) and the segments are the species composition within the state, adding up to 100%: red sea urchin 93.1% and purple sea urchin 6.9%.",
        estados: [{ especies: [{ especie: "Red sea urchin" }, { especie: "Purple sea urchin" }] }],
      },
    },
    ambiente: [
      "Between 2013 and 2015 an oceanographic phenomenon called «The Blob» formed between the Aleutians and the Gulf of Alaska, driven by a combination of three hydrometeorological variables: high atmospheric pressure, strong solar radiation and weak winds over the sea surface. This warmed the sea surface with extreme positive anomalies which, later carried south by the California Current, combined with the 2015-2016 «El Niño» off the Baja California Peninsula. Because sea urchin populations depend on primary production, from 2013 to 2015 the phenomenon inhibited nutrient transport to the detriment of primary production, lowering sea urchin population density.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "NOM-007-SAG/PESC-2015, to regulate the use of red and purple sea urchin populations in waters under federal jurisdiction of the Pacific Ocean off the west coast of Baja California.",
        sustento: "DOF: 24/06/2015.",
      },
      {
        instrumento: "2. Fishery Management Plan",
        disposicion: "Fishery Management Plan for red sea urchin (Strongylocentrotus franciscanus) and purple sea urchin (Strongylocentrotus purpuratus) on the Baja California Peninsula, Mexico.",
        sustento: "DOF: 20/12/2012.",
      },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permit or concession for sea urchin.",
        sustento: SUSTENTO.opinion2023,
      },
      {
        instrumento: "4. Minimum size",
        disposicion: "Red sea urchin: 8 centimeters test diameter. Purple sea urchin: 4.5 centimeters test diameter.",
        sustento: "Section 4.2 of NOM-007-SAG/PESC-2015 (DOF: 24/06/2015).",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Urchins are harvested by «hookah» surface-supplied diving. A metal hook or a pry tool («arrancador») may be used to detach them from the rock.",
        sustento: "Section 4.6 of NOM-007-SAG/PESC-2015 (DOF: 24/06/2015).",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "Red sea urchin (Strongylocentrotus franciscanus) in waters under federal jurisdiction of the Pacific Ocean off the west coast of Baja California, between the US border and the 28° 30' North parallel, from March 1 to June 30 every year.",
        sustento: "Notice establishing closed seasons and areas for fishing different species of aquatic fauna in waters under federal jurisdiction (DOF: 16/03/1994).",
      },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boat without a full deck, with an outboard engine of at most 115 rated horsepower and fitted with an air compressor to supply the diver. Urchins are harvested by «hookah» diving, with the help of a metal hook or a pry tool («arrancador»). The crew must be a diver, a pump or boat operator and a line tender.",
        sustento: "Sections 4.5, 4.6 and 4.8 of NOM-007-SAG/PESC-2015 (DOF: 24/06/2015). Article 4, Section XVII of the LGPAS (DOF: 19/01/2023).",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Baja California: 350 boats. Baja California Sur: 6 boats.",
        sustento: SUSTENTO.registro2021,
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction on the Pacific coast of Baja California, in the areas set out in commercial fishing permits, observing the guidelines of the Management Programs of Protected Natural Areas and the Fishery Refuge Zones published in the DOF.",
        sustento: SUSTENTO.permisoAnp,
      },
    ],
    status: {
      cards: [
        { especie: "Red sea urchin (Strongylocentrotus franciscanus)", zona: "Baja California" },
        { especie: "Purple sea urchin (Strongylocentrotus purpuratus)", zona: "Baja California" },
        {
          especie: "Red sea urchin (Strongylocentrotus franciscanus)",
          zona: "Baja California Sur — no recent catch records; not enough information to determine its population status",
        },
      ],
      estrategia: "Catch quota and harvest rate.",
      tacticas: [
        "Fishing effort control",
        "Minimum catch size",
        "Fixed seasonal spawning closure",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "Under the LGPAS and NOM-007-SAG/PESC-2015, do not increase fishing effort in the four management zones, except in some fishing areas without permits in force and in the southern part of zone IV (from Punta San Carlos to the 28th parallel), after an assessment by INAPESCA.",
        avance: "No information",
      },
      { recomendacion: "In areas with Depleted status, implement strategies to rebuild their populations.", avance: "No information" },
      {
        recomendacion: "Grant purple sea urchin (Strongylocentrotus purpuratus) fishing permits to permit holders who request them and hold a commercial red sea urchin (Strongylocentrotus franciscanus) permit, in the same harvest areas.",
        avance: "No information",
      },
      REC.nuevasZonas,
      {
        recomendacion: "Implement a fishery monitoring program through truthful and reliable completion of fishing logbooks, under the LGPAS and NOM-007-SAG/PESC-2015.",
        avance: "No information",
      },
      {
        recomendacion: "Implement the zoning and management program by defined area, with emphasis on the Baja California region, to promote integrated fishing zones for commercially important benthic or semi-sessile resources, so that a single permit holder or organization can use all the resources in the same fishing zone.",
        avance: "No information",
      },
    ],
  },
}

export default ficha
