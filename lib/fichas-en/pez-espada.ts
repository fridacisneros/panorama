import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Swordfish",
  zona: "Gulf of Mexico and Caribbean Sea",
  captura: "31 tonnes",
  descripcion: "Highly migratory species with strong potential for development",
  ficha: {
    generalidades: {
      descripcion: [
        "The swordfish (Xiphias gladius) is a highly migratory species found worldwide. It lives in tropical waters between 13 °C and 24 °C, at depths of up to 1,000 meters, ranging from 50°N to 50°S. Juveniles stay in shallower, warmer waters and migrate less, so they are more vulnerable to fishing. It is a target of sport and recreational fishing within 50 nautical miles of the coastline, and is fished commercially by large vessels beyond those 50 miles.",
      ],
      artesPesca:
        "In the Gulf of Mexico swordfish is caught with the \"American-style\" drifting longline: a nylon monofilament main line (4.0-4.5 mm) 55 to 75 km long (the \"mother line\"), held horizontally by floats on vertical lines (\"float lines\"). Branch lines hang from the main line, each with a No. 16/0 \"eagle claw\" or circle hook (658 hooks per set on average). The main bait is live: bigeye scad (Selar crumenophthalmus), tomtate (Haemulon aurolineatum), round scad (Decapterus spp), sardine (Sardinella spp) and squid (Loligo spp). The gear includes radio buoys, flags, floats and signal lights.",
      especiesObjetivo: [{ nombre: "Swordfish" }],
      especiesAsociadas: [
        { nombre: "Wahoo" },
        { nombre: "Thresher sharks" },
        { nombre: "Lancetfish" },
        { nombre: "Blacktip shark" },
        { nombre: "Silky shark" },
        { nombre: "Oceanic whitetip shark" },
        { nombre: "Common dolphinfish (mahi-mahi)" },
        { nombre: "Tiger shark" },
        { nombre: "Atlantic sailfish" },
        { nombre: "Shortfin mako shark" },
        { nombre: "Skipjack tuna" },
        { nombre: "Atlantic blue marlin" },
        { nombre: "Escolar" },
        { nombre: "Hammerhead sharks" },
        { nombre: "White marlin" },
        { nombre: "Longbill spearfish" },
        { nombre: "Yellowfin tuna" },
        { nombre: "Blackfin tuna" },
        { nombre: "Bigeye tuna" },
        { nombre: "Atlantic bluefin tuna" },
      ],
    },
    indicadores: {
      indicadoresClave: [
        { etiqueta: "Record catch (2017)", unidad: "tonnes" },
        { etiqueta: "Average catch (1993-2021)", unidad: "tonnes a year" },
        { etiqueta: "Veracruz share", unidad: "of the Gulf of Mexico catch" },
        { etiqueta: "Quota allocated to Mexico", unidad: "tonnes a year (North Atlantic TAC: 13,200)" },
        { etiqueta: "Authorized effort", unidad: "large longline vessels" },
      ],
      capturaPorEstado: [
        {
          titulo: "Historical trend of swordfish (Xiphias gladius) catch, 1993-2021",
          nota: "Series read from figure 1 of the National Fisheries Chart (National Program for Tuna Use and Dolphin Protection, PNAAPD, FIDEMAR); annual values are approximate, but they match the figures cited in the text: the record of 64 tonnes in 2017 and an average of 31 tonnes a year over the period. Catches fluctuate from year to year, with a marked drop from 2017 to 2020 and a slight increase in 2021. The total allowable catch (TAC) line is the 200 tonnes ICCAT allocates to Mexico within the North Atlantic swordfish TAC.",
          series: [{ estado: "Catch" }],
          referencias: [{ etiqueta: "Mexico's TAC" }, { etiqueta: "Average catch" }],
        },
        {
          titulo: "Swordfish catch per unit effort in the Gulf of Mexico, 1993-2021",
          nota: "Series read from figure 3 of the National Fisheries Chart (National Program for Tuna Use and Dolphin Protection, PNAAPD, FIDEMAR); annual values are approximate. CPUE falls from 0.147 fish per 100 hooks in 1993 to around 0.032 at the end of the period, with an uptick in 2017 that coincides with the record catch.",
          unidadIzquierda: "fish/100 hooks",
        },
      ],
    },
    ambiente: [
      "The effects of climate change are directly linked to changes in mean annual temperature, which has been rising steadily. These effects have impacted fish populations, changing their growth, reproduction, mortality, behavior and distribution. Global warming could have major implications for declining catches of large pelagic fish. Swordfish distribution depends on the fish's age and sex and varies seasonally; larvae are associated with temperatures above 24 °C, with a continuous distribution in subtropical and tropical waters. Future projections estimate an overall decline in relative abundance, substantial in most tropical areas, with a slight increase at the edges of its range.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "NOM-023-SAG/PESC-2014, which regulates the use of tuna species with longline vessels in waters under federal jurisdiction of the Gulf of Mexico and Caribbean Sea.",
        sustento: "DOF: 16/04/2014",
      },
      { instrumento: "2. Fishery Management Plan" },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permit for swordfish.",
        sustento: "Technical opinion of IMIPAS. Article 36, Section III of the LGPAS (DOF: 24/04/2018).",
      },
      {
        instrumento: "4. Minimum size",
        disposicion: "Minimum commercial catch size of 125 cm lower jaw-fork length (LJFL), equivalent to 25 kg live weight. Smaller fish must be released in good condition for survival.",
        sustento: "DOF: 23/05/2019",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Drifting surface tuna longline, at most 60,000 meters long, using only No. 16/0 circle hooks and at most 800 hooks per longline.",
        sustento: "Section 4.2 of NOM-023-SAG/PESC-2014 (DOF: 16/04/2014).",
      },
      { instrumento: "6. Closed season" },
      {
        instrumento: "7. Quota",
        disposicion: "Total allowable catch (TAC) of 13,200 t for North Atlantic swordfish for 2018 to 2023; Mexico's share of that TAC is 200 t.",
        sustento: "ICCAT Rec. 22-03, which replaces Recommendation 21-02 and amends 17-02 on the conservation of North Atlantic swordfish (ICCAT).",
      },
      {
        instrumento: "8. Fishing unit",
        disposicion: "6 large longline vessels.",
        sustento: "Commercial fishing permits for large vessels. Section 4.2 of NOM-023-SAG/PESC-2014 (DOF: 16/04/2014).",
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "34 large longline vessels.",
        sustento: "Registers of Commercial Fishing Permits and Concessions of the Fisheries Administration System.",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Exclusive Economic Zone of the Gulf of Mexico and Caribbean Sea. Designated zones in the Mexican Pacific. Waters under federal jurisdiction.",
        sustento: "Commercial fishing permits for large vessels. DOF: 16/04/2014.",
      },
    ],
    status: {
      cards: [
        { especie: "Swordfish (Xiphias gladius)", zona: "Mexican Pacific" },
      ],
      estrategia: "International catch quota adopted within ICCAT: the catch quota allocated to Mexico for North Atlantic swordfish.",
      tacticas: [
        "Fishing effort control",
        "Regulation of fishing gear and methods",
        "Fishing areas",
        "Minimum catch size",
      ],
      figuras: [
        {
          titulo: "Kobe plot — North Atlantic swordfish (Xiphias gladius)",
          alt: "Kobe phase plot of the North Atlantic swordfish stock: the point estimate falls in the green quadrant, with biomass about 1.07 times the level at maximum sustainable yield and fishing mortality about 0.8 times the reference level. The uncertainty cloud extends into the red quadrant at the low-biomass, high-mortality end, and the pie chart sums up the probability of each quadrant: 63% green, 22% yellow and 15% red.",
          nota: "Status of the North Atlantic swordfish stock, which Mexico shares (from ICCAT, 2022). The point estimate places the stock in the green quadrant —biomass above the level at maximum sustainable yield and fishing mortality below the reference level—, with a 63% probability of being in that condition against 22% for the yellow quadrant and 15% for the red one. The curves on the margins are the distributions of B/BMSY and F/FMSY, and the red lines mark the reference value of 1 on each axis.",
        },
      ],
    },
    recomendaciones: [
      { recomendacion: "Prepare the Fishery Management Plan for Gulf of Mexico swordfish.", avance: "No information" },
      { recomendacion: "Do not increase fishing effort.", avance: "No information" },
      { recomendacion: "Continue the Onboard Observer Program.", avance: "No information" },
    ],
  },
}

export default ficha
