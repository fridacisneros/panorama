import type { TraduccionEspecie } from "@/lib/especies-data.en"
import { REC, SUSTENTO } from "./_comun"

const ficha: TraduccionEspecie = {
  nombre: "Cannonball jellyfish",
  zona: "Pacific coast",
  captura: "13,000 tonnes",
  descripcion: "Jellyfish (Stomolophus sp) of the Gulf of California that forms large aggregations, caught with dip nets; a secondary spring fishery",
  ficha: {
    generalidades: {
      descripcion: [
        "The cannonball jellyfish (Stomolophus sp) forms breeding aggregations that can range from a few meters to tens of meters wide and kilometers long. Aggregations vary in space and time, but generally occur between March and May. In the Gulf of California the fishery takes place at specific coastal locations that can change from season to season; for example, in the 2013 season 19 processing plants were set up between Guaymas and Las Guásimas, along a 40-kilometer stretch. In Sonora, the main producing centers have been Las Guásimas and Golfo de Santa Clara. It has been an important economic activity since 2001, an alternative to resources such as sierra mackerel (Scomberomorus spp) or others closed in spring (shrimp, swimming crab, sharks and rays).",
      ],
      embarcaciones:
        "Fishing takes advantage of the resource's gregarious nature and is done in the strip 20 to 1,000 meters from the coast, usually near coastal lagoons or bays with sandy or muddy bottoms, 2 to 20 meters deep, on sunny, calm days. It is done from small boats with outboard engines of 25 to 80 horsepower and a carrying capacity of one to five tonnes, crewed by two to four fishers. Dip nets are used with a metal hoop 40 to 50 centimeters across and a handle about 2 meters long, holding a bag of fishing netting (usually 4 to 6 inch mesh). Occasionally a gillnet («rampa») is used as a barrier that, with the help of the current, brings the jellyfish to the surface, where they are caught with the dip net; this is more common in the Upper Gulf of California.",
      especiesObjetivo: [{ nombre: "Cannonball jellyfish (aguamala)" }],
    },
    indicadores: {
      capturaPorEstado: [
        {
          titulo: "Cannonball jellyfish catch in Sonora, 2001–2020 (CONAPESCA)",
          nota: "Series rebuilt from the National Fisheries Chart figure; annual values are approximate.",
        },
      ],
    },
    ambiente: [
      "Globally, gelatinous blooms have human causes, with climate change among the most likely, although combined effects of several factors such as pollution and marine structures that serve as substrate for polyps are not ruled out. The Gulf of California has been found to have shifted climate regime since the 2009-2010 El Niño, with effects on fishery resources. A recent analysis concluded that the cannonball jellyfish fishery is the only one, out of 28 economically important Mexican species, that will benefit from climate change, considering effects on intrinsic growth rate, local abundance, phenology, calcification, disease, sea level, accessibility of the resource and governance as an adaptation factor.",
    ],
    normatividad: [
      { instrumento: "1. Official Mexican Standard (NOM)" },
      { instrumento: "2. Fishery Management Plan" },
      { instrumento: "3. Type of access", disposicion: "Commercial fishing permit for cannonball jellyfish.", sustento: SUSTENTO.opinion2023 },
      {
        instrumento: "4. Minimum size",
        disposicion: "110 millimeters bell diameter for Stomolophus sp.",
        sustento: "Technical assessment of INAPESCA.",
      },
      {
        instrumento: "5. Fishing gear and method",
        disposicion: "Dip net with a metal hoop 40 to 50 centimeters across, a 2-meter metal or wooden handle and a bag of fishing netting, usually with 4 to 6 inch mesh.",
        sustento: "Technical assessment of INAPESCA.",
      },
      { instrumento: "6. Closed season" },
      { instrumento: "7. Quota" },
      {
        instrumento: "8. Fishing unit",
        disposicion: "Small boat with an outboard engine, crewed by two to four fishers; jellyfish are caught with a metal-hoop dip net.",
        sustento: SUSTENTO.dictamenArt4,
      },
      {
        instrumento: "9. Authorized nominal effort",
        disposicion: "Baja California: 61 boats. Sonora: 997 boats. Sinaloa: 15 boats.",
        sustento: SUSTENTO.registro2021,
      },
      {
        instrumento: "10. Fishing area",
        disposicion: "Waters under federal jurisdiction of the Gulf of California, observing the guidelines of the Management Program of the Upper Gulf of California and Colorado River Delta Biosphere Reserve.",
        sustento: "Commercial fishing permit.",
      },
    ],
    status: {
      cards: [
        { especie: "Cannonball jellyfish (Stomolophus sp)", zona: "Gulf of California" },
      ],
      estrategia: "Harvest rate based on maximum sustainable yield.",
      tacticas: [
        "Fishing effort control",
        "Minimum catch size",
        "Catch quotas by area",
      ],
    },
    recomendaciones: [
      {
        recomendacion: "As provided in the LGPAS and the applicable regulations, do not issue new fishing permits for the Guaymas-Las Guásimas area until INAPESCA assessments show that cannonball jellyfish biomass has recovered.",
        avance: "No information",
      },
      {
        recomendacion: "Issue new fishing permits in the Upper Gulf of California according to the annual availability of cannonball jellyfish, after an opinion by INAPESCA.",
        avance: "No information",
      },
      {
        recomendacion: "Pause fishing as needed during the season so that juveniles can grow and recruit to catchable size, after a technical opinion by INAPESCA.",
        avance: "No information",
      },
      {
        recomendacion: "Prepare and publish an Official Mexican Standard regulating the season opening, the minimum catch size, the allowed share of undersized jellyfish, square-mesh dip nets and the zoning of fishing areas.",
        avance: "No information",
      },
      {
        recomendacion: "Implement zoning and management programs by fishing zones and/or regions, as provided in the LGPAS.",
        avance: "No information",
      },
      {
        recomendacion: "Promote the inclusion of Stomolophus sp on the list of species imported by China and other destination countries for this fishery's product.",
        avance: "No information",
      },
      REC.bitacoras,
      {
        recomendacion: "Suspend all fishing when sea conditions are adverse, especially when transporting the catch from the fishing sites to the receiving sites.",
        avance: "No information",
      },
      {
        recomendacion: "Allow boats to move from one fishing area to another only when there is enough of the resource, with prior agreement between communities and authorization from CONAPESCA.",
        avance: "No information",
      },
    ],
  },
}

export default ficha
