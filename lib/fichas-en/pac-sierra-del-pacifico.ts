import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { REC, SUSTENTO } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "Pacific sierra mackerel",
  zona: "Pacific coast",
  captura: "8,250 tonnes",
  descripcion: "Pacific and Gulf sierras (Scomberomorus) caught with gillnets, trolling lines and encircling along the entire Mexican Pacific coast",
  ficha: {
    generalidades: {
      descripcion: [
        "The Pacific sierra (Scomberomorus sierra) has a tropical and subtropical range, from southern California to Chile, including the Galápagos Islands. The Gulf sierra (Scomberomorus concolor), in contrast, is endemic to the northern Gulf of California. Sierra forms schools and spawns very close to the coast throughout its range, living in coastal waters near the surface.",
      ],
      embarcaciones: "Small boats with outboard engines are used, with two crew on board.",
      artesPesca:
        "The gear used is the gillnet (chinchorro agallero) of various lengths and mesh sizes, with nylon monofilament twine of 0.30 to 0.55 millimeters; trolling lines, the piola (handline) and hooks are also used. The resource is fished along the entire Mexican Pacific coast.",
      especiesObjetivo: [{ nombre: "Pacific sierra" }, { nombre: "Gulf sierra" }],
      especiesAsociadas: [
        { nombre: "Striped sea chub" },
        { nombre: "Roosterfish" },
        { nombre: "Almaco jack" },
        { nombre: "Fortune jack" },
        { nombre: "Paloma pompano" },
        { nombre: "Gafftopsail pompano" },
        { nombre: "Blackblotch pompano" },
        { nombre: "Jack mackerel" },
        { nombre: "Salema butterfish" },
        { nombre: "Mexican barracuda" },
        { nombre: "Cortez barracuda" },
        { nombre: "Shortjaw leatherjacket" },
        { nombre: "Green jack" },
        { nombre: "Yellowtail amberjack" },
        { nombre: "Dow's mojarra" },
        { nombre: "Black skipjack" },
        { nombre: "Skipjack tuna" },
        { nombre: "Eastern Pacific bonito" },
        { nombre: "Striped bonito" },
        { nombre: "White seabass" },
        { nombre: "Shortfin corvina" },
        { nombre: "Gulf corvina" },
        { nombre: "Striped corvina" },
        { nombre: "Silver weakfish" },
        { nombre: "Striped (flathead grey) mullet" },
        { nombre: "Pacific porgy" },
        { nombre: "Highfin croaker" },
        { nombre: "Yellowfin croaker" },
        { nombre: "Humpback grunt" },
        { nombre: "Bronze-striped grunt" },
        { nombre: "Yellowspotted grunt" },
        { nombre: "Spotted rose snapper" },
        { nombre: "Frigate tuna" },
        { nombre: "Bullet tuna" },
        { nombre: "Bigeye croaker" },
        { nombre: "Chub mackerel" },
      ],
    },
    indicadores: {
      datosDestacados: [
        "Sierra is fished along the entire Mexican Pacific coast, with Baja California and Sonora as the main producers.",
        "In 2017 Baja California reached a peak of 3,520 tonnes.",
        "The resource is most available, abundant and vulnerable from November to April.",
      ],
      capturaPorEstado: [
        {
          titulo: "Sierra catch in Baja California and Baja California Sur, 2000–2020 (CONAPESCA)",
          nota: "Series read from figure 1A of the National Fisheries Chart; annual values are approximate.",
        },
        {
          titulo: "Sierra catch in Sonora and Sinaloa/Nayarit, 2000–2020 (CONAPESCA)",
          nota: "Series read from figure 1B of the National Fisheries Chart; annual values are approximate.",
        },
        {
          titulo: "Sierra catch in Guerrero, Oaxaca and Chiapas, 2000–2020 (CONAPESCA)",
          nota: "Series read from figure 1D of the National Fisheries Chart; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "Temperature and food have been found to be the key variables explaining the behavior of fish populations. Chlorophyll and temperature are inversely related: the highest chlorophyll a values occur in the «cold» period, indicating greater nutrient enrichment and therefore higher productivity and food availability for sierra. That is why the resource is most available, abundant and vulnerable from November to April. A rise in sea temperature would reduce the availability and abundance of the resource, since warm waters are oligotrophic and nutrient-poor, suggesting that cooler temperatures offer favorable conditions for the species.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      { instrumento: "2. Fishery Management Plan" },
      { instrumento: "3. Type of access", disposicion: "Commercial fishing permit for marine finfish.", sustento: SUSTENTO.opinion2023 },
      {
        instrumento: "4. Minimum size",
        disposicion: "Pacific sierra (Scomberomorus sierra): 50 centimeters total length, except in Sonora, where it is 40 centimeters total length.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Gillnet with 3 1/2 inch (88.9 millimeter) mesh, except in Sonora, with 3 inch (75 millimeter) mesh. Encircling and trolling lines.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "6. Closed season" },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boat with an outboard engine, with two crew on board.",
        sustento: SUSTENTO.dictamenArt4,
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "There are no commercial fishing permits or concessions specific to sierra (it is covered by the region's commercial marine finfish permit).",
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Marine waters under federal jurisdiction adjacent to Baja California, Baja California Sur, Sonora, Sinaloa, Nayarit, Colima, Jalisco, Michoacán, Guerrero, Oaxaca and Chiapas, as set out in commercial fishing permits, observing the guidelines of the Management Programs of Protected Natural Areas and the Fishery Refuge Zones published in the DOF.",
        sustento: "Commercial fishing permit.",
      },
    ],
    status: {
      cards: [
        { especie: "Sierra mackerel (Scomberomorus spp)", zona: "Mexican Pacific coast" },
      ],
      estrategia: "Harvest rate that keeps the population maximally sustainably fished.",
      tacticas: [
        "Fishing effort control",
        "Minimum legal size",
        "Regulation of fishing gear and methods",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "As provided in the LGPAS and the applicable regulations, do not increase the fishing effort already applied to the sierra population in the Mexican Pacific.",
        avance: "No information",
      },
      {
        recomendacion: "Publish through a regulatory Agreement the minimum size for Pacific sierra (Scomberomorus sierra) of 50 centimeters total length and, for Sonora, 40 centimeters total length.",
        avance: "No information",
      },
      REC.nom,
      { recomendacion: "Carry out studies to regulate fishing gear and protect the spawning period.", avance: "No information" },
      {
        recomendacion: "Implement zoning and management programs for sierra in the Mexican Pacific, as provided in the LGPAS and the applicable regulations.",
        avance: "No information",
      },
      REC.bitacoras,
    ],
  },
}

export default ficha
