// Traducciones al inglés de la biblioteca normativa (lib/normativas-data.ts),
// indexadas por `id`. Las claves oficiales (NOM-…, LGPAS, CNP) y los nombres
// propios de lugares se conservan. Si un documento no está aquí se muestra en
// español, así uno nuevo nunca se pierde.

import type { Idioma } from "@/lib/i18n"
import type { DocumentItem } from "@/lib/normativas-data"

type Traduccion = Pick<DocumentItem, "title" | "description" | "tags">

const cnp = (version: string, actualizacion = false): Traduccion => ({
  title: `National Fisheries Chart, ${version} edition${actualizacion ? " – Update" : ""}`,
  description: `Fisheries policy instrument with the assessment of Mexico's fishing and aquaculture activity, ${actualizacion ? `update of the ${version} edition` : `${version} edition`}`,
  tags: ["CNP", "National Fisheries Chart", version, ...(actualizacion ? ["Update"] : []), "Fisheries Policy", ...(actualizacion ? [] : ["Assessment"])],
})

const DOCUMENTOS_EN: Record<string, Traduccion> = {
  // Leyes y reglamentos
  "1": {
    title: "General Law of Ecological Balance and Environmental Protection (LGEEPA)",
    description: "Legal framework that sets the basis for preserving and restoring ecological balance and protecting the environment",
    tags: ["Law", "Ecological Balance", "Environmental Protection", "LGEEPA"],
  },
  "2": {
    title: "General Law of Sustainable Fisheries and Aquaculture (LGPAS)",
    description: "General legal framework that regulates fishing and aquaculture in Mexico",
    tags: ["Law", "Fisheries", "Aquaculture", "Sustainability", "LGPAS"],
  },
  "3": {
    title: "General Wildlife Law (LGVS)",
    description: "Regulation for the conservation and sustainable use of wildlife and its habitat",
    tags: ["Law", "Wildlife", "Conservation", "LGVS"],
  },
  "4": {
    title: "General Law of National Assets",
    description: "Legal framework that regulates the administration and disposal of the nation's public and private domain assets",
    tags: ["Law", "National Assets", "Public Domain"],
  },
  "5": {
    title: "Federal Law of the Sea",
    description: "Regulation of the use of marine resources and the delimitation of Mexico's marine zones",
    tags: ["Law", "Sea", "Marine Resources", "Marine Zones"],
  },
  "6": {
    title: "National Waters Law",
    description: "Legal framework that regulates the exploitation, use and management of national waters",
    tags: ["Law", "National Waters", "Water Resources"],
  },
  "7": {
    title: "Regulations of the Fisheries Law",
    description: "Regulations that set the provisions for applying the Fisheries Law",
    tags: ["Regulations", "Fisheries", "Application"],
  },
  "8": {
    title: "Regulations of the General Wildlife Law",
    description: "Regulations that set the provisions for applying the LGVS",
    tags: ["Regulations", "Wildlife", "LGVS"],
  },

  // Planes de manejo
  "9": {
    title: "Fishery Management Plan – Sharks and Rays of the Gulf of Mexico and Caribbean Sea",
    description: "Fishery management plan for the conservation and sustainable use of sharks and rays",
    tags: ["Management Plan", "Sharks", "Rays", "Gulf of Mexico", "Caribbean Sea"],
  },
  "10": {
    title: "Fishery Management Plan – Octopus on the East Coast of Baja California",
    description: "Fishery management plan for octopus on the east coast of Baja California",
    tags: ["Management Plan", "Octopus", "Baja California", "East Coast"],
  },
  "11": {
    title: "Fishery Management Plan – Chocolate Clam in Loreto, BCS",
    description: "Fishery management plan for chocolate clam in the municipality of Loreto, Baja California Sur",
    tags: ["Management Plan", "Chocolate Clam", "Loreto", "Baja California Sur"],
  },
  "12": {
    title: "Fishery Management Plan – Snook (robalo garabato), Colorado Snapper and Corvinas",
    description: "Fishery management plan for Marismas Nacionales, Nayarit and Sinaloa",
    tags: ["Management Plan", "Snook", "Robalo Garabato", "Colorado Snapper", "Corvinas", "Nayarit", "Sinaloa"],
  },
  "13": {
    title: "Fishery Management Plan – Bluefin Tuna in the Eastern Pacific",
    description: "Fishery management plan for bluefin tuna in the Eastern Pacific",
    tags: ["Management Plan", "Tuna", "Bluefin", "Eastern Pacific"],
  },
  "14": {
    title: "Fishery Management Plan – Ignacio Allende Dam, San Miguel de Allende",
    description: "Fishery management plan for the Ignacio Allende Dam, municipality of San Miguel de Allende, Guanajuato",
    tags: ["Management Plan", "Ignacio Allende Dam", "San Miguel de Allende", "Guanajuato"],
  },
  "15": {
    title: "Fishery Management Plan – Cebolletas Dam",
    description: "Fishery management plan for the Cebolletas Dam",
    tags: ["Management Plan", "Cebolletas Dam"],
  },
  "16": {
    title: "Fishery Management Plan – Barred Sand Bass in the Baja California Peninsula",
    description: "Fishery management plan for barred sand bass (Paralabrax nebulifer) in the Baja California Peninsula",
    tags: ["Management Plan", "Barred Sand Bass", "Paralabrax nebulifer", "Baja California Peninsula"],
  },
  "17": {
    title: "Fishery Management Plan – Altata-Ensenada del Pabellón Lagoon System",
    description: "Ecosystem-based fishery management plan for the Altata-Ensenada del Pabellón Lagoon System, Sinaloa",
    tags: ["Management Plan", "Lagoon System", "Altata", "Ensenada del Pabellón", "Sinaloa", "Ecosystem-based"],
  },
  "18": {
    title: "Fishery Management Plan – Yellowfin Tuna in the Gulf of Mexico",
    description: "Fishery management plan for yellowfin tuna in the Gulf of Mexico",
    tags: ["Management Plan", "Tuna", "Yellowfin", "Gulf of Mexico"],
  },
  "19": {
    title: "Fishery Management Plan – Yellowfin Tuna of the Pacific Ocean",
    description: "Fishery management plan for yellowfin tuna of the Mexican Pacific Ocean",
    tags: ["Management Plan", "Tuna", "Yellowfin", "Pacific Ocean"],
  },
  "20": {
    title: "Fishery Management Plan – Jumbo Squid",
    description: "Fishery management plan for jumbo squid",
    tags: ["Management Plan", "Jumbo Squid"],
  },
  "21": {
    title: "Fishery Management Plan – Atlantic Seabob",
    description: "Fishery management plan for Atlantic seabob in Campeche and Tabasco",
    tags: ["Management Plan", "Shrimp", "Atlantic Seabob", "Campeche", "Tabasco"],
  },
  "22": {
    title: "Fishery Management Plan – Brown and White Shrimp",
    description: "Fishery management plan for brown shrimp and white shrimp of Tamaulipas and Veracruz",
    tags: ["Management Plan", "Shrimp", "Brown", "White", "Tamaulipas", "Veracruz"],
  },
  "23": {
    title: "Fishery Management Plan – Red and Rock Shrimp",
    description: "Fishery management plan for red shrimp and rock shrimp of the Contoy fishing grounds, Quintana Roo",
    tags: ["Management Plan", "Shrimp", "Red", "Rock", "Contoy", "Quintana Roo"],
  },
  "24": {
    title: "Fishery Management Plan – Pink Shrimp",
    description: "Fishery management plan for pink shrimp in the Campeche Bank",
    tags: ["Management Plan", "Shrimp", "Pink", "Campeche Bank"],
  },
  "25": {
    title: "Fishery Management Plan – Conch of the Campeche Coast",
    description: "Fishery management plan for conch along the coast of the State of Campeche",
    tags: ["Management Plan", "Conch", "Coast", "Campeche"],
  },
  "26": {
    title: "Fishery Management Plan – Gulf Corvina",
    description: "Fishery management plan for Gulf corvina of the Gulf of California",
    tags: ["Management Plan", "Gulf Corvina", "Gulf of California"],
  },
  "27": {
    title: "Fishery Management Plan – Sea Urchin",
    description: "Fishery management plan for red and purple sea urchin",
    tags: ["Management Plan", "Sea Urchin", "Red", "Purple"],
  },
  "28": {
    title: "Fishery Management Plan – Swimming Crab of Sinaloa and Sonora",
    description: "Fishery management plan for swimming crab of Sinaloa and Sonora",
    tags: ["Management Plan", "Swimming Crab", "Sinaloa", "Sonora"],
  },
  "29": {
    title: "Fishery Management Plan – Spiny Lobster of Yucatán",
    description: "Fishery management plan for spiny lobster of Yucatán",
    tags: ["Management Plan", "Spiny Lobster", "Yucatán"],
  },
  "30": {
    title: "Fishery Management Plan – Striped and White Mullet",
    description: "Fishery management plan for striped mullet and white mullet in Tamaulipas and Veracruz",
    tags: ["Management Plan", "Striped Mullet", "White Mullet", "Tamaulipas", "Veracruz"],
  },
  "31": {
    title: "Fishery Management Plan – Grouper and Associated Species",
    description: "Fishery management plan for grouper and associated species in the Yucatán Peninsula",
    tags: ["Management Plan", "Grouper", "Associated Species", "Yucatán Peninsula"],
  },
  "32": {
    title: "Fishery Management Plan – Small Pelagics of the Northwest (2023)",
    description: "Fishery management plan for small pelagic fish of northwestern Mexico (2023 update)",
    tags: ["Management Plan", "Small Pelagics", "Northwest", "Mexico", "2023"],
  },
  "33": {
    title: "Fishery Management Plan – Small Pelagics of the Northwest (2012)",
    description: "Fishery management plan for small pelagic fish of northwestern Mexico (2012 version)",
    tags: ["Management Plan", "Small Pelagics", "Northwest", "Mexico", "2012"],
  },
  "34": {
    title: "Fishery Management Plan – Sea Cucumber in Yucatán",
    description: "Fishery management plan for sea cucumber in the Yucatán Peninsula",
    tags: ["Management Plan", "Sea Cucumber", "Yucatán Peninsula"],
  },
  "35": {
    title: "Fishery Management Plan – Octopus of the Gulf of Mexico and Caribbean Sea",
    description: "Fishery management plan for octopus in the Gulf of Mexico and Caribbean Sea",
    tags: ["Management Plan", "Octopus", "Gulf of Mexico", "Caribbean Sea"],
  },
  "36": {
    title: "Fishery Management Plan – Snook of the Gulf of Mexico and Caribbean Sea",
    description: "Fishery management plan for snook of the Gulf of Mexico and Caribbean Sea",
    tags: ["Management Plan", "Snook", "Gulf of Mexico", "Caribbean Sea"],
  },

  // Zonas de refugio pesquero
  "37": {
    title: "Fishery Refuge Zone – San Cosme to Punta Coyote Network, BCS",
    description: "Agreement that amends and extends, for the second time, the term of the network of refuge zones in marine waters off the east coast of Baja California Sur",
    tags: ["ZRP", "Refuge Zone", "San Cosme", "Punta Coyote", "Baja California Sur"],
  },
  "38": {
    title: "Fishery Refuge Zone – West Coast of Baja California Sur",
    description: "Agreement that establishes a fishery refuge zone and new measures to reduce fishing interactions with sea turtles",
    tags: ["ZRP", "Refuge Zone", "Sea Turtles", "West Coast", "Baja California Sur"],
  },
  "39": {
    title: "Fishery Refuge Zone – Términos Lagoon, Campeche",
    description: "Agreement that establishes a permanent partial refuge zone in marine waters of Términos Lagoon, Campeche",
    tags: ["ZRP", "Refuge Zone", "Términos Lagoon", "Campeche", "Permanent"],
  },
  "40": {
    title: "Fishery Refuge Zone – Sian Ka'an, Quintana Roo",
    description: "Agreement that extends, for the second time, the network of fishery refuge zones in the Sian Ka'an area, Espíritu Santo Bay",
    tags: ["ZRP", "Refuge Zone", "Sian Ka'an", "Espíritu Santo Bay", "Quintana Roo"],
  },
  "41": {
    title: "Fishery Refuge Zone – Ascensión Bay, Quintana Roo",
    description: "Agreement that establishes a network of two permanent partial fishery refuge zones in Ascensión Bay",
    tags: ["ZRP", "Refuge Zone", "Ascensión Bay", "Quintana Roo", "Permanent"],
  },
  "42": {
    title: "Fishery Refuge Zone – San Felipe and Dzilam de Bravo, Yucatán",
    description: "Agreement that establishes a temporary partial refuge zone off the municipalities of San Felipe and Dzilam de Bravo",
    tags: ["ZRP", "Refuge Zone", "San Felipe", "Dzilam de Bravo", "Yucatán", "Temporary"],
  },
  "43": {
    title: "Fishery Refuge Zone – El Cuyo, Tizimín, Yucatán",
    description: "Agreement that establishes a temporary partial refuge zone in the area parallel to the town of El Cuyo, Municipality of Tizimín",
    tags: ["ZRP", "Refuge Zone", "El Cuyo", "Tizimín", "Yucatán", "Temporary"],
  },
  "44": {
    title: "Fishery Refuge Zone – Chabihau, Yobaín, Yucatán",
    description: "Agreement that establishes a temporary partial refuge zone off the town of Chabihau, Municipality of Yobaín",
    tags: ["ZRP", "Refuge Zone", "Chabihau", "Yobaín", "Yucatán", "Temporary"],
  },
  "45": {
    title: "Fishery Refuge Zone – Celestún, Yucatán",
    description: "Agreement that establishes a temporary partial fishery refuge zone off the Municipality of Celestún",
    tags: ["ZRP", "Refuge Zone", "Celestún", "Yucatán", "Temporary"],
  },
  "46": {
    title: "Fishery Refuge Zone – Isla Natividad, Mulegé, BCS",
    description: "Agreement that establishes a network of two permanent partial fishery refuge zones adjacent to Isla Natividad",
    tags: ["ZRP", "Refuge Zone", "Isla Natividad", "Mulegé", "Baja California Sur", "Permanent"],
  },
  "47": {
    title: "Fishery Refuge Zone – Punta Herrero, Quintana Roo",
    description: "Agreement that establishes a temporary total fishery refuge zone in the waters of Punta Herrero, adjacent to Felipe Carrillo Puerto and Tulum",
    tags: ["ZRP", "Refuge Zone", "Punta Herrero", "Felipe Carrillo Puerto", "Tulum", "Quintana Roo", "Temporary"],
  },
  "48": {
    title: "Fishery Refuge Zone – Akumal, Quintana Roo",
    description: "Agreement that establishes a fishery refuge zone in marine waters of the Akumal area",
    tags: ["ZRP", "Refuge Zone", "Akumal", "Quintana Roo"],
  },
  "49": {
    title: "Fishery Refuge Zone – Nizuc Channel, Benito Juárez, Quintana Roo",
    description: "Agreement that establishes a permanent total fishery refuge zone in the waters of the Nizuc Channel, adjacent to the Municipality of Benito Juárez",
    tags: ["ZRP", "Refuge Zone", "Nizuc Channel", "Benito Juárez", "Quintana Roo", "Permanent"],
  },
  "50": {
    title: "Fishery Refuge Zone – Banco Chinchorro, Othón P. Blanco, Quintana Roo",
    description: "Agreement that establishes a temporary total fishery refuge zone in the Banco Chinchorro area, adjacent to the Municipality of Othón P. Blanco",
    tags: ["ZRP", "Refuge Zone", "Banco Chinchorro", "Othón P. Blanco", "Quintana Roo", "Temporary"],
  },
  "51": {
    title: "Fishery Refuge Zone – Altata Bay-Ensenada del Pabellón Lagoon System, Sinaloa",
    description: "Agreement that establishes a permanent total fishery refuge zone in the Altata Bay-Ensenada del Pabellón Lagoon System",
    tags: ["ZRP", "Refuge Zone", "Lagoon System", "Altata Bay", "Ensenada del Pabellón", "Navolato", "Sinaloa", "Permanent"],
  },
  "52": {
    title: "Fishery Refuge Zone – Jitzamuri-Agiabampo Bay Lagoon System, Sinaloa",
    description: "Agreement that establishes a permanent total fishery refuge zone in the Jitzamuri-Agiabampo Bay Lagoon System",
    tags: ["ZRP", "Refuge Zone", "Lagoon System", "Jitzamuri Bay", "Agiabampo", "Ahome", "Sinaloa", "Permanent"],
  },
  "53": {
    title: "Fishery Refuge Zone – Puerto Libertad, Pitiquito, Sonora",
    description: "Agreement that establishes a temporary total fishery refuge zone in marine waters of Puerto Libertad, Municipality of Pitiquito",
    tags: ["ZRP", "Refuge Zone", "Puerto Libertad", "Pitiquito", "Sonora", "Temporary"],
  },
  "54": {
    title: "Fishery Refuge Zone – San Pedro Nolasco Island, Guaymas, Sonora",
    description: "Agreement that establishes a network of three temporary total fishery refuge zones at San Pedro Nolasco Island, off Guaymas",
    tags: ["ZRP", "Refuge Zone", "San Pedro Nolasco Island", "Guaymas", "Sonora", "Temporary"],
  },

  // NOMs y avisos
  "55": {
    title: "NOM-001-SAG/PESC-2013 – Responsible Purse-Seine Fishing for Tunas",
    description: "Standard that sets specifications for responsible purse-seine fishing operations for tunas",
    tags: ["NOM", "Tunas", "Purse Seine", "Responsible Fishing"],
  },
  "56": {
    title: "NOM-002-SAG/PESC-2013 – Use of Shrimp Species",
    description: "Standard to manage the use of shrimp species in waters under federal jurisdiction",
    tags: ["NOM", "Shrimp", "Use", "Federal Waters"],
  },
  "57": {
    title: "Notice Authorizing Atlantic Seabob Fishing",
    description: "Notice authorizing commercial fishing of Atlantic seabob in coastal marine waters of Campeche and Tabasco",
    tags: ["Notice", "Atlantic Seabob", "Campeche", "Tabasco", "Commercial Fishing"],
  },
  "58": {
    title: "Notice Authorizing Charangas",
    description: "Notice authorizing the use of charangas (fixed traps) as shrimp fishing gear in estuarine lagoon systems of Tamaulipas and northern Veracruz",
    tags: ["Notice", "Charangas", "Fishing Gear", "Tamaulipas", "Veracruz"],
  },
  "59": {
    title: "Notice Authorizing Magdalena I and Suripera Nets",
    description: "Notice authorizing the use of Magdalena I and Suripera nets to catch shrimp in the Bahía Magdalena-Almejas Lagoon System, BCS",
    tags: ["Notice", "Nets", "Magdalena I", "Suripera", "Bahía Magdalena", "Baja California Sur"],
  },
  "60": {
    title: "Notice on Small Boats in Sinaloa",
    description: "Notice authorizing small boats to operate with shrimp trawl nets in coastal marine waters of Sinaloa",
    tags: ["Notice", "Small Boats", "Trawl Nets", "Sinaloa", "Shrimp"],
  },
  "61": {
    title: "NOM-003-SAG/PESC-2018 – Small Pelagic Fish with Purse Seiners",
    description: "Standard to regulate the use of small pelagic fish with purse seiners in waters of the Pacific Ocean and Gulf of California",
    tags: ["NOM", "Small Pelagics", "Purse Seiners", "Pacific Ocean", "Gulf of California"],
  },
  "62": {
    title: "NOM-004-SAG/PESC-2015 – Pacific Calico Scallop",
    description: "Specifications for the use of Pacific calico scallop (Argopecten circularis) in waters under federal jurisdiction",
    tags: ["NOM", "Pacific Calico Scallop", "Argopecten circularis", "Use"],
  },
  "63": {
    title: "NOM-005-PESC-1993 – Abalone in the Baja California Peninsula",
    description: "Standard to regulate the use of populations of several abalone species in waters of the Baja California peninsula",
    tags: ["NOM", "Abalone", "Baja California Peninsula", "Use"],
  },
  "64": {
    title: "NOM-006-SAG/PESC-2016 – All Lobster Species",
    description: "Standard to regulate the use of all lobster species in waters of the Gulf of Mexico, Caribbean Sea and Pacific Ocean",
    tags: ["NOM", "Lobster", "Gulf of Mexico", "Caribbean Sea", "Pacific Ocean"],
  },
  "65": {
    title: "NOM-007-SAG/PESC-2015 – Red and Purple Sea Urchin",
    description: "Standard to regulate the use of red and purple sea urchin populations in Pacific Ocean waters off the west coast of Baja California",
    tags: ["NOM", "Red Sea Urchin", "Purple Sea Urchin", "Pacific Ocean", "Baja California"],
  },
  "66": {
    title: "NOM-008-SAG/PESC-2015 – Octopus Species",
    description: "Standard to manage the use of octopus species in waters of the Gulf of Mexico and Caribbean Sea",
    tags: ["NOM", "Octopus", "Gulf of Mexico", "Caribbean Sea", "Use"],
  },
  "67": {
    title: "NOM-009-SAG/PESC-2015 – Procedure for Closed Seasons and Areas",
    description: "Standard that sets the procedure for determining closed seasons and areas for the capture of aquatic flora and fauna",
    tags: ["NOM", "Closed Seasons", "Closed Areas", "Aquatic Flora", "Aquatic Fauna"],
  },
  "68": {
    title: "NOM-012-SAG/PESC-2014 – El Cuchillo-Solidaridad Dam, Nuevo León",
    description: "Standard to regulate the use of fishery resources in the El Cuchillo-Solidaridad reservoir, Municipality of China, N.L.",
    tags: ["NOM", "El Cuchillo Dam", "Solidaridad", "China", "Nuevo León"],
  },
  "69": {
    title: "NOM-013-SAG/PESC-2016 – Conch Species",
    description: "Standard to regulate the use of conch species in waters of the Gulf of Mexico and Caribbean Sea",
    tags: ["NOM", "Conch", "Gulf of Mexico", "Caribbean Sea", "Use"],
  },
  "70": {
    title: "NOM-014-SAG/PESC-2015 – Geoduck Clam",
    description: "Specifications to regulate the use of geoduck clam (Panopea generosa and Panopea globosa) in waters of the Pacific Ocean and Gulf of California",
    tags: ["NOM", "Geoduck Clam", "Panopea generosa", "Panopea globosa", "Pacific Ocean"],
  },
  "71": {
    title: "NOM-015-SAG/PESC-2016 – Oyster in Tabasco",
    description: "Standard to regulate the use of oyster (Crassostrea virginica) in the estuarine lagoon systems of the State of Tabasco",
    tags: ["NOM", "Oyster", "Crassostrea virginica", "Tabasco", "Lagoon Systems"],
  },
  "72": {
    title: "NOM-016-SAG/PESC-2014 – Striped and White Mullet",
    description: "Standard to regulate fishing for striped mullet and white mullet in waters of the Gulf of Mexico, Caribbean Sea and Pacific Ocean",
    tags: ["NOM", "Striped Mullet", "White Mullet", "Lebrancha", "Gulf of Mexico", "Pacific Ocean"],
  },
  "73": {
    title: "Amendment to NOM-017-PESC-1994 – Sport and Recreational Fishing",
    description: "Amendment to the standard regulating sport and recreational fishing in waters under federal jurisdiction",
    tags: ["NOM", "Amendment", "Sport Fishing", "Recreational Fishing", "Federal Waters"],
  },
  "74": {
    title: "NOM-022-SAG/PESC-2015 – Tunas with Pole-and-Line Vessels",
    description: "Standard to regulate the use of tuna species with pole-and-line vessels in waters under federal jurisdiction",
    tags: ["NOM", "Tunas", "Pole-and-Line Vessels", "Use"],
  },
  "75": {
    title: "NOM-023-SAG/PESC-2014 – Tunas with Longline Vessels",
    description: "Standard that regulates the use of tunas with longline vessels in waters of the Gulf of Mexico and Caribbean Sea",
    tags: ["NOM", "Tunas", "Longline Vessels", "Gulf of Mexico", "Caribbean Sea"],
  },
  "76": {
    title: "NOM-026-SAG/PESC-2016 – Aguamilpa Dam, Nayarit",
    description: "Standard that sets regulations for the use of fishery resources in the Aguamilpa reservoir, Nayarit",
    tags: ["NOM", "Aguamilpa Dam", "Nayarit", "Reservoir", "Fishery Resources"],
  },
  "77": {
    title: "NOM-028-SAG/PESC-2016 – Fernando Hiriart Balderrama Dam (Zimapán)",
    description: "Responsible fishing in the Ing. Fernando Hiriart Balderrama (Zimapán) dam in Hidalgo and Querétaro, specifications for its use",
    tags: ["NOM", "Zimapán Dam", "Fernando Hiriart", "Hidalgo", "Querétaro"],
  },
  "78": {
    title: "NOM-029-PESC-2006 – Responsible Fishing for Sharks and Rays",
    description: "Standard for responsible fishing of sharks and rays, specifications for their use",
    tags: ["NOM", "Sharks", "Rays", "Responsible Fishing", "Use"],
  },
  "79": {
    title: "NOM-032-SAG/PESC-2015 – Lake Chapala, Jalisco and Michoacán",
    description: "Responsible fishing in Lake Chapala in Jalisco and Michoacán, specifications for the use of fishery resources",
    tags: ["NOM", "Lake Chapala", "Jalisco", "Michoacán", "Responsible Fishing"],
  },
  "80": {
    title: "NOM-033-SAG/PESC-2014 – Champayán Lagoon System and Tamesí River, Tamaulipas",
    description: "Responsible fishing in the Champayán Lagoon System and Tamesí River, including the Chairel and La Escondida lagoons, Tamaulipas",
    tags: ["NOM", "Lagoon System", "Champayán", "Tamesí River", "Tamaulipas"],
  },
  "81": {
    title: "NOM-034-SAG/PESC-2014 – Emilio Portes Gil Dam (San Lorenzo), Tamaulipas",
    description: "Responsible fishing in the Emilio Portes Gil (San Lorenzo) reservoir in Tamaulipas",
    tags: ["NOM", "Emilio Portes Gil Dam", "San Lorenzo", "Tamaulipas", "Reservoir"],
  },
  "82": {
    title: "NOM-035-SAG/PESC-2014 – José S. Noriega Dam (Vaquerías), Nuevo León",
    description: "Responsible fishing in the José S. Noriega (Vaquerías or Mimbres) reservoir in Nuevo León",
    tags: ["NOM", "José S. Noriega Dam", "Vaquerías", "Mimbres", "Nuevo León"],
  },
  "83": {
    title: "NOM-036-SAG/PESC-2015 – Lake Pátzcuaro, Michoacán",
    description: "Responsible fishing in Lake Pátzcuaro in Michoacán, specifications for the use of fishery resources",
    tags: ["NOM", "Lake Pátzcuaro", "Michoacán", "Responsible Fishing"],
  },
  "84": {
    title: "NOM-037-PESC-2004 – Usumacinta Wetlands Lagoon System",
    description: "Responsible fishing in the Usumacinta wetlands lagoon system in Chiapas, Tabasco and Campeche",
    tags: ["NOM", "Wetlands", "Usumacinta", "Chiapas", "Tabasco", "Campeche"],
  },
  "85": {
    title: "Amendment to NOM-037-PESC-2004 – Sport and Recreational Fishing",
    description: "Amendment to NOM-037-PESC-2004 specifying that sport and recreational fishing may take place every day",
    tags: ["NOM", "Amendment", "Sport Fishing", "Recreational Fishing"],
  },
  "86": {
    title: "NOM-039-PESC-2003 – Responsible Swimming Crab Fishing in the Pacific Ocean",
    description: "Responsible swimming crab fishing in waters under federal jurisdiction along the Pacific Ocean coast, specifications for its use",
    tags: ["NOM", "Swimming Crab", "Pacific Ocean", "Responsible Fishing"],
  },
  "87": {
    title: "NOM-041-PESC-2004 – Lake Catemaco, Veracruz",
    description: "Responsible fishing in Lake Catemaco in Veracruz, specifications for the use of fishery resources",
    tags: ["NOM", "Lake Catemaco", "Veracruz", "Responsible Fishing"],
  },
  "88": {
    title: "NOM-042-PESC-2003 – Falcón Dam, Tamaulipas",
    description: "Responsible fishing in the Falcón reservoir in Tamaulipas, specifications for the use of fishery resources",
    tags: ["NOM", "Falcón Dam", "Tamaulipas", "Reservoir"],
  },
  "89": {
    title: "NOM-043-PESC-2003 – Marte R. Gómez Dam, Tamaulipas",
    description: "Responsible fishing in the Marte R. Gómez reservoir in Tamaulipas, specifications for the use of fishery resources",
    tags: ["NOM", "Marte R. Gómez Dam", "Tamaulipas", "Reservoir"],
  },
  "90": {
    title: "NOM-044-PESC-2004 – La Boquilla Dam, Chihuahua",
    description: "Responsible fishing in the La Boquilla reservoir in Chihuahua, specifications for the use of fishery resources",
    tags: ["NOM", "La Boquilla Dam", "Chihuahua", "Reservoir"],
  },
  "91": {
    title: "NOM-045-SAG/PESC-2015 – Stone Crab in Campeche",
    description: "Specifications to regulate the use of stone crab (Menippe mercenaria) in waters under federal jurisdiction of Campeche",
    tags: ["NOM", "Stone Crab", "Menippe mercenaria", "Campeche"],
  },
  "92": {
    title: "NOM-046-PESC-2005 – La Amistad Dam, Coahuila",
    description: "Responsible fishing in the La Amistad reservoir in Coahuila, specifications for the use of fishery resources",
    tags: ["NOM", "La Amistad Dam", "Coahuila", "Reservoir"],
  },
  "93": {
    title: "NOM-047-SAG/PESC-2014 – Identification of Shrimp Origin",
    description: "Standard for identifying the origin of farmed shrimp and of shrimp from marine waters, estuaries, marshes and bays",
    tags: ["NOM", "Identification", "Farmed Shrimp", "Marine Waters", "Estuaries"],
  },
  "94": {
    title: "NOM-049-SAG/PESC-2014 – Procedure for Refuge Zones",
    description: "Standard that sets the procedure for establishing refuge zones for fishery resources in waters under federal jurisdiction",
    tags: ["NOM", "Refuge Zones", "Fishery Resources", "Procedure"],
  },
  "95": {
    title: "NOM-050-PESC-2004 – Lake Tecocomulco, Hidalgo",
    description: "Responsible fishing in the Lake Tecocomulco reservoir in Hidalgo, specifications for the use of fishery resources",
    tags: ["NOM", "Lake Tecocomulco", "Hidalgo", "Reservoir"],
  },
  "96": {
    title: "NOM-058-SAG/PESC/SEMARNAT-2013 – Pearl Oyster Farming",
    description: "Standard to regulate the farming of pearl oysters: Gulf pearl oyster, rainbow-lipped pearl oyster, Atlantic pearl oyster and Atlantic winged oyster",
    tags: ["NOM", "Pearl Oysters", "Mother-of-pearl", "Nacre Shell", "Farming"],
  },
  "97": {
    title: "NOM-060-SAG/PESC-2016 – Responsible Fishing in Inland Freshwaters",
    description: "Responsible fishing in inland freshwater bodies under federal jurisdiction, specifications for the use of fishery resources",
    tags: ["NOM", "Inland Waters", "Freshwater", "Responsible Fishing"],
  },
  "98": {
    title: "NOM-061-PESC-2006 – Turtle Excluder Devices",
    description: "Technical specifications for the turtle excluder devices used by the shrimp trawl fleet in waters under federal jurisdiction",
    tags: ["NOM", "Excluder Devices", "Sea Turtles", "Trawl Fleet", "Shrimp"],
  },
  "99": {
    title: "NOM-062-SAG/PESC-2014 – Satellite Vessel Monitoring System",
    description: "Standard for the use of the Satellite Location and Monitoring System for fishing vessels",
    tags: ["NOM", "Location", "Satellite Monitoring", "Fishing Vessels"],
  },
  "100": {
    title: "NOM-063-PESC-2005 – Gulf Corvina in the Upper Gulf of California",
    description: "Responsible fishing of Gulf corvina (Cynoscion othonopterus) in the waters of the Upper Gulf of California and Colorado River Delta",
    tags: ["NOM", "Gulf Corvina", "Cynoscion othonopterus", "Upper Gulf of California", "Colorado River Delta"],
  },
  "101": {
    title: "NOM-064-SAG/PESC/SEMARNAT-2013 – Prohibited Fishing Systems, Methods and Techniques",
    description: "Standard on the fishing systems, methods and techniques prohibited in waters under federal jurisdiction",
    tags: ["NOM", "Prohibited Systems", "Fishing Methods", "Prohibited Techniques"],
  },
  "102": {
    title: "NOM-065-SAG/PESC-2014 – Grouper and Associated Species",
    description: "Standard to regulate the use of grouper and associated species in coastal waters of the Gulf of Mexico and Caribbean Sea",
    tags: ["NOM", "Grouper", "Associated Species", "Gulf of Mexico", "Caribbean Sea"],
  },
  "103": {
    title: "NOM-070-SAG/PESC-2014 – La Muñeca Dam, San Luis Potosí",
    description: "Responsible fishing in the La Muñeca reservoir in San Luis Potosí, specifications for the use of fishery resources",
    tags: ["NOM", "La Muñeca Dam", "San Luis Potosí", "Reservoir"],
  },
  "104": {
    title: "NOM-074-SAG/PESC-2014 – Aquatic Fauna Exclusion Systems (SEFA)",
    description: "Standard to regulate the use of aquatic fauna exclusion systems (SEFA) in shrimp aquaculture farms in Sinaloa",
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
