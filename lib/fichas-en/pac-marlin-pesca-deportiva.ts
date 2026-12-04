import type { TraduccionEspecie } from "@/lib/especies-data.en"

const ficha: TraduccionEspecie = {
  nombre: "Marlin (sport fishing)",
  zona: "Pacific coast",
  descripcion: "Marlins (billfish) reserved for sport and recreational fishing within 50 nautical miles, caught with individual rods from Baja California Sur to Chiapas",
  ficha: {
    generalidades: {
      descripcion: [
        "Marlin is a resource reserved for sport fishing within a strip of 50 nautical miles (nm) from the baseline used to measure the Territorial Sea. Marlins are tropical and subtropical pelagic species, top predators that roam wide ocean regions in which they make long migrations. Their strength and size challenge even the most experienced anglers, making them highly prized sport fish worldwide.",
      ],
      embarcaciones:
        "It is caught mainly from Baja California Sur and central Sonora to Chiapas. Fishing is done from sport fishing boats, with individual rods, on day trips. Boats of under 10 tonnes carrying capacity take up to four anglers, and boats of more than 10 tonnes up to 25 anglers.",
      especiesObjetivo: [
        { nombre: "Striped marlin" },
        { nombre: "Indo-Pacific blue marlin" },
        { nombre: "Black marlin" },
        { nombre: "Shortbill spearfish" },
      ],
      especiesAsociadas: [
        { nombre: "Indo-Pacific sailfish" },
        { nombre: "Swordfish" },
        { nombre: "Common dolphinfish (mahi-mahi)" },
        { nombre: "Yellowfin tuna" },
        { nombre: "Roosterfish" },
        { nombre: "Skipjack and black skipjack" },
        { nombre: "Eastern Pacific bonito" },
        { nombre: "Wahoo" },
        { nombre: "Pacific and Gulf sierra" },
        { nombre: "Yellowtail amberjack" },
        { nombre: "Almaco jack" },
        { nombre: "Snappers" },
        { nombre: "Groupers (leopard grouper, flag cabrilla)" },
        { nombre: "Shortfin mako" },
        { nombre: "Common thresher" },
      ],
    },
    indicadores: {
      datosDestacados: [
        "More than 160 sport fishing sites are registered in Mexico, both at sea and in inland waters.",
        "Baja California Sur has the largest sport fishing fleet (1,817 boats), the most permits (27,069 individual and 826 per boat) and the highest permit sales revenue (5.1 million pesos).",
        "Striped marlin makes up about 17% of the total catch; blue marlin 1%, and black marlin and shortbill spearfish together about 0.3%.",
      ],
      capturaPorEstado: [
        {
          titulo: "Marlin catch (number of fish) by the sport fleets of Los Cabos, Buenavista and Mazatlán, 1990–2019",
          nota: "Series read from figure 1 of the National Fisheries Chart; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "The gonadosomatic index (GI) is directly proportional to the stage of sexual maturity and to individual size, so it is considered a good indicator of reproductive activity in all three marlin species. The GI follows a seasonal pattern correlated with sea surface temperature (SST), with differences between species linked to their environmental preferences. In striped marlin, the GI peaks from July to September, when SST is highest. In blue marlin, GIs from February to April are significantly higher than the rest of the year, associated with the lowest temperatures recorded at Cabo San Lucas. For black marlin, the available information suggests a pattern similar to blue marlin, with reproductive activity linked to the lowest temperatures of the year.",
    ],
    normatividad: [
      {
        instrumento: "1. Official Mexican Standard (NOM)",
        disposicion: "Amendment to Official Mexican Standard NOM-017-PESC-1994, to regulate sport and recreational fishing in waters under federal jurisdiction of Mexico.",
        sustento: "DOF: 25/11/2013.",
      },
      { instrumento: "2. Fishery Management Plan" },
      {
        instrumento: "3. Type of access",
        disposicion: "Sport and recreational fishing permit (individual or per boat).",
        sustento: "Sections 4.3 and 4.14 (paragraphs a and b) of the Amendment to NOM-017-PESC-1994 (DOF: 25/11/2013).",
      },
      { instrumento: "4. Minimum size" },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Boat with rod, reel and hook using bait or lure. Electric reels may only be used by people with disabilities.",
        sustento: "Section 4.6 (paragraphs a, e) of the Amendment to NOM-017-PESC-1994 (DOF: 25/11/2013).",
      },
      { instrumento: "6. Closed season" },
      {
        instrumento: "7. Quota",
        disposicion: "One fish per angler per day. If the trip lasts more than three days, the maximum each angler may accumulate is the equivalent of three fishing days. Fish caught over the limit must be returned to the water («catch and release»).",
        sustento: "Sections 4.9.1 (paragraph b), 4.9.3 and 4.9.5 of the Amendment to NOM-017-PESC-1994 (DOF: 25/11/2013).",
      },
      { instrumento: "8. Fishing unit" },
      { instrumento: "9. Current authorized effort" },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marlin sport fishing is exclusive within a 50-nautical-mile strip along the coast set in NOM-017-PESC-1994. There are also two zones closed to commercial billfish fishing: off the Baja California Peninsula (including the mouth of the Gulf of California) and off the Gulf of Tehuantepec. In the Pacific Islands of the Baja California Peninsula Biosphere Reserve there are specific rules for sport fishing in the marine buffer zone of the Cedros and San Benito islands.",
        sustento: "NOM-017-PESC-1994 (DOF: 28/08/1987; DOF: 16/03/1994; DOF: 07/12/2016).",
      },
      {
        instrumento: "11. Interaction with other fisheries",
        disposicion: "Agreement setting the allowed bycatch volume in shark and ray fishing operations in waters under federal jurisdiction of the Pacific Ocean.",
        sustento: "DOF: 12/09/2008.",
      },
    ],
    status: {
      cards: [
        { especie: "Marlin (Kajikia audax, Makaira mazara, Istiompax indica)", zona: "Pacific coast" },
      ],
      estrategia: "Catch quota per fisher per day.",
      tacticas: [
        "Regulation of fishing gear and methods",
        "Minimum catch size",
        "Commercial fishing exclusion zone",
      ],
    },
    recomendaciones: [
      { recomendacion: "Assess the feasibility of setting a minimum catch size per species.", avance: "No information" },
      { recomendacion: "Prepare and implement the fishery management plan.", avance: "No information" },
      {
        recomendacion: "Implement a fishery monitoring program through truthful and reliable completion of fishing logbooks.",
        avance: "No information",
      },
    ],
  },
}

export default ficha
