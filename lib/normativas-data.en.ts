// Traducciones al inglés de la biblioteca normativa (lib/normativas-data.ts),
// indexadas por `id`. Las claves oficiales (NOM-…, LGPAS, CNP) y los nombres
// propios de lugares se conservan. Si un documento no está aquí se muestra en
// español, así uno nuevo nunca se pierde.

import type { Idioma } from "@/lib/i18n"
import type { DocumentItem } from "@/lib/normativas-data"

type Traduccion = Pick<DocumentItem, "title" | "description" | "tags">

const cnp = (version: string, actualizacion = false): Traduccion => ({
  title: `National Fisheries Chart, ${version} edition${actualizacion ? " – Update" : ""}`,
  description: `Status of each fishery and management recommendations, ${actualizacion ? `update of the ${version} edition` : `${version} edition`}`,
  tags: ["CNP", "National Fisheries Chart", version, ...(actualizacion ? ["Update"] : []), "Fisheries Policy", ...(actualizacion ? [] : ["Assessment"])],
})

const DOCUMENTOS_EN: Record<string, Traduccion> = {
  // Leyes y reglamentos
  "1": {
    title: "General Law of Ecological Balance and Environmental Protection (LGEEPA)",
    description: "Environmental protection, protected natural areas and environmental impact",
    tags: ["Law", "Ecological Balance", "Environmental Protection", "LGEEPA"],
  },
  "2": {
    title: "General Law of Sustainable Fisheries and Aquaculture (LGPAS)",
    description: "Fishing and aquaculture in Mexico: permits, concessions, closures, inspection and penalties",
    tags: ["Law", "Fisheries", "Aquaculture", "Sustainability", "LGPAS"],
  },
  "3": {
    title: "General Wildlife Law (LGVS)",
    description: "Conservation and use of wildlife, including species at risk",
    tags: ["Law", "Wildlife", "Conservation", "LGVS"],
  },
  "4": {
    title: "General Law of National Assets",
    description: "National assets, such as beaches and the federal coastal strip",
    tags: ["Law", "National Assets", "Public Domain"],
  },
  "5": {
    title: "Federal Law of the Sea",
    description: "Mexico's marine zones (territorial sea, exclusive economic zone) and their resources",
    tags: ["Law", "Sea", "Marine Resources", "Marine Zones"],
  },
  "6": {
    title: "National Waters Law",
    description: "Use of rivers, lakes and other national waters",
    tags: ["Law", "National Waters", "Water Resources"],
  },
  "7": {
    title: "Regulations of the Fisheries Law",
    description: "How the Fisheries Law is applied: permits, fishing gear and enforcement",
    tags: ["Regulations", "Fisheries", "Application"],
  },
  "8": {
    title: "Regulations of the General Wildlife Law",
    description: "How the General Wildlife Law is applied: authorizations, management units and species at risk",
    tags: ["Regulations", "Wildlife", "LGVS"],
  },

  // Planes de manejo
  "9": {
    title: "Fishery Management Plan – Sharks and Rays of the Gulf of Mexico and Caribbean Sea",
    description: "Shark and ray fishery in the Gulf of Mexico and Caribbean Sea",
    tags: ["Management Plan", "Sharks", "Rays", "Gulf of Mexico", "Caribbean Sea"],
  },
  "10": {
    title: "Fishery Management Plan – Octopus on the East Coast of Baja California",
    description: "Octopus fishery on the eastern coast of Baja California",
    tags: ["Management Plan", "Octopus", "Baja California", "East Coast"],
  },
  "11": {
    title: "Fishery Management Plan – Chocolate Clam in Loreto, BCS",
    description: "Chocolate clam fishery in Loreto, Baja California Sur",
    tags: ["Management Plan", "Chocolate Clam", "Loreto", "Baja California Sur"],
  },
  "12": {
    title: "Fishery Management Plan – Snook (robalo garabato), Colorado Snapper and Corvinas",
    description: "Snook, Colorado snapper and corvina fishery in Marismas Nacionales, Nayarit and Sinaloa",
    tags: ["Management Plan", "Snook", "Robalo Garabato", "Colorado Snapper", "Corvinas", "Nayarit", "Sinaloa"],
  },
  "13": {
    title: "Fishery Management Plan – Bluefin Tuna in the Eastern Pacific",
    description: "Bluefin tuna fishery in the Eastern Pacific",
    tags: ["Management Plan", "Tuna", "Bluefin", "Eastern Pacific"],
  },
  "14": {
    title: "Fishery Management Plan – Ignacio Allende Dam, San Miguel de Allende",
    description: "Fishing in the Ignacio Allende reservoir, San Miguel de Allende, Guanajuato",
    tags: ["Management Plan", "Ignacio Allende Dam", "San Miguel de Allende", "Guanajuato"],
  },
  "15": {
    title: "Fishery Management Plan – Cebolletas Dam",
    description: "Fishing in the Cebolletas reservoir",
    tags: ["Management Plan", "Cebolletas Dam"],
  },
  "16": {
    title: "Fishery Management Plan – Barred Sand Bass in the Baja California Peninsula",
    description: "Barred sand bass fishery in the Baja California peninsula",
    tags: ["Management Plan", "Barred Sand Bass", "Paralabrax nebulifer", "Baja California Peninsula"],
  },
  "17": {
    title: "Fishery Management Plan – Altata-Ensenada del Pabellón Lagoon System",
    description: "Fisheries of the Altata-Ensenada del Pabellón lagoon system, Sinaloa, with an ecosystem approach",
    tags: ["Management Plan", "Lagoon System", "Altata", "Ensenada del Pabellón", "Sinaloa", "Ecosystem-based"],
  },
  "18": {
    title: "Fishery Management Plan – Yellowfin Tuna in the Gulf of Mexico",
    description: "Yellowfin tuna fishery in the Gulf of Mexico",
    tags: ["Management Plan", "Tuna", "Yellowfin", "Gulf of Mexico"],
  },
  "19": {
    title: "Fishery Management Plan – Yellowfin Tuna of the Pacific Ocean",
    description: "Yellowfin tuna fishery in the Mexican Pacific",
    tags: ["Management Plan", "Tuna", "Yellowfin", "Pacific Ocean"],
  },
  "20": {
    title: "Fishery Management Plan – Jumbo Squid",
    description: "Jumbo squid fishery",
    tags: ["Management Plan", "Jumbo Squid"],
  },
  "21": {
    title: "Fishery Management Plan – Atlantic Seabob",
    description: "Seabob shrimp fishery in Campeche and Tabasco",
    tags: ["Management Plan", "Shrimp", "Atlantic Seabob", "Campeche", "Tabasco"],
  },
  "22": {
    title: "Fishery Management Plan – Brown and White Shrimp",
    description: "Brown and white shrimp fishery in Tamaulipas and Veracruz",
    tags: ["Management Plan", "Shrimp", "Brown", "White", "Tamaulipas", "Veracruz"],
  },
  "23": {
    title: "Fishery Management Plan – Red and Rock Shrimp",
    description: "Red and rock shrimp fishery on the Contoy grounds, Quintana Roo",
    tags: ["Management Plan", "Shrimp", "Red", "Rock", "Contoy", "Quintana Roo"],
  },
  "24": {
    title: "Fishery Management Plan – Pink Shrimp",
    description: "Pink shrimp fishery in the Campeche Bank",
    tags: ["Management Plan", "Shrimp", "Pink", "Campeche Bank"],
  },
  "25": {
    title: "Fishery Management Plan – Conch of the Campeche Coast",
    description: "Conch fishery on the Campeche coast",
    tags: ["Management Plan", "Conch", "Coast", "Campeche"],
  },
  "26": {
    title: "Fishery Management Plan – Gulf Corvina",
    description: "Gulf corvina fishery in the Gulf of California",
    tags: ["Management Plan", "Gulf Corvina", "Gulf of California"],
  },
  "27": {
    title: "Fishery Management Plan – Sea Urchin",
    description: "Red and purple sea urchin fishery",
    tags: ["Management Plan", "Sea Urchin", "Red", "Purple"],
  },
  "28": {
    title: "Fishery Management Plan – Swimming Crab of Sinaloa and Sonora",
    description: "Swimming crab fishery in Sinaloa and Sonora",
    tags: ["Management Plan", "Swimming Crab", "Sinaloa", "Sonora"],
  },
  "29": {
    title: "Fishery Management Plan – Spiny Lobster of Yucatán",
    description: "Spiny lobster fishery in Yucatán",
    tags: ["Management Plan", "Spiny Lobster", "Yucatán"],
  },
  "30": {
    title: "Fishery Management Plan – Striped and White Mullet",
    description: "Mullet fishery in Tamaulipas and Veracruz",
    tags: ["Management Plan", "Striped Mullet", "White Mullet", "Tamaulipas", "Veracruz"],
  },
  "31": {
    title: "Fishery Management Plan – Grouper and Associated Species",
    description: "Grouper and associated species fishery in the Yucatán Peninsula",
    tags: ["Management Plan", "Grouper", "Associated Species", "Yucatán Peninsula"],
  },
  "32": {
    title: "Fishery Management Plan – Small Pelagics of the Northwest (2023)",
    description: "Sardine, anchovy and other small pelagics fishery in the northwest (2023 update)",
    tags: ["Management Plan", "Small Pelagics", "Northwest", "Mexico", "2023"],
  },
  "33": {
    title: "Fishery Management Plan – Small Pelagics of the Northwest (2012)",
    description: "Sardine, anchovy and other small pelagics fishery in the northwest (2012 version)",
    tags: ["Management Plan", "Small Pelagics", "Northwest", "Mexico", "2012"],
  },
  "34": {
    title: "Fishery Management Plan – Sea Cucumber in Yucatán",
    description: "Sea cucumber fishery in the Yucatán Peninsula",
    tags: ["Management Plan", "Sea Cucumber", "Yucatán Peninsula"],
  },
  "35": {
    title: "Fishery Management Plan – Octopus of the Gulf of Mexico and Caribbean Sea",
    description: "Octopus fishery in the Gulf of Mexico and Caribbean Sea",
    tags: ["Management Plan", "Octopus", "Gulf of Mexico", "Caribbean Sea"],
  },
  "36": {
    title: "Fishery Management Plan – Snook of the Gulf of Mexico and Caribbean Sea",
    description: "Snook fishery in the Gulf of Mexico and Caribbean Sea",
    tags: ["Management Plan", "Snook", "Gulf of Mexico", "Caribbean Sea"],
  },

  // Zonas de refugio pesquero
  "37": {
    title: "Fishery Refuge Zone – San Cosme to Punta Coyote Network, BCS",
    description: "Extends the network of refuges between San Cosme and Punta Coyote, BCS",
    tags: ["ZRP", "Refuge Zone", "San Cosme", "Punta Coyote", "Baja California Sur"],
  },
  "38": {
    title: "Fishery Refuge Zone – West Coast of Baja California Sur",
    description: "Refuge off the western coast of BCS and measures to reduce sea turtle bycatch",
    tags: ["ZRP", "Refuge Zone", "Sea Turtles", "West Coast", "Baja California Sur"],
  },
  "39": {
    title: "Fishery Refuge Zone – Términos Lagoon, Campeche",
    description: "Permanent partial refuge in Laguna de Términos, Campeche",
    tags: ["ZRP", "Refuge Zone", "Términos Lagoon", "Campeche", "Permanent"],
  },
  "40": {
    title: "Fishery Refuge Zone – Sian Ka'an, Quintana Roo",
    description: "Expands the Sian Ka'an (Espíritu Santo Bay) refuge network, Quintana Roo",
    tags: ["ZRP", "Refuge Zone", "Sian Ka'an", "Espíritu Santo Bay", "Quintana Roo"],
  },
  "41": {
    title: "Fishery Refuge Zone – Ascensión Bay, Quintana Roo",
    description: "Two permanent partial refuges in Ascensión Bay, Quintana Roo",
    tags: ["ZRP", "Refuge Zone", "Ascensión Bay", "Quintana Roo", "Permanent"],
  },
  "42": {
    title: "Fishery Refuge Zone – San Felipe and Dzilam de Bravo, Yucatán",
    description: "Temporary partial refuge off San Felipe and Dzilam de Bravo, Yucatán",
    tags: ["ZRP", "Refuge Zone", "San Felipe", "Dzilam de Bravo", "Yucatán", "Temporary"],
  },
  "43": {
    title: "Fishery Refuge Zone – El Cuyo, Tizimín, Yucatán",
    description: "Temporary partial refuge off El Cuyo, Tizimín, Yucatán",
    tags: ["ZRP", "Refuge Zone", "El Cuyo", "Tizimín", "Yucatán", "Temporary"],
  },
  "44": {
    title: "Fishery Refuge Zone – Chabihau, Yobaín, Yucatán",
    description: "Temporary partial refuge off Chabihau, Yobaín, Yucatán",
    tags: ["ZRP", "Refuge Zone", "Chabihau", "Yobaín", "Yucatán", "Temporary"],
  },
  "45": {
    title: "Fishery Refuge Zone – Celestún, Yucatán",
    description: "Temporary partial refuge off Celestún, Yucatán",
    tags: ["ZRP", "Refuge Zone", "Celestún", "Yucatán", "Temporary"],
  },
  "46": {
    title: "Fishery Refuge Zone – Isla Natividad, Mulegé, BCS",
    description: "Two permanent partial refuges next to Isla Natividad, Mulegé, BCS",
    tags: ["ZRP", "Refuge Zone", "Isla Natividad", "Mulegé", "Baja California Sur", "Permanent"],
  },
  "47": {
    title: "Fishery Refuge Zone – Punta Herrero, Quintana Roo",
    description: "Temporary full refuge at Punta Herrero, Quintana Roo",
    tags: ["ZRP", "Refuge Zone", "Punta Herrero", "Felipe Carrillo Puerto", "Tulum", "Quintana Roo", "Temporary"],
  },
  "48": {
    title: "Fishery Refuge Zone – Akumal, Quintana Roo",
    description: "Fishing refuge in Akumal, Quintana Roo",
    tags: ["ZRP", "Refuge Zone", "Akumal", "Quintana Roo"],
  },
  "49": {
    title: "Fishery Refuge Zone – Nizuc Channel, Benito Juárez, Quintana Roo",
    description: "Permanent full refuge in the Nizuc Channel, Benito Juárez, Quintana Roo",
    tags: ["ZRP", "Refuge Zone", "Nizuc Channel", "Benito Juárez", "Quintana Roo", "Permanent"],
  },
  "50": {
    title: "Fishery Refuge Zone – Banco Chinchorro, Othón P. Blanco, Quintana Roo",
    description: "Temporary full refuge at Banco Chinchorro, Quintana Roo",
    tags: ["ZRP", "Refuge Zone", "Banco Chinchorro", "Othón P. Blanco", "Quintana Roo", "Temporary"],
  },
  "51": {
    title: "Fishery Refuge Zone – Altata Bay-Ensenada del Pabellón Lagoon System, Sinaloa",
    description: "Permanent full refuge in the Altata-Ensenada del Pabellón lagoon system, Sinaloa",
    tags: ["ZRP", "Refuge Zone", "Lagoon System", "Altata Bay", "Ensenada del Pabellón", "Navolato", "Sinaloa", "Permanent"],
  },
  "52": {
    title: "Fishery Refuge Zone – Jitzamuri-Agiabampo Bay Lagoon System, Sinaloa",
    description: "Permanent full refuge in the Jitzamuri-Agiabampo lagoon system, Sinaloa",
    tags: ["ZRP", "Refuge Zone", "Lagoon System", "Jitzamuri Bay", "Agiabampo", "Ahome", "Sinaloa", "Permanent"],
  },
  "53": {
    title: "Fishery Refuge Zone – Puerto Libertad, Pitiquito, Sonora",
    description: "Temporary full refuge at Puerto Libertad, Pitiquito, Sonora",
    tags: ["ZRP", "Refuge Zone", "Puerto Libertad", "Pitiquito", "Sonora", "Temporary"],
  },
  "54": {
    title: "Fishery Refuge Zone – San Pedro Nolasco Island, Guaymas, Sonora",
    description: "Three temporary full refuges at San Pedro Nolasco Island, Guaymas, Sonora",
    tags: ["ZRP", "Refuge Zone", "San Pedro Nolasco Island", "Guaymas", "Sonora", "Temporary"],
  },

  // NOMs y avisos
  "55": {
    title: "NOM-001-SAG/PESC-2013 – Responsible Purse-Seine Fishing for Tunas",
    description: "Tuna purse-seine fishing and dolphin protection during sets",
    tags: ["NOM", "Tunas", "Purse Seine", "Responsible Fishing"],
  },
  "56": {
    title: "NOM-002-SAG/PESC-2013 – Use of Shrimp Species",
    description: "Shrimp fishing in federal waters: gear, vessels and areas",
    tags: ["NOM", "Shrimp", "Use", "Federal Waters"],
  },
  "57": {
    title: "Notice Authorizing Atlantic Seabob Fishing",
    description: "Allows commercial seabob shrimp fishing off Campeche and Tabasco",
    tags: ["Notice", "Atlantic Seabob", "Campeche", "Tabasco", "Commercial Fishing"],
  },
  "58": {
    title: "Notice Authorizing Charangas",
    description: "Allows shrimp fishing with charangas in lagoons of Tamaulipas and northern Veracruz",
    tags: ["Notice", "Charangas", "Fishing Gear", "Tamaulipas", "Veracruz"],
  },
  "59": {
    title: "Notice Authorizing Magdalena I and Suripera Nets",
    description: "Allows shrimp fishing with Magdalena I and suripera nets in Magdalena-Almejas Bay, BCS",
    tags: ["Notice", "Nets", "Magdalena I", "Suripera", "Bahía Magdalena", "Baja California Sur"],
  },
  "60": {
    title: "Notice on Small Boats in Sinaloa",
    description: "Allows small boats to trawl for shrimp off the coast of Sinaloa",
    tags: ["Notice", "Small Boats", "Trawl Nets", "Sinaloa", "Shrimp"],
  },
  "61": {
    title: "NOM-003-SAG/PESC-2018 – Small Pelagic Fish with Purse Seiners",
    description: "Sardine and anchovy purse-seine fishing in the Pacific and Gulf of California",
    tags: ["NOM", "Small Pelagics", "Purse Seiners", "Pacific Ocean", "Gulf of California"],
  },
  "62": {
    title: "NOM-004-SAG/PESC-2015 – Pacific Calico Scallop",
    description: "Pacific calico scallop fishing",
    tags: ["NOM", "Pacific Calico Scallop", "Argopecten circularis", "Use"],
  },
  "63": {
    title: "NOM-005-PESC-1993 – Abalone in the Baja California Peninsula",
    description: "Abalone fishing in the Baja California peninsula",
    tags: ["NOM", "Abalone", "Baja California Peninsula", "Use"],
  },
  "64": {
    title: "NOM-006-SAG/PESC-2016 – All Lobster Species",
    description: "Lobster fishing in the Gulf of Mexico, Caribbean Sea and Pacific",
    tags: ["NOM", "Lobster", "Gulf of Mexico", "Caribbean Sea", "Pacific Ocean"],
  },
  "65": {
    title: "NOM-007-SAG/PESC-2015 – Red and Purple Sea Urchin",
    description: "Red and purple sea urchin fishing off western Baja California",
    tags: ["NOM", "Red Sea Urchin", "Purple Sea Urchin", "Pacific Ocean", "Baja California"],
  },
  "66": {
    title: "NOM-008-SAG/PESC-2015 – Octopus Species",
    description: "Octopus fishing in the Gulf of Mexico and Caribbean Sea",
    tags: ["NOM", "Octopus", "Gulf of Mexico", "Caribbean Sea", "Use"],
  },
  "67": {
    title: "NOM-009-SAG/PESC-2015 – Procedure for Closed Seasons and Areas",
    description: "How closed seasons and areas for aquatic species are set",
    tags: ["NOM", "Closed Seasons", "Closed Areas", "Aquatic Flora", "Aquatic Fauna"],
  },
  "68": {
    title: "NOM-012-SAG/PESC-2014 – El Cuchillo-Solidaridad Dam, Nuevo León",
    description: "Fishing in the El Cuchillo-Solidaridad reservoir, Nuevo León",
    tags: ["NOM", "El Cuchillo Dam", "Solidaridad", "China", "Nuevo León"],
  },
  "69": {
    title: "NOM-013-SAG/PESC-2016 – Conch Species",
    description: "Conch fishing in the Gulf of Mexico and Caribbean Sea",
    tags: ["NOM", "Conch", "Gulf of Mexico", "Caribbean Sea", "Use"],
  },
  "70": {
    title: "NOM-014-SAG/PESC-2015 – Geoduck Clam",
    description: "Geoduck fishing in the Pacific and Gulf of California",
    tags: ["NOM", "Geoduck Clam", "Panopea generosa", "Panopea globosa", "Pacific Ocean"],
  },
  "71": {
    title: "NOM-015-SAG/PESC-2016 – Oyster in Tabasco",
    description: "Oyster fishing in the coastal lagoons of Tabasco",
    tags: ["NOM", "Oyster", "Crassostrea virginica", "Tabasco", "Lagoon Systems"],
  },
  "72": {
    title: "NOM-016-SAG/PESC-2014 – Striped and White Mullet",
    description: "Mullet fishing in the Gulf of Mexico, Caribbean Sea and Pacific",
    tags: ["NOM", "Striped Mullet", "White Mullet", "Lebrancha", "Gulf of Mexico", "Pacific Ocean"],
  },
  "73": {
    title: "Amendment to NOM-017-PESC-1994 – Sport and Recreational Fishing",
    description: "Amends the standard on sport and recreational fishing in federal waters",
    tags: ["NOM", "Amendment", "Sport Fishing", "Recreational Fishing", "Federal Waters"],
  },
  "74": {
    title: "NOM-022-SAG/PESC-2015 – Tunas with Pole-and-Line Vessels",
    description: "Pole-and-line tuna fishing",
    tags: ["NOM", "Tunas", "Pole-and-Line Vessels", "Use"],
  },
  "75": {
    title: "NOM-023-SAG/PESC-2014 – Tunas with Longline Vessels",
    description: "Longline tuna fishing in the Gulf of Mexico and Caribbean Sea",
    tags: ["NOM", "Tunas", "Longline Vessels", "Gulf of Mexico", "Caribbean Sea"],
  },
  "76": {
    title: "NOM-026-SAG/PESC-2016 – Aguamilpa Dam, Nayarit",
    description: "Fishing in the Aguamilpa reservoir, Nayarit",
    tags: ["NOM", "Aguamilpa Dam", "Nayarit", "Reservoir", "Fishery Resources"],
  },
  "77": {
    title: "NOM-028-SAG/PESC-2016 – Fernando Hiriart Balderrama Dam (Zimapán)",
    description: "Fishing in the Zimapán reservoir, Hidalgo and Querétaro",
    tags: ["NOM", "Zimapán Dam", "Fernando Hiriart", "Hidalgo", "Querétaro"],
  },
  "78": {
    title: "NOM-029-PESC-2006 – Responsible Fishing for Sharks and Rays",
    description: "Shark and ray fishing: gear, vessels and management measures",
    tags: ["NOM", "Sharks", "Rays", "Responsible Fishing", "Use"],
  },
  "79": {
    title: "NOM-032-SAG/PESC-2015 – Lake Chapala, Jalisco and Michoacán",
    description: "Fishing in Lake Chapala, Jalisco and Michoacán",
    tags: ["NOM", "Lake Chapala", "Jalisco", "Michoacán", "Responsible Fishing"],
  },
  "80": {
    title: "NOM-033-SAG/PESC-2014 – Champayán Lagoon System and Tamesí River, Tamaulipas",
    description: "Fishing in the Champayán lagoon system and Tamesí River, Tamaulipas",
    tags: ["NOM", "Lagoon System", "Champayán", "Tamesí River", "Tamaulipas"],
  },
  "81": {
    title: "NOM-034-SAG/PESC-2014 – Emilio Portes Gil Dam (San Lorenzo), Tamaulipas",
    description: "Fishing in the Emilio Portes Gil (San Lorenzo) reservoir, Tamaulipas",
    tags: ["NOM", "Emilio Portes Gil Dam", "San Lorenzo", "Tamaulipas", "Reservoir"],
  },
  "82": {
    title: "NOM-035-SAG/PESC-2014 – José S. Noriega Dam (Vaquerías), Nuevo León",
    description: "Fishing in the José S. Noriega (Vaquerías) reservoir, Nuevo León",
    tags: ["NOM", "José S. Noriega Dam", "Vaquerías", "Mimbres", "Nuevo León"],
  },
  "83": {
    title: "NOM-036-SAG/PESC-2015 – Lake Pátzcuaro, Michoacán",
    description: "Fishing in Lake Pátzcuaro, Michoacán",
    tags: ["NOM", "Lake Pátzcuaro", "Michoacán", "Responsible Fishing"],
  },
  "84": {
    title: "NOM-037-PESC-2004 – Usumacinta Wetlands Lagoon System",
    description: "Fishing in the Usumacinta wetlands (Chiapas, Tabasco and Campeche)",
    tags: ["NOM", "Wetlands", "Usumacinta", "Chiapas", "Tabasco", "Campeche"],
  },
  "85": {
    title: "Amendment to NOM-037-PESC-2004 – Sport and Recreational Fishing",
    description: "Allows sport and recreational fishing every day in the Usumacinta wetlands",
    tags: ["NOM", "Amendment", "Sport Fishing", "Recreational Fishing"],
  },
  "86": {
    title: "NOM-039-PESC-2003 – Responsible Swimming Crab Fishing in the Pacific Ocean",
    description: "Swimming crab fishing on the Pacific coast",
    tags: ["NOM", "Swimming Crab", "Pacific Ocean", "Responsible Fishing"],
  },
  "87": {
    title: "NOM-041-PESC-2004 – Lake Catemaco, Veracruz",
    description: "Fishing in Lake Catemaco, Veracruz",
    tags: ["NOM", "Lake Catemaco", "Veracruz", "Responsible Fishing"],
  },
  "88": {
    title: "NOM-042-PESC-2003 – Falcón Dam, Tamaulipas",
    description: "Fishing in the Falcón reservoir, Tamaulipas",
    tags: ["NOM", "Falcón Dam", "Tamaulipas", "Reservoir"],
  },
  "89": {
    title: "NOM-043-PESC-2003 – Marte R. Gómez Dam, Tamaulipas",
    description: "Fishing in the Marte R. Gómez reservoir, Tamaulipas",
    tags: ["NOM", "Marte R. Gómez Dam", "Tamaulipas", "Reservoir"],
  },
  "90": {
    title: "NOM-044-SAG/PESC-2017 – La Boquilla Dam, Chihuahua",
    description: "Fishing in the La Boquilla reservoir, Chihuahua",
    tags: ["NOM", "La Boquilla Dam", "Chihuahua", "Reservoir"],
  },
  "91": {
    title: "NOM-045-SAG/PESC-2015 – Stone Crab in Campeche",
    description: "Stone crab fishing in Campeche",
    tags: ["NOM", "Stone Crab", "Menippe mercenaria", "Campeche"],
  },
  "92": {
    title: "NOM-046-SAG/PESC-2017 – La Amistad Dam, Coahuila",
    description: "Fishing in the La Amistad reservoir, Coahuila",
    tags: ["NOM", "La Amistad Dam", "Coahuila", "Reservoir"],
  },
  "93": {
    title: "NOM-047-SAG/PESC-2014 – Identification of Shrimp Origin",
    description: "How shrimp is labeled as farmed, offshore or from estuaries and bays",
    tags: ["NOM", "Identification", "Farmed Shrimp", "Marine Waters", "Estuaries"],
  },
  "94": {
    title: "NOM-049-SAG/PESC-2014 – Procedure for Refuge Zones",
    description: "How fishing refuge zones are established",
    tags: ["NOM", "Refuge Zones", "Fishery Resources", "Procedure"],
  },
  "95": {
    title: "NOM-050-PESC-2004 – Lake Tecocomulco, Hidalgo",
    description: "Fishing in Lake Tecocomulco, Hidalgo",
    tags: ["NOM", "Lake Tecocomulco", "Hidalgo", "Reservoir"],
  },
  "96": {
    title: "NOM-058-SAG/PESC/SEMARNAT-2013 – Pearl Oyster Farming",
    description: "Pearl oyster farming",
    tags: ["NOM", "Pearl Oysters", "Mother-of-pearl", "Nacre Shell", "Farming"],
  },
  "97": {
    title: "NOM-060-SAG/PESC-2016 – Responsible Fishing in Inland Freshwaters",
    description: "Fishing in federal freshwater rivers, lakes and reservoirs",
    tags: ["NOM", "Inland Waters", "Freshwater", "Responsible Fishing"],
  },
  "98": {
    title: "NOM-061-SAG-PESC/SEMARNAT-2016 – Turtle Excluder Devices",
    description: "Turtle excluder devices in shrimp trawl nets",
    tags: ["NOM", "Excluder Devices", "Sea Turtles", "Trawl Fleet", "Shrimp"],
  },
  "99": {
    title: "NOM-062-SAG/PESC-2014 – Satellite Vessel Monitoring System",
    description: "Satellite tracking and monitoring of fishing vessels",
    tags: ["NOM", "Location", "Satellite Monitoring", "Fishing Vessels"],
  },
  "100": {
    title: "NOM-063-PESC-2005 – Gulf Corvina in the Upper Gulf of California",
    description: "Gulf corvina fishing in the Upper Gulf of California and Colorado River delta",
    tags: ["NOM", "Gulf Corvina", "Cynoscion othonopterus", "Upper Gulf of California", "Colorado River Delta"],
  },
  "101": {
    title: "NOM-064-SAG/PESC/SEMARNAT-2013 – Prohibited Fishing Systems, Methods and Techniques",
    description: "Banned fishing gear, methods and techniques in federal waters",
    tags: ["NOM", "Prohibited Systems", "Fishing Methods", "Prohibited Techniques"],
  },
  "102": {
    title: "NOM-065-SAG/PESC-2014 – Grouper and Associated Species",
    description: "Grouper and associated species fishing in the Gulf of Mexico and Caribbean Sea",
    tags: ["NOM", "Grouper", "Associated Species", "Gulf of Mexico", "Caribbean Sea"],
  },
  "103": {
    title: "NOM-070-SAG/PESC-2014 – La Muñeca Dam, San Luis Potosí",
    description: "Fishing in the La Muñeca reservoir, San Luis Potosí",
    tags: ["NOM", "La Muñeca Dam", "San Luis Potosí", "Reservoir"],
  },
  "104": {
    title: "NOM-074-SAG/PESC-2014 – Aquatic Fauna Exclusion Systems (SEFA)",
    description: "Systems that keep wild fauna out of shrimp farms in Sinaloa",
    tags: ["NOM", "SEFA", "Exclusion Systems", "Aquatic Fauna", "Shrimp Farming", "Sinaloa"],
  },

  // Carta Nacional Pesquera
  "105": cnp("2025"),
  "106": cnp("2023"),
  "107": cnp("2022"),
  "108": cnp("2018"),
  "109": cnp("2012", true),
  "110": cnp("2012"),
  "111": cnp("2010"),
  "112": cnp("2006"),
  "113": cnp("2004"),
  "114": cnp("2000"),
}

// Documento con título, descripción y etiquetas en el idioma pedido.
export const documentoEnIdioma = (idioma: Idioma, doc: DocumentItem): DocumentItem => {
  const en = idioma === "en" ? DOCUMENTOS_EN[doc.id] : undefined
  return en ? { ...doc, ...en } : doc
}

// Textos en los que se busca un documento: en inglés, los traducidos y los
// originales (así "Ley" y "Law" encuentran lo mismo).
export const textosBusquedaDocumento = (idioma: Idioma, doc: DocumentItem): string[] => {
  const base = [doc.title, doc.description, ...doc.tags]
  const en = idioma === "en" ? DOCUMENTOS_EN[doc.id] : undefined
  return en ? [...base, en.title, en.description, ...en.tags] : base
}
