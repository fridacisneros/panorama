import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { SUSTENTO } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "Pacific mullet",
  zona: "Pacific coast",
  captura: "10,520 tonnes",
  descripcion: "Mullets (family Mugilidae) caught with gillnets and cast nets in bays and coastal lagoons throughout the Mexican Pacific",
  ficha: {
    generalidades: {
      descripcion: [
        "Mullets belong to the family Mugilidae, order Mugiliformes. In Mexico they are known as lisa, liseta, lebrancha, lisa blanca, lisa criolla, lisa cabezuda and lisa macho. They occur on both coasts of the Americas, and in the Pacific they range from the Gulf of California to Chile.",
        "They are benthic shelf species living over muddy bottoms in brackish lagoons and estuaries; they sometimes enter rivers, but are typically marine along sandy coasts and in tide pools, bays and coastal lagoons, where they spend much of their lives. The mullet fishery takes place within the coastal lagoons and along the coastline of every Mexican Pacific state. They are tropical and subtropical species.",
      ],
      embarcaciones: "Small boats are used, staying close to the coastline and mainly inside bays and coastal lagoons.",
      artesPesca: "The main gear is gillnets and cast nets.",
      especiesObjetivo: [
        { nombre: "Striped (flathead grey) mullet" },
        { nombre: "White mullet (formerly Mugil curema)" },
        { nombre: "Hospe mullet" },
      ],
      especiesAsociadas: [
        { nombre: "California needlefish" },
        { nombre: "Sharpnose anchovy" },
        { nombre: "Blue bobo (sixfinger threadfin)" },
        { nombre: "California corbina" },
        { nombre: "Bullseye puffer" },
        { nombre: "Humpback grunt" },
        { nombre: "Bronze-striped grunt" },
        { nombre: "Guatemalan sea catfish" },
        { nombre: "Mexican goatfish" },
        { nombre: "Bigscale goatfish" },
        { nombre: "Golden jack" },
        { nombre: "Pacific salema" },
        { nombre: "Green jack" },
        { nombre: "Shortfin corvina" },
        { nombre: "Squint-eyed croaker" },
        { nombre: "Armed snook" },
        { nombre: "Mexican moonfish" },
        { nombre: "Whitefin trevally" },
        { nombre: "Pacific bumper" },
        { nombre: "Pacific ladyfish" },
        { nombre: "Peruvian mojarra" },
        { nombre: "Yellowfin mojarra" },
        { nombre: "Curran's mojarra" },
        { nombre: "Golden mojarra" },
        { nombre: "Graceful mojarra" },
        { nombre: "Shortjaw leatherjacket" },
        { nombre: "Threadfin bonefish" },
        { nombre: "Little snook" },
        { nombre: "Black snook" },
        { nombre: "Panamic grunt" },
        { nombre: "White grunt (roncacho)" },
        { nombre: "Milkfish" },
        { nombre: "Pacific anchoveta" },
        { nombre: "Pacific thread herring" },
      ],
    },
    indicadores: {
      datosDestacados: [
        "The mullet fishery takes place within coastal lagoons and along the coastline of every Mexican Pacific state.",
        "Sinaloa has the largest mullet catch, about 3,150 tonnes in 2020.",
        "Authorized nominal effort totals 78 boats, concentrated in Baja California Sur (30), Sonora (18), Baja California (16) and Colima (12).",
      ],
      capturaPorEstado: [
        {
          titulo: "Mullet catch in Baja California, Baja California Sur and Sonora, 1980–2020 (CONAPESCA)",
          nota: "Series read from figure 1A of the National Fisheries Chart; annual values are approximate.",
        },
        {
          titulo: "Mullet catch in Sinaloa and Nayarit, 1980–2020 (CONAPESCA)",
          nota: "Series read from figure 1B of the National Fisheries Chart; annual values are approximate.",
        },
        {
          titulo: "Mullet catch in Jalisco, Colima and Michoacán, 1980–2020 (CONAPESCA)",
          nota: "Series read from figure 1C of the National Fisheries Chart; annual values are approximate.",
        },
        {
          titulo: "Mullet catch in Guerrero, Oaxaca and Chiapas, 1980–2020 (CONAPESCA)",
          nota: "Series read from figure 1D of the National Fisheries Chart; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "In general, temperature is one of the variables affecting fish distribution, abundance, growth and reproduction, though not the only one, as food is another important variable. Higher sea temperatures are known to reduce the availability and abundance of the resource because of food scarcity, since warm waters are oligotrophic and nutrient-poor, which would cause fish to move to other areas with more favorable conditions.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "NOM-016-SAG/PESC-2014, to regulate fishing for striped mullet and white mullet in waters under federal jurisdiction of the Gulf of Mexico and Caribbean Sea, and of the Pacific Ocean, including the Gulf of California.",
        sustento: "DOF: 29/07/2015.",
      },
      { instrumento: "2. Fishery Management Plan" },
      { instrumento: "3. Type of access", disposicion: "Commercial fishing permit for mullet.", sustento: SUSTENTO.opinion2023 },
      {
        instrumento: "4. Minimum size",
        disposicion: "30 centimeters total length for striped mullet. 28 centimeters total length for white mullet.",
        sustento: "Section 4.2.1 of NOM-016-SAG/PESC-2014 (DOF: 29/07/2015).",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Gillnets. In waters under federal jurisdiction along the Pacific Ocean coast, including the Gulf of California, the mesh must be at least 80 millimeters (3 1/2 inches) for striped mullet and at least 71 millimeters (2 3/4 inches) for white mullet.",
        sustento: "Sections 4.3, 4.3.1 and 4.4 of NOM-016-SAG/PESC-2014 (DOF: 29/07/2015).",
      },
      {
        instrumento: "6. Closed season",
        disposicion: "White mullet (Mugil curema): from April 1 to June 30 in Baja California, Baja California Sur, Sonora, Sinaloa, Nayarit and Jalisco; from May 15 to July 15 in Colima, Michoacán, Guerrero, Oaxaca and Chiapas. Striped mullet (Mugil cephalus): from December 1 to January 31 in Baja California, Baja California Sur, Sonora, Sinaloa, Nayarit and Jalisco; from November 1 to December 31 in Colima, Michoacán, Guerrero, Oaxaca and Chiapas.",
        sustento: "Notice establishing closed seasons and areas for fishing different species of aquatic fauna in waters under federal jurisdiction of Mexico (DOF: 16/03/1994).",
      },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boats fitted with an outboard engine of up to 55.95 kilowatts (75 horsepower).",
        sustento: "Section 4.4 of NOM-016-SAG/PESC-2014 (DOF: 29/07/2015). Article 4, Section XVII of the LGPAS (DOF: 19/01/2023).",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Baja California: 16 boats. Baja California Sur: 30 boats. Sonora: 18 boats. Sinaloa: 2 boats. Colima: 12 boats.",
        sustento: SUSTENTO.registro2021,
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction and coastal lagoons along the Mexican Pacific coast, as set out in commercial fishing permits, observing the guidelines of the Management Programs of Protected Natural Areas and the Fishery Refuge Zones published in the DOF.",
        sustento: "Commercial fishing permit.",
      },
    ],
    status: {
      cards: [
        {
          especie: "Mullets (Mugilidae)",
          zona: "Baja California Sur, Sinaloa, Nayarit, Jalisco, Colima and Chiapas",
        },
        { especie: "Mullets (Mugilidae)", zona: "Baja California, Sonora, Guerrero and Oaxaca" },
      ],
      estrategia: "Harvest rate that keeps the populations maximally sustainably fished.",
      tacticas: [
        "Fishing effort control",
        "Minimum catch size",
        "Fixed seasonal spawning closure",
        "Regulation of fishing gear and methods",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "As provided in the LGPAS and NOM-016-SAG/PESC-2014, do not increase current fishing effort.",
        avance: "No information",
      },
      {
        recomendacion: "Implement zoning and management programs by fishing zones and/or regions, as provided in the LGPAS and NOM-016-SAG/PESC-2014.",
        avance: "No information",
      },
      { recomendacion: "Update NOM-016-SAG/PESC-2014.", avance: "No information" },
      { recomendacion: "Update the closed seasons by region, after a technical opinion by INAPESCA.", avance: "No information" },
      {
        recomendacion: "Comply with NOM-064-SAG/PESC/SEMARNAT-2013 on the fishing systems, methods and techniques prohibited in waters under federal jurisdiction of Mexico.",
        avance: "No information",
      },
      {
        recomendacion: "Implement a fishery monitoring program through truthful and reliable completion of fishing logbooks, as provided in the LGPAS and NOM-016-SAG/PESC-2014.",
        avance: "No information",
      },
    ],
  },
}

export default ficha
