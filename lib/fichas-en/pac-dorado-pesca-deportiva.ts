import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Dolphinfish (sport fishing)",
  zona: "Pacific coast",
  descripcion: "Migratory epipelagic species reserved for sport and recreational fishing within a 50-nautical-mile strip, caught with rod and reel from Baja California Sur to Chiapas",
  ficha: {
    generalidades: {
      descripcion: [
        "The dolphinfish (mahi-mahi) is a migratory epipelagic species found in tropical and subtropical seas worldwide. It gathers around drifting objects, a behavior exploited near river mouths, where a wide variety of floating objects is easy to find. The resource is reserved for sport fishing within a strip of 50 nautical miles from the baseline used to measure the Territorial Sea. It is caught mainly from Baja California Sur and central Sonora to Chiapas.",
      ],
      embarcaciones:
        "Sport fishing around the mouth of the Gulf of California is done from different types of boats, usually fast, 6 to 18 meters long, ranging from pangas with outboard engines to yachts with engines of more than 250 horsepower and more than 12 gross registered tonnes. Given the range of these boats, sport fishing is done in day trips usually limited to 25 to 30 nautical miles.",
      artesPesca:
        "Rod and reel are used, with bait (live or dead) or lures of different materials. A fishing trip lasts 8 hours on average and usually takes place during the day.",
      especiesObjetivo: [
        { nombre: "Common dolphinfish (mahi-mahi)" },
        { nombre: "Striped marlin" },
        { nombre: "Black marlin" },
        { nombre: "Indo-Pacific blue marlin" },
        { nombre: "Indo-Pacific sailfish" },
      ],
      especiesAsociadas: [
        { nombre: "Wahoo" },
        { nombre: "Black skipjack" },
        { nombre: "Skipjack tuna" },
        { nombre: "Striped bonito" },
        { nombre: "Roosterfish" },
        { nombre: "Chub mackerel" },
        { nombre: "Yellowfin tuna" },
      ],
    },
    indicadores: {
      datosDestacados: [
        "The resource is reserved for sport fishing within a strip of 50 nautical miles from the baseline used to measure the Territorial Sea.",
        "67% of the catch comes from Los Cabos, 27% from Buenavista and 6% from Mazatlán.",
        "65% of the effort takes place in Cabo San Lucas, 25% in Buenavista and 10% in Mazatlán.",
        "The maximum allowed is two fish per angler per day, equivalent to five fish of other species.",
      ],
      capturaPorEstado: [
        {
          titulo: "Number of sport fleet trips in Los Cabos, Buena Vista and Mazatlán, 1990–2020",
          nota: "Series read from figure 1A of the National Fisheries Chart; annual values are approximate. The Los Cabos series ends in 2018; those for Buena Vista and Mazatlán run to 2020.",
        },
        {
          titulo: "Dolphinfish catch (number of fish) in Los Cabos, Buena Vista and Mazatlán, 1990–2020",
          nota: "Series read from figure 1B of the National Fisheries Chart; annual values are approximate. The Los Cabos series ends in 2018; those for Buena Vista and Mazatlán run to 2020.",
        },
      ],
    },
    ambiente: [
      "Dolphinfish has shown a positive trend with sea surface temperature, which explained 57% of the variability in catch rates. This suggests that higher temperatures create favorable conditions for the species, although it is not the only variable affecting its abundance.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "Amendment to Official Mexican Standard NOM-017-PESC-1994, to regulate sport and recreational fishing in waters under federal jurisdiction of Mexico, published in the Official Gazette of the Federation on May 9, 1995.",
        sustento: "DOF: 25/11/2013.",
      },
      { instrumento: "2. Fishery Management Plan" },
      {
        instrumento: "3. Type of access",
        disposicion: "Sport and recreational fishing permit (individual or per boat).",
        sustento: "Sections 4.3 and 4.14 (paragraphs a and b) of NOM-017-PESC-1994 (DOF: 25/11/2013).",
      },
      { instrumento: "4. Minimum size" },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Boat with rod, reel and hook using bait or lure. Electric reels may only be used by people with disabilities.",
        sustento: "Section 4.6 (paragraphs a, e) of NOM-017-PESC-1994 (DOF: 25/11/2013).",
      },
      { instrumento: "6. Closed season" },
      {
        instrumento: "7. Quota",
        disposicion: "The maximum is two fish per angler per day, also equivalent to five fish of other species.",
        sustento: "Sections 4.9.1 (paragraph b), 4.9.3 and 4.9.5 of the Amendment to NOM-017-PESC-1994 (DOF: 25/11/2013).",
      },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Boat with a single rod or single line, with a single hook, with bait or lure per sport angler.",
        sustento: "Section 4.6 (paragraphs a, e) of NOM-017-PESC-1994 (DOF: 25/11/2013).",
      },
      { instrumento: "9. Authorized nominal effort" },
      {
        instrumento: "10. Fishing area",
        disposicion: "Waters under federal jurisdiction of Mexico, with an exclusive zone within 50 nautical miles of the coastline, observing the guidelines of the Management Programs of Protected Natural Areas and the Fishery Refuge Zones published in the DOF.",
        sustento: "NOM-017-PESC-1994, Protected Natural Area and Fishery Refuge Zone Declaration Decrees.",
      },
    ],
    status: {
      cards: [
        { especie: "Common dolphinfish (Coryphaena hippurus)", zona: "Mexican Pacific coast" },
      ],
      estrategia: "Since dolphinfish is reserved for sport fishing (Article 68, LGPAS), the goal for the use of the resource is to keep the population size as close as possible to the value of the parameter K.",
      tacticas: [
        "Catch and release",
        "Catch quota per fisher per day, under NOM-017-PESC-1994",
        "Minimum catch size",
        "Bycatch volume",
        "Area closure",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "Take action to ensure compliance with Official Mexican Standard NOM-017-PESC-1994, which regulates sport and recreational fishing in waters under federal jurisdiction of Mexico (DOF: 25/11/2013).",
        avance: "No information",
      },
      {
        recomendacion: "Implement a fishery monitoring program through truthful and reliable completion of fishing logbooks, as set in NOM-017-PESC-1994 (DOF: 25/11/2013).",
        avance: "No information",
      },
    ],
  },
}

export default ficha
