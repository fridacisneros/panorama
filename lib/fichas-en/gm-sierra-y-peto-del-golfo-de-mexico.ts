import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Gulf of Mexico Spanish and king mackerel",
  zona: "Gulf of Mexico and Caribbean Sea",
  captura: "8,000 tonnes",
  descripcion: "Small migratory scombrids caught with gillnets and trolling lines by the Gulf of Mexico coastal fleet",
  ficha: {
    generalidades: {
      descripcion: [
        "The marine fish that matter most in coastal fishing are caught in the coastal zone. They can be pelagic (small tunas and mackerels), such as species of the family Scombridae —Atlantic Spanish mackerel (Scomberomorus maculatus) and king mackerel (Scomberomorus cavalla)—, or demersal, represented by the family Lutjanidae (red snapper, snappers, vermilion snapper).",
        "They live in the western Atlantic Ocean; king mackerel ranges farther south in the Atlantic, while Spanish mackerel only reaches the Yucatán Peninsula. Their migration follows two seasons: when northern waters cool they move south in autumn-winter and, conversely, when southern waters warm the migration reverses in spring-summer, when Spanish and king mackerel head north.",
      ],
      embarcaciones:
        "Coastal fiberglass boats up to 7.6 meters long are used, with two- or four-stroke outboard engines, mostly of 55 to 75 horsepower.",
      artesPesca:
        "Fishing gear differs by area. In Mexican waters of the Gulf of Mexico the commercial catch is made mainly with gillnets, trolling lines and, to a lesser extent, longlines. The gillnet is built from monofilament or multifilament polyamide panels 100 meters long each, with a minimum mesh of 76.2 millimeters (3\"), twine of 0.40 to 0.55 millimeters and a depth of 50 to 100 meshes depending on the working depth; 3 to 20 panels are used, for a total net length of 300 to 2,000 meters and a hanging ratio of 40 to 60% depending on the fisher's experience. Trolling is an active method using handlines, mainly for larger king mackerel, with lures dragged or «trolled» through the water. The trolling line is a monofilament polyamide line of 0.8 to 1.2 millimeters and about 150 to 500 meters long; it carries a sinker to keep the line vertical, swivels and, at the end, hooks or a lure, using straight hooks sizes 6 to 8.",
      especiesObjetivo: [{ nombre: "King mackerel" }, { nombre: "Atlantic Spanish mackerel" }, { nombre: "Cero" }],
      especiesAsociadas: [
        { nombre: "Sheepshead" },
        { nombre: "Sea bream" },
        { nombre: "Gafftopsail catfish" },
        { nombre: "Yellow jack" },
        { nombre: "Blue runner" },
        { nombre: "Crevalle jack" },
        { nombre: "Horse-eye jack" },
        { nombre: "Black jack" },
        { nombre: "Barred grunt" },
        { nombre: "Sand seatrout" },
        { nombre: "Spotted seatrout" },
        { nombre: "Silver seatrout" },
        { nombre: "Little tunny" },
        { nombre: "Atlantic bonito" },
        { nombre: "White grunt" },
        { nombre: "Brassy chub" },
        { nombre: "Bermuda chub" },
        { nombre: "Snappers" },
        { nombre: "Lane snapper" },
        { nombre: "Leatherjack" },
        { nombre: "Atlantic threadfin" },
        { nombre: "Bluefish" },
        { nombre: "Atlantic bigeye" },
        { nombre: "Atlantic sharpnose shark" },
        { nombre: "Bonnethead shark" },
        { nombre: "Blacknose shark" },
        { nombre: "Red drum" },
        { nombre: "Caribbean moonfish" },
        { nombre: "Lookdown" },
        { nombre: "Atlantic moonfish" },
        { nombre: "Greater amberjack" },
        { nombre: "Guaguanche barracuda" },
        { nombre: "Florida pompano" },
        { nombre: "Permit" },
      ],
    },
    indicadores: {
      datosDestacados: [
        "The combined catch peaked in 1996, with 11,024 tonnes of Spanish mackerel, and rebounded in 2018 with 8,300 tonnes of Spanish mackerel and 7,441 of king mackerel.",
        "The highest Spanish mackerel catch in Veracruz occurs when the annual sea surface temperature is warm, between 24 and 27 degrees Celsius; for king mackerel, when it is mild (22 degrees Celsius), within a range of 20 to 29 degrees Celsius.",
      ],
      capturaPorEstado: [
        {
          titulo: "Spanish and king mackerel catch in the Gulf of Mexico and Caribbean Sea, 1990–2019 (Statistical Yearbooks)",
          nota: "Series read from figure 1 of the National Fisheries Chart; annual values are approximate.",
          series: [{ estado: "Spanish mackerel" }, { estado: "King mackerel" }],
        },
      ],
    },
    ambiente: [
      "The influence of environmental factors on the availability of some fishery resources has been studied by several authors using time series of variables such as sea surface temperature and chlorophyll a concentration. Environmental factors are thought to play an important role in pelagic fisheries: these species migrate mainly to feed and spawn, and in coastal waters they feed on epipelagic and neritic organisms such as small pelagics (sardines and anchovies) and shrimp.",
      "Recent studies on habitat suitability for these species in the Gulf of Mexico indicate that the variables contributing most to their potential distribution and abundance are sea surface temperature, the occurrence of fronts, chlorophyll a concentration and surface current speed.",
      "One climate factor that could be linked to changing Spanish and king mackerel fluctuations across the Gulf of Mexico and the Veracruz coast is the Southern Oscillation index in its negative phase (El Niño) and positive phase (La Niña), since in the Atlantic Ocean this phenomenon raises sea surface temperature (SST) during El Niño events and lowers it during La Niña events, causing most important species to move offshore and deeper. This phenomenon brought warm water to the coast, which would favor higher Spanish mackerel catches; later, as it played out, the trade winds brought cold water and with it higher catches of both species in 1999.",
      "The highest Spanish mackerel catch in Veracruz occurs when the annual SST is warm, between 24 and 27 degrees Celsius. The highest king mackerel catch in Veracruz occurs when the SST is mild (22 degrees Celsius), within a range of 20 to 29 degrees Celsius. King mackerel catch in Veracruz is significantly related (r = -0.780) to the state's standardized SST anomaly, indicating that larger king mackerel catches can be associated with cold temperatures, depending on the fishing area.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)", disposicion: "Not yet drawn up." },
      { instrumento: "2. Fishery Management Plan", disposicion: "Not yet drawn up." },
      {
        instrumento: "3. Type of access",
        disposicion: "Commercial fishing permit for marine finfish.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "4. Minimum size", disposicion: "Research under way." },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Gillnet 400 to 800 meters long, with 0.40, 0.47 and 0.55 millimeter twine and 76 to 88.9 millimeter mesh. Trolling lines with one or two size 6/0 and 7/0 hooks are also used.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "6. Closed season", disposicion: "Research under way." },
      { instrumento: "7. Quota", disposicion: "Not applicable." },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boats with outboard engines of up to 115 horsepower, 3 fishers, 2 gillnets and one trolling line.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "9. Current authorized effort",
        disposicion: "Small boats: Campeche 2,102; Quintana Roo 513; Tabasco 1,133; Tamaulipas 1,374; Veracruz 1,592 and Yucatán 2,734.",
        sustento: "CONAPESCA databases.",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction of the Gulf of Mexico and Caribbean Sea.",
        sustento: "Commercial fishing permits for marine finfish.",
      },
    ],
    status: {
      cards: [
        {
          especie: "Atlantic Spanish mackerel (Scomberomorus maculatus)",
          zona: "Gulf of Mexico and Caribbean Sea",
        },
        { especie: "King mackerel (Scomberomorus cavalla)", zona: "Gulf of Mexico and Caribbean Sea" },
      ],
      estrategia: "Nationally, specific permits should be issued for these resources, since they can form an independent fishery with its own fishing gear, and fishing effort should be reduced as far as possible. Internationally, the International Commission for the Conservation of Atlantic Tunas (ICCAT) recommends managing these species at the regional and subregional level.",
      tacticas: [
        "Specific permits for Spanish mackerel and king mackerel",
        "Reduction of fishing effort as far as possible",
        "No use of beach seines",
        "Carry out research for the biological and fisheries assessment of both resources in the Gulf of Mexico, to propose regulatory measures and set reference points",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "Prepare a Fishery Management Plan for Spanish and king mackerel in the Gulf of Mexico and Caribbean Sea.",
        avance: "No information",
      },
      { recomendacion: "Propose closed seasons and areas for these species.", avance: "No information" },
      { recomendacion: "Do not increase fishing effort.", avance: "No information" },
      {
        recomendacion: "Implement a fishery monitoring program to assess its impact, coordinated and supervised by INAPESCA.",
        avance: "No information",
      },
    ],
  },
}

export default ficha
