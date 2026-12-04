import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { SUSTENTO } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "Pacific snook",
  zona: "Pacific coast",
  captura: "1,340 tonnes",
  descripcion: "Snooks (family Centropomidae) caught with gillnets in coastal lagoons, estuaries and river mouths of the Mexican Pacific",
  ficha: {
    generalidades: {
      descripcion: [
        "Snooks belong to the family Centropomidae and occur along the tropical coastal waters of the Americas. They live in estuarine and coastal ecosystems and tolerate wide changes in salinity, so they are considered euryhaline. They live over sand, mud and gravel bottoms in bays, estuaries, coastal lagoons and the lower reaches of freshwater rivers and streams with mangroves in the tropics of the Americas.",
        "Catch statistics place snook off every Mexican Pacific state; however, Centropomidae species are tropical and, when temperatures rise, snook appear in Baja California, Baja California Sur and Sonora. The main fishing areas are coastal lagoons, estuaries, river mouths, bays and coasts.",
      ],
      embarcaciones:
        "Snook is caught from small panga or canoe-type boats of wood or fiberglass, propelled by oars and outboard engines, usually of low power, under 25 horsepower. The crew is 2 to 3 fishers, who spend an average of 5 hours on each fishing trip.",
      artesPesca: "Surface gillnets of various sizes are the most common gear and, to a lesser extent, the piola (handline).",
      especiesObjetivo: [
        { nombre: "Armed snook" },
        { nombre: "Blackfin snook" },
        { nombre: "Black snook" },
        { nombre: "Little snook (constantino)" },
        { nombre: "White snook (garabato)" },
      ],
      especiesAsociadas: [
        { nombre: "California needlefish" },
        { nombre: "Chihuil sea catfish" },
        { nombre: "Tete sea catfish" },
        { nombre: "Yellow bobo" },
        { nombre: "Blue bobo" },
        { nombre: "Mexican barracuda" },
        { nombre: "Elongate croaker" },
        { nombre: "Yellowfin croaker" },
        { nombre: "Humpback grunt" },
        { nombre: "Latin grunt" },
        { nombre: "Burrito grunt" },
        { nombre: "Elongated grunt" },
        { nombre: "Spottail grunt" },
        { nombre: "Spotted grouper" },
        { nombre: "Pacific ladyfish" },
        { nombre: "Bigscale goatfish" },
        { nombre: "Golden jack" },
        { nombre: "Pacific salema" },
        { nombre: "Yellowfin surgeonfish" },
        { nombre: "Green jack" },
        { nombre: "Squint-eyed croaker" },
        { nombre: "Mexican moonfish" },
        { nombre: "Pacific bumper" },
        { nombre: "Pacific crevalle jack" },
        { nombre: "Bigeye trevally" },
        { nombre: "White mullet" },
        { nombre: "Striped (flathead grey) mullet" },
        { nombre: "Bonefish" },
        { nombre: "Peruvian mojarra" },
        { nombre: "Yellowfin mojarra" },
        { nombre: "Dow's mojarra" },
        { nombre: "Pacific porgy" },
        { nombre: "Gafftopsail pompano" },
        { nombre: "Mullet snapper" },
        { nombre: "Pacific dog snapper" },
        { nombre: "Leatherjack" },
        { nombre: "Milkfish" },
      ],
    },
    indicadores: {
      datosDestacados: [
        "When temperatures rise, snook range extends to Baja California, Baja California Sur and Sonora.",
        "Nayarit has historically been the main producer, with a peak of 1,250 tonnes in 2017.",
        "Sea surface temperature explained 48% of the variability in catch per unit effort, with a negative trend.",
      ],
      capturaPorEstado: [
        {
          titulo: "Snook catch in Baja California, Baja California Sur and Sonora, 2000–2020 (CONAPESCA)",
          nota: "Series read from figure 1A of the National Fisheries Chart; annual values are approximate.",
        },
        {
          titulo: "Snook catch in Sinaloa and Nayarit, 2000–2020 (CONAPESCA)",
          nota: "Series read from figure 1B of the National Fisheries Chart; annual values are approximate.",
        },
        {
          titulo: "Snook catch in Jalisco, Colima and Michoacán, 2000–2020 (CONAPESCA)",
          nota: "Series read from figure 1C of the National Fisheries Chart; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "Rises and falls in snook (Centropomus spp) catches reflect seasonal environmental changes and the effects of El Niño and La Niña. Dry years also affect reproduction, since coastal lagoons that close off need heavy rain to open their mouths so that males can leave the lagoons to meet the females that live at sea. The correlation between sea surface temperature and snook catch per unit effort has been analyzed, finding a negative trend in which sea surface temperature explained 48% of the variability.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "NOM-060-SAG/PESC-2016, responsible fishing in inland freshwater bodies under the jurisdiction of Mexico. NOM-064-SAG/PESC/SEMARNAT-2013, on the fishing systems, methods and techniques prohibited in waters under federal jurisdiction of Mexico.",
        sustento: "DOF: 19/09/2016 and DOF: 21/01/2015.",
      },
      {
        instrumento: "2. Fishery Management Plan",
        disposicion: "Agreement issuing the Fishery Management Plan for white snook (Centropomus viridis), Colorado snapper (Lutjanus colorado) and corvinas in Marismas Nacionales, Nayarit and southern Sinaloa.",
        sustento: "DOF: 12/04/2021.",
      },
      { instrumento: "3. Type of access", disposicion: "Commercial fishing permit for marine finfish.", sustento: SUSTENTO.opinion2023 },
      { instrumento: "4. Minimum size" },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "For Centropomidae species (snooks and fat snook): gillnets of nylon or other polyamide monofilament or multifilament, at least 0.3 millimeters thick, with a minimum mesh of 127.0 millimeters (5 inches), at most 50 meters long, at most 5 meters deep (50 meshes) and a hanging ratio of at least 50%. Nets may not be fished for more than twelve continuous hours a day, and must be checked at least once every twelve hours.",
        sustento: "Sections 4.2.2.1 and 4.2.9, Section I (paragraph f) of NOM-060-SAG/PESC-2016 (DOF: 19/09/2016).",
      },
      { instrumento: "6. Closed season" },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boats with a maximum overall length of 10.5 meters, without a full deck and with an outboard engine of up to 55.95 kilowatts (75 horsepower), or without an engine. Gillnets with the specifications given for the authorized gear.",
        sustento: "Sections 4.2.1 and 4.2.2.1, Section I (paragraph f) of NOM-060-SAG/PESC-2016 (DOF: 19/09/2016). Article 4, Section XVII of the LGPAS (DOF: 19/01/2023).",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "There are no commercial fishing permits or concessions specific to snook (it is covered by the region's commercial marine or estuarine finfish permit).",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction adjacent to Baja California, Baja California Sur, Sonora, Sinaloa, Nayarit, Colima, Jalisco, Michoacán, Guerrero, Oaxaca and Chiapas, as set out in commercial fishing permits, observing the guidelines of the Management Programs of Protected Natural Areas and the Fishery Refuge Zones published in the DOF.",
        sustento: "Commercial fishing permit.",
      },
    ],
    status: {
      cards: [
        { especie: "Snook (Centropomus spp)", zona: "Mexican Pacific coast" },
      ],
      estrategia: "Harvest rate that keeps the populations maximally sustainably fished.",
      tacticas: [
        "Fishing effort control",
        "Minimum catch size",
        "Regulation of fishing gear",
        "Seasonal spawning closure",
        "Fishery refuge zones",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "As provided in the LGPAS and NOM-060-SAG/PESC-2016, do not increase current fishing effort.",
        avance: "No information",
      },
      { recomendacion: "Prepare and publish the Official Mexican Standard to regulate the fishing of the resource.", avance: "No information" },
      {
        recomendacion: "Implement zoning and management programs for snook in the Mexican Pacific, as provided in the LGPAS and NOM-060-SAG/PESC-2016.",
        avance: "No information",
      },
      {
        recomendacion: "Implement a fishery monitoring program through truthful and reliable completion of fishing logbooks, as provided in the LGPAS and NOM-060-SAG/PESC-2016.",
        avance: "No information",
      },
      {
        recomendacion: "Comply with NOM-064-SAG/PESC/SEMARNAT-2013 on the fishing systems, methods and techniques prohibited in waters under federal jurisdiction of Mexico.",
        avance: "No information",
      },
      { recomendacion: "Carry out studies to regulate fishing gear.", avance: "No information" },
    ],
  },
}

export default ficha
