// Datos estáticos de la biblioteca normativa (leyes, NOMs, planes de manejo,
// zonas de refugio y Carta Nacional Pesquera). Hardcodeados en el código, como las vedas.

export interface DocumentItem {
  id: string
  title: string
  type: string
  category: "leyes" | "noms" | "avisos" | "planes" | "zrp" | "cnp"
  description: string // Una línea: qué regula el documento
  // Fecha de publicación en el DOF. En leyes y reglamentos reformados
  // (fechaReforma) es la de su última reforma publicada en el DOF, porque el
  // enlace lleva al texto vigente que publica la Cámara de Diputados.
  date: string
  fechaReforma?: boolean
  tags: string[]
  url: string
}

// Categoría de la biblioteca: documentos descargables o la lista de vedas
export type LibraryCategory = DocumentItem["category"] | "vedas"

export const documents: DocumentItem[] = [
  // Leyes y Reglamentos
  {
    id: "1",
    title: "Ley General del Equilibrio Ecológico y la Protección al Ambiente (LGEEPA)",
    type: "PDF",
    category: "leyes",
    description: "Protección del ambiente, áreas naturales protegidas e impacto ambiental",
    date: "2026-01-19",
    fechaReforma: true,
    tags: ["Ley", "Equilibrio Ecológico", "Protección Ambiental", "LGEEPA"],
    url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LGEEPA.pdf"
  },
  {
    id: "2",
    title: "Ley General de Pesca y Acuacultura Sustentables (LGPAS)",
    type: "PDF",
    category: "leyes",
    description: "La pesca y la acuacultura en México: permisos, concesiones, vedas, inspección y sanciones",
    date: "2024-04-01",
    fechaReforma: true,

    tags: ["Ley", "Pesca", "Acuacultura", "Sustentabilidad", "LGPAS"],
    url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LGPAS.pdf"
  },
  {
    id: "3",
    title: "Ley General de Vida Silvestre (LGVS)",
    type: "PDF",
    category: "leyes",
    description: "Conservación y aprovechamiento de la vida silvestre, incluidas las especies en riesgo",
    date: "2025-07-16",
    fechaReforma: true,
    tags: ["Ley", "Vida Silvestre", "Conservación", "LGVS"],
    url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LGVS.pdf"
  },
  {
    id: "4",
    title: "Ley General de Bienes Nacionales",
    type: "PDF",
    category: "leyes",
    description: "Los bienes de la nación, como las playas y la zona federal marítimo terrestre",
    date: "2025-11-14",
    fechaReforma: true,
    tags: ["Ley", "Bienes Nacionales", "Dominio Público"],
    url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LGBN.pdf"
  },
  {
    id: "5",
    title: "Ley Federal del Mar",
    type: "PDF",
    category: "leyes",
    description: "Las zonas marinas de México (mar territorial, zona económica exclusiva) y sus recursos",
    date: "1986-01-08",
    tags: ["Ley", "Mar", "Recursos Marinos", "Zonas Marinas"],
    url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/124.pdf"
  },
  {
    id: "6",
    title: "Ley de Aguas Nacionales",
    type: "PDF",
    category: "leyes",
    description: "El uso de ríos, lagos y demás aguas nacionales",
    date: "2025-12-11",
    fechaReforma: true,
    tags: ["Ley", "Aguas Nacionales", "Recursos Hídricos"],
    url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LAN.pdf"
  },
  {
    id: "7",
    title: "Reglamento de la Ley de Pesca",
    type: "PDF",
    category: "leyes",
    description: "Cómo se aplica la Ley de Pesca: permisos, artes de pesca y vigilancia",
    date: "2004-01-28",
    fechaReforma: true,
    tags: ["Reglamento", "Pesca", "Aplicación"],
    url: "https://www.diputados.gob.mx/LeyesBiblio/regley/Reg_LPesca.pdf"
  },
  {
    id: "8",
    title: "Reglamento de la Ley General de Vida Silvestre",
    type: "PDF",
    category: "leyes",
    description: "Cómo se aplica la Ley General de Vida Silvestre: autorizaciones, UMA y especies en riesgo",
    date: "2014-05-09",
    fechaReforma: true,
    tags: ["Reglamento", "Vida Silvestre", "LGVS"],
    url: "https://www.diputados.gob.mx/LeyesBiblio/regley/Reg_LGVS.pdf"
  },
  // Planes de Manejo Pesquero
  {
    id: "9",
    title: "Plan de Manejo Pesquero - Tiburones y Rayas del Golfo de México y Mar Caribe",
    type: "PDF",
    category: "planes",
    description: "Pesquería de tiburones y rayas en el Golfo de México y Mar Caribe",
    date: "2022-06-09",
    tags: ["Plan de Manejo", "Tiburones", "Rayas", "Golfo de México", "Mar Caribe"],
    url: "https://www.gob.mx/imipas/documentos/pmp-para-tiburones-y-rayas-del-golfo-de-mexico"
  },
  {
    id: "10",
    title: "Plan de Manejo Pesquero - Pulpo en la Costa Oriental de Baja California",
    type: "PDF",
    category: "planes",
    description: "Pesquería de pulpo en la costa oriental de Baja California",
    date: "2022-02-15",
    tags: ["Plan de Manejo", "Pulpo", "Baja California", "Costa Oriental"],
    url: "https://www.gob.mx/imipas/documentos/97664"
  },
  {
    id: "11",
    title: "Plan de Manejo Pesquero - Almeja Chocolata en Loreto, BCS",
    type: "PDF",
    category: "planes",
    description: "Pesquería de almeja chocolata en Loreto, Baja California Sur",
    date: "2022-01-25",
    tags: ["Plan de Manejo", "Almeja Chocolata", "Loreto", "Baja California Sur"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-de-almeja-chocolata-en-el-municipio-de-loreto-baja-california-sur"
  },
  {
    id: "12",
    title: "Plan de Manejo Pesquero - Robalo Garabato, Pargo Colorado y Curvinas",
    type: "PDF",
    category: "planes",
    description: "Pesquería de robalo garabato, pargo colorado y curvinas en Marismas Nacionales, Nayarit y Sinaloa",
    date: "2021-04-12",
    tags: ["Plan de Manejo", "Robalo Garabato", "Pargo Colorado", "Curvinas", "Nayarit", "Sinaloa"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-de-robalo-garabato-pargo-colorado-y-curvinas"
  },
  {
    id: "13",
    title: "Plan de Manejo Pesquero - Atún Aleta Azul en el Pacífico Oriental",
    type: "PDF",
    category: "planes",
    description: "Pesquería de atún aleta azul en el Pacífico Oriental",
    date: "2021-04-07",
    tags: ["Plan de Manejo", "Atún", "Aleta Azul", "Pacífico Oriental"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-para-atun-aleta-azul"
  },
  {
    id: "14",
    title: "Plan de Manejo Pesquero - Presa Ignacio Allende, San Miguel de Allende",
    type: "PDF",
    category: "planes",
    description: "Pesca en la presa Ignacio Allende, San Miguel de Allende, Guanajuato",
    date: "2021-03-05",
    tags: ["Plan de Manejo", "Presa Ignacio Allende", "San Miguel de Allende", "Guanajuato"],
    url: "https://www.gob.mx/imipas/documentos/pmp-presa-ignacio-allende"
  },
  {
    id: "15",
    title: "Plan de Manejo Pesquero - Presa Cebolletas",
    type: "PDF",
    category: "planes",
    description: "Pesca en la presa Cebolletas",
    date: "2021-03-04",
    tags: ["Plan de Manejo", "Presa Cebolletas"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-de-la-presa-cebolletas"
  },
  {
    id: "16",
    title: "Plan de Manejo Pesquero - Verdillo en la Península de Baja California",
    type: "PDF",
    category: "planes",
    description: "Pesquería de verdillo en la península de Baja California",
    date: "2021-03-01",
    tags: ["Plan de Manejo", "Verdillo", "Paralabrax nebulifer", "Península de Baja California"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-para-verdillo-en-la-peninsula-de-baja-california"
  },
  {
    id: "17",
    title: "Plan de Manejo Pesquero - Sistema Lagunar Altata-Ensenada del Pabellón",
    type: "PDF",
    category: "planes",
    description: "Pesquerías del sistema lagunar Altata-Ensenada del Pabellón, Sinaloa, con enfoque ecosistémico",
    date: "2019-09-25",
    tags: ["Plan de Manejo", "Sistema Lagunar", "Altata", "Ensenada del Pabellón", "Sinaloa", "Ecosistémico"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-ecosistemico-del-sistema-lagunar-altata-ensenada-del-pabellon-sinaloa"
  },
  {
    id: "18",
    title: "Plan de Manejo Pesquero - Atún Aleta Amarilla en el Golfo de México",
    type: "PDF",
    category: "planes",
    description: "Pesquería de atún aleta amarilla en el Golfo de México",
    date: "2015-05-11",
    tags: ["Plan de Manejo", "Atún", "Aleta Amarilla", "Golfo de México"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-de-atun-aleta-amarilla-en-el-golfo-de-mexico"
  },
  {
    id: "19",
    title: "Plan de Manejo Pesquero - Atún Aleta Amarilla del Océano Pacífico",
    type: "PDF",
    category: "planes",
    description: "Pesquería de atún aleta amarilla en el Pacífico mexicano",
    date: "2014-07-16",
    tags: ["Plan de Manejo", "Atún", "Aleta Amarilla", "Océano Pacífico"],
    url: "https://www.gob.mx/imipas/documentos/atun-aleta-amarilla-del-oceano-pacifico"
  },
  {
    id: "20",
    title: "Plan de Manejo Pesquero - Calamar Gigante",
    type: "PDF",
    category: "planes",
    description: "Pesquería de calamar gigante",
    date: "2014-07-14",
    tags: ["Plan de Manejo", "Calamar Gigante"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-de-calamar-gigante"
  },
  {
    id: "21",
    title: "Plan de Manejo Pesquero - Camarón Siete Barbas",
    type: "PDF",
    category: "planes",
    description: "Pesquería de camarón siete barbas en Campeche y Tabasco",
    date: "2014-03-31",
    tags: ["Plan de Manejo", "Camarón", "Siete Barbas", "Campeche", "Tabasco"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-de-camaron-siete-barbas"
  },
  {
    id: "22",
    title: "Plan de Manejo Pesquero - Camarón Café y Blanco",
    type: "PDF",
    category: "planes",
    description: "Pesquería de camarón café y blanco en Tamaulipas y Veracruz",
    date: "2014-03-12",
    tags: ["Plan de Manejo", "Camarón", "Café", "Blanco", "Tamaulipas", "Veracruz"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-de-camaron-cafe-y-blanco"
  },
  {
    id: "23",
    title: "Plan de Manejo Pesquero - Camarón Rojo y de Roca",
    type: "PDF",
    category: "planes",
    description: "Pesquería de camarón rojo y de roca en los caladeros de Contoy, Quintana Roo",
    date: "2014-03-25",
    tags: ["Plan de Manejo", "Camarón", "Rojo", "Roca", "Contoy", "Quintana Roo"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-de-camaron-rojo-y-camaron-de-roca"
  },
  {
    id: "24",
    title: "Plan de Manejo Pesquero - Camarón Rosado",
    type: "PDF",
    category: "planes",
    description: "Pesquería de camarón rosado en la Sonda de Campeche",
    date: "2014-03-28",
    tags: ["Plan de Manejo", "Camarón", "Rosado", "Sonda de Campeche"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-de-camaron-rosado"
  },
  {
    id: "25",
    title: "Plan de Manejo Pesquero - Caracol del Litoral de Campeche",
    type: "PDF",
    category: "planes",
    description: "Pesquería de caracol en el litoral de Campeche",
    date: "2014-03-25",
    tags: ["Plan de Manejo", "Caracol", "Litoral", "Campeche"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-de-caracol-del-litoral-del-estado-de-campeche"
  },
  {
    id: "26",
    title: "Plan de Manejo Pesquero - Curvina Golfina",
    type: "PDF",
    category: "planes",
    description: "Pesquería de curvina golfina en el Golfo de California",
    date: "2012-11-06",
    tags: ["Plan de Manejo", "Curvina Golfina", "Golfo de California"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-de-curvina-golfina"
  },
  {
    id: "27",
    title: "Plan de Manejo Pesquero - Erizo de Mar",
    type: "PDF",
    category: "planes",
    description: "Pesquería de erizo rojo y erizo morado",
    date: "2012-12-20",
    tags: ["Plan de Manejo", "Erizo", "Rojo", "Morado"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-de-erizo-rojo-y-morado"
  },
  {
    id: "28",
    title: "Plan de Manejo Pesquero - Jaiba de Sinaloa y Sonora",
    type: "PDF",
    category: "planes",
    description: "Pesquería de jaiba en Sinaloa y Sonora",
    date: "2014-07-15",
    tags: ["Plan de Manejo", "Jaiba", "Sinaloa", "Sonora"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-de-jaiba-de-sinaloa-y-sonora"
  },
  {
    id: "29",
    title: "Plan de Manejo Pesquero - Langosta Espinosa de Yucatán",
    type: "PDF",
    category: "planes",
    description: "Pesquería de langosta espinosa en Yucatán",
    date: "2014-03-13",
    tags: ["Plan de Manejo", "Langosta Espinosa", "Yucatán"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-de-langosta-espinosa-de-yucatan"
  },
  {
    id: "30",
    title: "Plan de Manejo Pesquero - Lisa y Lebrancha",
    type: "PDF",
    category: "planes",
    description: "Pesquería de lisa y lebrancha en Tamaulipas y Veracruz",
    date: "2014-03-31",
    tags: ["Plan de Manejo", "Lisa", "Lebrancha", "Tamaulipas", "Veracruz"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-de-lisa-y-lebrancha"
  },
  {
    id: "31",
    title: "Plan de Manejo Pesquero - Mero y Especies Asociadas",
    type: "PDF",
    category: "planes",
    description: "Pesquería de mero y especies asociadas en la península de Yucatán",
    date: "2014-11-25",
    tags: ["Plan de Manejo", "Mero", "Especies Asociadas", "Península de Yucatán"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-de-mero-en-yucatan"
  },
  {
    id: "32",
    title: "Plan de Manejo Pesquero - Pelágicos Menores del Noroeste (2023)",
    type: "PDF",
    category: "planes",
    description: "Pesquería de sardinas, anchoveta y otros pelágicos menores del noroeste (actualización 2023)",
    date: "2023-08-03",
    tags: ["Plan de Manejo", "Pelágicos Menores", "Noroeste", "México", "2023"],
    url: "https://www.gob.mx/cms/uploads/attachment/file/848506/DOF_-_Diario_Oficial_de_la_Federaci_n.pdf"
  },
  {
    id: "33",
    title: "Plan de Manejo Pesquero - Pelágicos Menores del Noroeste (2012)",
    type: "PDF",
    category: "planes",
    description: "Pesquería de sardinas, anchoveta y otros pelágicos menores del noroeste (versión 2012)",
    date: "2012-11-08",
    tags: ["Plan de Manejo", "Pelágicos Menores", "Noroeste", "México", "2012"],
    url: "https://www.gob.mx/cms/uploads/attachment/file/481997/PMP_Pelagicos_menores_NO_mexico.pdf"
  },
  {
    id: "34",
    title: "Plan de Manejo Pesquero - Pepino de Mar en Yucatán",
    type: "PDF",
    category: "planes",
    description: "Pesquería de pepino de mar en la península de Yucatán",
    date: "2015-05-12",
    tags: ["Plan de Manejo", "Pepino de Mar", "Península de Yucatán"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-de-pepino-de-mar-en-la-peninsula-de-yucatan"
  },
  {
    id: "35",
    title: "Plan de Manejo Pesquero - Pulpo del Golfo de México y Mar Caribe",
    type: "PDF",
    category: "planes",
    description: "Pesquería de pulpo en el Golfo de México y Mar Caribe",
    date: "2014-03-28",
    tags: ["Plan de Manejo", "Pulpo", "Golfo de México", "Mar Caribe"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-de-pulpo-en-el-golfo-de-mexico-y-mar-caribe"
  },
  {
    id: "36",
    title: "Plan de Manejo Pesquero - Robalo del Golfo de México y Mar Caribe",
    type: "PDF",
    category: "planes",
    description: "Pesquería de robalo en el Golfo de México y Mar Caribe",
    date: "2014-03-25",
    tags: ["Plan de Manejo", "Robalo", "Golfo de México", "Mar Caribe"],
    url: "https://www.gob.mx/imipas/documentos/plan-de-manejo-pesquero-de-robalo-del-golfo-de-mexico-y-mar-caribe"
  },
  // Zonas de Refugio Pesquero
  {
    id: "37",
    title: "Zona de Refugio Pesquero - Red de Zonas San Cosme a Punta Coyote, BCS",
    type: "PDF",
    category: "zrp",
    description: "Amplía la vigencia de la red de refugios entre San Cosme y Punta Coyote, BCS",
    date: "2022-11-10",
    tags: ["ZRP", "Zona de Refugio", "San Cosme", "Punta Coyote", "Baja California Sur"],
    url: "https://dof.gob.mx/nota_detalle.php?codigo=5670969&fecha=10/11/2022#gsc.tab=0"
  },
  {
    id: "38",
    title: "Zona de Refugio Pesquero - Costa Occidental de Baja California Sur",
    type: "PDF",
    category: "zrp",
    description: "Refugio en la costa occidental de BCS y medidas para reducir la captura de tortugas marinas",
    date: "2023-06-23",
    tags: ["ZRP", "Zona de Refugio", "Tortugas Marinas", "Costa Occidental", "Baja California Sur"],
    url: "https://dof.gob.mx/nota_detalle.php?codigo=5693203&fecha=23/06/2023#gsc.tab=0"
  },
  {
    id: "39",
    title: "Zona de Refugio Pesquero - Laguna de Términos, Campeche",
    type: "PDF",
    category: "zrp",
    description: "Refugio parcial permanente en la Laguna de Términos, Campeche",
    date: "2023-11-23",
    tags: ["ZRP", "Zona de Refugio", "Laguna de Términos", "Campeche", "Permanente"],
    url: "https://dof.gob.mx/nota_detalle.php?codigo=5709274&fecha=23/11/2023#gsc.tab=0"
  },
  {
    id: "40",
    title: "Zona de Refugio Pesquero - Sian Ka'an, Quintana Roo",
    type: "PDF",
    category: "zrp",
    description: "Amplía la red de refugios de Sian Ka'an (Bahía Espíritu Santo), Quintana Roo",
    date: "2022-11-30",
    tags: ["ZRP", "Zona de Refugio", "Sian Ka'an", "Bahía Espíritu Santo", "Quintana Roo"],
    url: "https://dof.gob.mx/nota_detalle.php?codigo=5672860&fecha=30/11/2022#gsc.tab=0"
  },
  {
    id: "41",
    title: "Zona de Refugio Pesquero - Bahía de la Ascensión, Quintana Roo",
    type: "PDF",
    category: "zrp",
    description: "Dos refugios parciales permanentes en la Bahía de la Ascensión, Quintana Roo",
    date: "2022-12-12",
    tags: ["ZRP", "Zona de Refugio", "Bahía de la Ascensión", "Quintana Roo", "Permanente"],
    url: "https://dof.gob.mx/nota_detalle.php?codigo=5673896&fecha=12/12/2022#gsc.tab=0"
  },
  {
    id: "42",
    title: "Zona de Refugio Pesquero - San Felipe y Dzilam de Bravo, Yucatán",
    type: "PDF",
    category: "zrp",
    description: "Refugio parcial temporal frente a San Felipe y Dzilam de Bravo, Yucatán",
    date: "2024-12-19",
    tags: ["ZRP", "Zona de Refugio", "San Felipe", "Dzilam de Bravo", "Yucatán", "Temporal"],
    url: "https://dof.gob.mx/nota_detalle.php?codigo=5745672&fecha=19/12/2024#gsc.tab=0"
  },
  {
    id: "43",
    title: "Zona de Refugio Pesquero - El Cuyo, Tizimín, Yucatán",
    type: "PDF",
    category: "zrp",
    description: "Refugio parcial temporal frente a El Cuyo, Tizimín, Yucatán",
    date: "2025-02-18",
    tags: ["ZRP", "Zona de Refugio", "El Cuyo", "Tizimín", "Yucatán", "Temporal"],
    url: "https://dof.gob.mx/nota_detalle.php?codigo=5749411&fecha=18/02/2025#gsc.tab=0"
  },
  {
    id: "44",
    title: "Zona de Refugio Pesquero - Chabihau, Yobaín, Yucatán",
    type: "PDF",
    category: "zrp",
    description: "Refugio parcial temporal frente a Chabihau, Yobaín, Yucatán",
    date: "2025-02-26",
    tags: ["ZRP", "Zona de Refugio", "Chabihau", "Yobaín", "Yucatán", "Temporal"],
    url: "https://dof.gob.mx/nota_detalle.php?codigo=5750315&fecha=26/02/2025#gsc.tab=0"
  },
  {
    id: "45",
    title: "Zona de Refugio Pesquero - Celestún, Yucatán",
    type: "PDF",
    category: "zrp",
    description: "Refugio parcial temporal frente a Celestún, Yucatán",
    date: "2025-05-09",
    tags: ["ZRP", "Zona de Refugio", "Celestún", "Yucatán", "Temporal"],
    url: "https://dof.gob.mx/nota_detalle.php?codigo=5756895&fecha=09/05/2025#gsc.tab=0"
  },
  {
    id: "46",
    title: "Zona de Refugio Pesquero - Isla Natividad, Mulegé, BCS",
    type: "PDF",
    category: "zrp",
    description: "Dos refugios parciales permanentes junto a Isla Natividad, Mulegé, BCS",
    date: "2018-06-07",
    tags: ["ZRP", "Zona de Refugio", "Isla Natividad", "Mulegé", "Baja California Sur", "Permanente"],
    url: "https://dof.gob.mx/nota_detalle.php?codigo=5525396&fecha=07/06/2018#gsc.tab=0"
  },
  {
    id: "47",
    title: "Zona de Refugio Pesquero - Punta Herrero, Quintana Roo",
    type: "PDF",
    category: "zrp",
    description: "Refugio total temporal en Punta Herrero, Quintana Roo",
    date: "2019-08-27",
    tags: ["ZRP", "Zona de Refugio", "Punta Herrero", "Felipe Carrillo Puerto", "Tulum", "Quintana Roo", "Temporal"],
    url: "https://dof.gob.mx/nota_detalle.php?codigo=5570414&fecha=27/08/2019#gsc.tab=0"
  },
  {
    id: "48",
    title: "Zona de Refugio Pesquero - Akumal, Quintana Roo",
    type: "PDF",
    category: "zrp",
    description: "Refugio pesquero en Akumal, Quintana Roo",
    date: "2021-10-05",
    tags: ["ZRP", "Zona de Refugio", "Akumal", "Quintana Roo"],
    url: "https://dof.gob.mx/nota_detalle.php?codigo=5631634&fecha=05/10/2021"
  },
  {
    id: "49",
    title: "Zona de Refugio Pesquero - Canal Nizuc, Benito Juárez, Quintana Roo",
    type: "PDF",
    category: "zrp",
    description: "Refugio total permanente en el Canal Nizuc, Benito Juárez, Quintana Roo",
    date: "2018-04-24",
    tags: ["ZRP", "Zona de Refugio", "Canal Nizuc", "Benito Juárez", "Quintana Roo", "Permanente"],
    url: "https://dof.gob.mx/nota_detalle.php?codigo=5520485&fecha=24/04/2018#gsc.tab=0"
  },
  {
    id: "50",
    title: "Zona de Refugio Pesquero - Banco Chinchorro, Othón P. Blanco, Quintana Roo",
    type: "PDF",
    category: "zrp",
    description: "Refugio total temporal en Banco Chinchorro, Quintana Roo",
    date: "2019-05-31",
    tags: ["ZRP", "Zona de Refugio", "Banco Chinchorro", "Othón P. Blanco", "Quintana Roo", "Temporal"],
    url: "https://dof.gob.mx/nota_detalle.php?codigo=5561621&fecha=31/05/2019#gsc.tab=0"
  },
  {
    id: "51",
    title: "Zona de Refugio Pesquero - Sistema Lagunar Bahía de Altata-Ensenada del Pabellón, Sinaloa",
    type: "PDF",
    category: "zrp",
    description: "Refugio total permanente en el sistema lagunar Altata-Ensenada del Pabellón, Sinaloa",
    date: "2018-04-24",
    tags: ["ZRP", "Zona de Refugio", "Sistema Lagunar", "Bahía de Altata", "Ensenada del Pabellón", "Navolato", "Sinaloa", "Permanente"],
    url: "https://dof.gob.mx/nota_detalle.php?codigo=5520486&fecha=24/04/2018#gsc.tab=0"
  },
  {
    id: "52",
    title: "Zona de Refugio Pesquero - Sistema Lagunar Bahía Jitzamuri-Agiabampo, Sinaloa",
    type: "PDF",
    category: "zrp",
    description: "Refugio total permanente en el sistema lagunar Jitzamuri-Agiabampo, Sinaloa",
    date: "2018-04-24",
    tags: ["ZRP", "Zona de Refugio", "Sistema Lagunar", "Bahía Jitzamuri", "Agiabampo", "Ahome", "Sinaloa", "Permanente"],
    url: "https://dof.gob.mx/nota_detalle.php?codigo=5520487&fecha=24/04/2018#gsc.tab=0"
  },
  {
    id: "53",
    title: "Zona de Refugio Pesquero - Puerto Libertad, Pitiquito, Sonora",
    type: "PDF",
    category: "zrp",
    description: "Refugio total temporal en Puerto Libertad, Pitiquito, Sonora",
    date: "2017-07-12",
    tags: ["ZRP", "Zona de Refugio", "Puerto Libertad", "Pitiquito", "Sonora", "Temporal"],
    url: "https://dof.gob.mx/nota_detalle.php?codigo=5489928&fecha=12/07/2017#gsc.tab=0"
  },
  {
    id: "54",
    title: "Zona de Refugio Pesquero - Isla San Pedro Nolasco, Guaymas, Sonora",
    type: "PDF",
    category: "zrp",
    description: "Tres refugios totales temporales en la Isla San Pedro Nolasco, Guaymas, Sonora",
    date: "2017-07-12",
    tags: ["ZRP", "Zona de Refugio", "Isla San Pedro Nolasco", "Guaymas", "Sonora", "Temporal"],
    url: "https://dof.gob.mx/nota_detalle.php?codigo=5489927&fecha=12/07/2017#gsc.tab=0"
  },
  // NOMs
  {
    id: "55",
    title: "NOM-001-SAG/PESC-2013 - Pesca Responsable de Túnidos con Red de Cerco",
    type: "PDF",
    category: "noms",
    description: "Pesca de atún con red de cerco y la protección de delfines durante la faena",
    date: "2014-01-16",
    tags: ["NOM", "Túnidos", "Red de Cerco", "Pesca Responsable"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/1_NOM_001_SAG_PESC_2013.pdf"
  },
  {
    id: "56",
    title: "NOM-002-SAG/PESC-2013 - Aprovechamiento de Especies de Camarón",
    type: "PDF",
    category: "noms",
    description: "Pesca de camarón en aguas federales: artes, embarcaciones y zonas",
    date: "2013-07-11",
    tags: ["NOM", "Camarón", "Aprovechamiento", "Aguas Federales"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/2_NOM_002_SAG_PESC_2013.pdf"
  },
  {
    id: "57",
    title: "Aviso Autorización Pesca Camarón Siete Barbas",
    type: "PDF",
    category: "avisos",
    description: "Permite la pesca comercial de camarón siete barbas en la costa de Campeche y Tabasco",
    date: "1997-11-14",
    tags: ["Aviso", "Camarón Siete Barbas", "Campeche", "Tabasco", "Pesca Comercial"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/2A_AVISO_PESCA_CAMARON_7_BARBAS.pdf"
  },
  {
    id: "58",
    title: "Aviso Autorización de Charangas",
    type: "PDF",
    category: "avisos",
    description: "Permite pescar camarón con charangas en lagunas de Tamaulipas y el norte de Veracruz",
    date: "1997-11-21",
    tags: ["Aviso", "Charangas", "Equipos de Pesca", "Tamaulipas", "Veracruz"],
    // CONAPESCA no publica este aviso en su carpeta de normas: se enlaza la nota del DOF.
    url: "https://dof.gob.mx/nota_detalle.php?codigo=4901449&fecha=21/11/1997"
  },
  {
    id: "59",
    title: "Aviso Autorización Redes Magdalena I y Suripera",
    type: "PDF",
    category: "avisos",
    description: "Permite pescar camarón con redes Magdalena I y suripera en Bahía Magdalena-Almejas, BCS",
    date: "2001-09-07",
    tags: ["Aviso", "Redes", "Magdalena I", "Suripera", "Bahía Magdalena", "Baja California Sur"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/2CAVISOAUTSURIPERAYMADGALENA_I.pdf"
  },
  {
    id: "60",
    title: "Aviso Embarcaciones Menores en Sinaloa",
    type: "PDF",
    category: "avisos",
    description: "Permite a embarcaciones menores pescar camarón con red de arrastre en la costa de Sinaloa",
    date: "2002-09-20",
    tags: ["Aviso", "Embarcaciones Menores", "Redes de Arrastre", "Sinaloa", "Camarón"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/2D_AVISO_EMB_MENORES_SINALOA.pdf"
  },
  {
    id: "61",
    title: "NOM-003-SAG/PESC-2018 - Peces Pelágicos Menores con Embarcaciones de Cerco",
    type: "PDF",
    category: "noms",
    description: "Pesca de sardinas y anchovetas con barcos de cerco en el Pacífico y Golfo de California",
    date: "2019-03-12",
    tags: ["NOM", "Pelágicos Menores", "Embarcaciones de Cerco", "Océano Pacífico", "Golfo de California"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2019/normas/NOM_003_SAG_PESC_2018.pdf"
  },
  {
    id: "62",
    title: "NOM-004-SAG/PESC-2015 - Almeja Catarina",
    type: "PDF",
    category: "noms",
    description: "Pesca de almeja catarina",
    date: "2015-10-06",
    tags: ["NOM", "Almeja Catarina", "Argopecten circularis", "Aprovechamiento"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/4_NOM_004_SAG_PESC_2015.pdf"
  },
  {
    id: "63",
    title: "NOM-005-PESC-1993 - Abulón en Península de Baja California",
    type: "PDF",
    category: "noms",
    description: "Pesca de abulón en la península de Baja California",
    date: "1993-12-21",
    tags: ["NOM", "Abulón", "Península de Baja California", "Aprovechamiento"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/5_NOM_005_PESC_1993.pdf"
  },
  {
    id: "64",
    title: "NOM-006-SAG/PESC-2016 - Todas las Especies de Langosta",
    type: "PDF",
    category: "noms",
    description: "Pesca de langosta en el Golfo de México, Mar Caribe y Pacífico",
    date: "2016-09-07",
    tags: ["NOM", "Langosta", "Golfo de México", "Mar Caribe", "Océano Pacífico"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/6_NOM_006_SAG_PESC_2016.pdf"
  },
  {
    id: "65",
    title: "NOM-007-SAG/PESC-2015 - Erizo Rojo y Morado",
    type: "PDF",
    category: "noms",
    description: "Pesca de erizo rojo y morado en la costa occidental de Baja California",
    date: "2015-06-24",
    tags: ["NOM", "Erizo Rojo", "Erizo Morado", "Océano Pacífico", "Baja California"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/7_NOM_007_SAG_PESC_2015.pdf"
  },
  {
    id: "66",
    title: "NOM-008-SAG/PESC-2015 - Especies de Pulpo",
    type: "PDF",
    category: "noms",
    description: "Pesca de pulpo en el Golfo de México y Mar Caribe",
    date: "2016-04-13",
    tags: ["NOM", "Pulpo", "Golfo de México", "Mar Caribe", "Aprovechamiento"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/8_NOM_008_SAG_PESC_2015.pdf"
  },
  {
    id: "67",
    title: "NOM-009-SAG/PESC-2015 - Procedimiento para Épocas y Zonas de Veda",
    type: "PDF",
    category: "noms",
    description: "Cómo se fijan las épocas y zonas de veda de especies acuáticas",
    date: "2016-02-12",
    tags: ["NOM", "Épocas de Veda", "Zonas de Veda", "Flora Acuática", "Fauna Acuática"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/9_NOM_009_SAG_PESC_2016.pdf"
  },
  {
    id: "68",
    title: "NOM-012-SAG/PESC-2014 - Presa El Cuchillo-Solidaridad, Nuevo León",
    type: "PDF",
    category: "noms",
    description: "Pesca en la presa El Cuchillo-Solidaridad, Nuevo León",
    date: "2014-12-26",
    tags: ["NOM", "Presa El Cuchillo", "Solidaridad", "China", "Nuevo León"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/10_NOM_012_SAG_PESC_2014.pdf"
  },
  {
    id: "69",
    title: "NOM-013-SAG/PESC-2016 - Especies de Caracol",
    type: "PDF",
    category: "noms",
    description: "Pesca de caracol en el Golfo de México y Mar Caribe",
    date: "2016-08-19",
    tags: ["NOM", "Caracol", "Golfo de México", "Mar Caribe", "Aprovechamiento"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/11_NOM_013_SAG_PESC_2016.pdf"
  },
  {
    id: "70",
    title: "NOM-014-SAG/PESC-2015 - Almeja Generosa",
    type: "PDF",
    category: "noms",
    description: "Pesca de almeja generosa en el Pacífico y Golfo de California",
    date: "2015-06-25",
    tags: ["NOM", "Almeja Generosa", "Panopea generosa", "Panopea globosa", "Océano Pacífico"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/12_NOM_014_SAG_PESC_2015.pdf"
  },
  {
    id: "71",
    title: "NOM-015-SAG/PESC-2016 - Ostión en Tabasco",
    type: "PDF",
    category: "noms",
    description: "Pesca de ostión en las lagunas costeras de Tabasco",
    date: "2016-08-17",
    tags: ["NOM", "Ostión", "Crassostrea virginica", "Tabasco", "Sistemas Lagunarios"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/13_NOM_015_SAG_PESC_2016.pdf"
  },
  {
    id: "72",
    title: "NOM-016-SAG/PESC-2014 - Lisa y Liseta o Lebrancha",
    type: "PDF",
    category: "noms",
    description: "Pesca de lisa y lebrancha en el Golfo de México, Mar Caribe y Pacífico",
    date: "2015-07-29",
    tags: ["NOM", "Lisa", "Liseta", "Lebrancha", "Golfo de México", "Océano Pacífico"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/14_NOM_016_SAG_PESC_2014.pdf"
  },
  {
    id: "73",
    title: "Modificación NOM-017-PESC-1994 - Pesca Deportivo-Recreativa",
    type: "PDF",
    category: "noms",
    description: "Modifica la norma de pesca deportivo-recreativa en aguas federales",
    date: "2013-11-25",
    tags: ["NOM", "Modificación", "Pesca Deportiva", "Pesca Recreativa", "Aguas Federales"],
    url: "https://dof.gob.mx/nota_detalle_popup.php?codigo=5323155"
  },
  {
    id: "74",
    title: "NOM-022-SAG/PESC-2015 - Túnidos con Embarcaciones Vareras",
    type: "PDF",
    category: "noms",
    description: "Pesca de atún con caña desde barcos vareros",
    date: "2015-06-12",
    tags: ["NOM", "Túnidos", "Embarcaciones Vareras", "Aprovechamiento"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/16_NOM_022_SAG_PESC_2015.pdf"
  },
  {
    id: "75",
    title: "NOM-023-SAG/PESC-2014 - Túnidos con Embarcaciones Palangreras",
    type: "PDF",
    category: "noms",
    description: "Pesca de atún con palangre en el Golfo de México y Mar Caribe",
    date: "2014-04-16",
    tags: ["NOM", "Túnidos", "Embarcaciones Palangreras", "Golfo de México", "Mar Caribe"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/17_NOM_023_SAG_PESC_2014.pdf"
  },
  {
    id: "76",
    title: "NOM-026-SAG/PESC-2016 - Presa Aguamilpa, Nayarit",
    type: "PDF",
    category: "noms",
    description: "Pesca en la presa Aguamilpa, Nayarit",
    date: "2016-09-06",
    tags: ["NOM", "Presa Aguamilpa", "Nayarit", "Embalse", "Recursos Pesqueros"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/18_NOM_026_SAG_PESC_2016.pdf"
  },
  {
    id: "77",
    title: "NOM-028-SAG/PESC-2016 - Presa Fernando Hiriart Balderrama (Zimapán)",
    type: "PDF",
    category: "noms",
    description: "Pesca en la presa Zimapán, Hidalgo y Querétaro",
    date: "2016-09-23",
    tags: ["NOM", "Presa Zimapán", "Fernando Hiriart", "Hidalgo", "Querétaro"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/19_NOM_028_SAG_PESC_2016.pdf"
  },
  {
    id: "78",
    title: "NOM-029-PESC-2006 - Pesca Responsable de Tiburones y Rayas",
    type: "PDF",
    category: "noms",
    description: "Pesca de tiburones y rayas: artes, embarcaciones y medidas de manejo",
    date: "2007-02-14",
    tags: ["NOM", "Tiburones", "Rayas", "Pesca Responsable", "Aprovechamiento"],
    url: "https://www.gob.mx/cms/uploads/attachment/file/135366/49.-_NORMA_OFICIAL_MEXICANA_NOM-029-PESC-2006.pdf"
  },
  {
    id: "79",
    title: "NOM-032-SAG/PESC-2015 - Lago de Chapala, Jalisco y Michoacán",
    type: "PDF",
    category: "noms",
    description: "Pesca en el Lago de Chapala, Jalisco y Michoacán",
    date: "2015-06-19",
    tags: ["NOM", "Lago de Chapala", "Jalisco", "Michoacán", "Pesca Responsable"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/21_NOM_032_SAG_PESC_2015.pdf"
  },
  {
    id: "80",
    title: "NOM-033-SAG/PESC-2014 - Sistema Lagunar Champayán y Río Tamesí, Tamaulipas",
    type: "PDF",
    category: "noms",
    description: "Pesca en el sistema lagunar Champayán y río Tamesí, Tamaulipas",
    date: "2014-12-23",
    tags: ["NOM", "Sistema Lagunar", "Champayán", "Río Tamesí", "Tamaulipas"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/22_NOM_033_SAG_PESC_2014.pdf"
  },
  {
    id: "81",
    title: "NOM-034-SAG/PESC-2014 - Presa Emilio Portes Gil (San Lorenzo), Tamaulipas",
    type: "PDF",
    category: "noms",
    description: "Pesca en la presa Emilio Portes Gil (San Lorenzo), Tamaulipas",
    date: "2014-12-10",
    tags: ["NOM", "Presa Emilio Portes Gil", "San Lorenzo", "Tamaulipas", "Embalse"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/23_NOM_034_SAG_PESC_2014.pdf"
  },
  {
    id: "82",
    title: "NOM-035-SAG/PESC-2014 - Presa José S. Noriega (Vaquerías), Nuevo León",
    type: "PDF",
    category: "noms",
    description: "Pesca en la presa José S. Noriega (Vaquerías), Nuevo León",
    date: "2014-12-26",
    tags: ["NOM", "Presa José S. Noriega", "Vaquerías", "Mimbres", "Nuevo León"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/24_NOM_035_SAG_PESC_2014.pdf"
  },
  {
    id: "83",
    title: "NOM-036-SAG/PESC-2015 - Lago de Pátzcuaro, Michoacán",
    type: "PDF",
    category: "noms",
    description: "Pesca en el Lago de Pátzcuaro, Michoacán",
    date: "2015-06-11",
    tags: ["NOM", "Lago de Pátzcuaro", "Michoacán", "Pesca Responsable"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/25_NOM_036_SAG_PESC_2015.pdf"
  },
  {
    id: "84",
    title: "NOM-037-PESC-2004 - Sistema Lagunar Humedales del Usumacinta",
    type: "PDF",
    category: "noms",
    description: "Pesca en los humedales del Usumacinta (Chiapas, Tabasco y Campeche)",
    date: "2007-03-21",
    tags: ["NOM", "Humedales", "Usumacinta", "Chiapas", "Tabasco", "Campeche"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/26_NOM_037_PESC_2004.pdf"
  },
  {
    id: "85",
    title: "Modificación NOM-037-PESC-2004 - Pesca Deportivo Recreativa",
    type: "PDF",
    category: "noms",
    description: "Permite la pesca deportivo-recreativa todos los días en los humedales del Usumacinta",
    date: "2007-05-29",
    tags: ["NOM", "Modificación", "Pesca Deportiva", "Pesca Recreativa"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/26A_MOD_NOM_037_PESC_2004.pdf"
  },
  {
    id: "86",
    title: "NOM-039-PESC-2003 - Pesca Responsable de Jaiba en Océano Pacífico",
    type: "PDF",
    category: "noms",
    description: "Pesca de jaiba en el litoral del Pacífico",
    date: "2006-07-26",
    tags: ["NOM", "Jaiba", "Océano Pacífico", "Pesca Responsable"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/27_NOM_039_PESC_2003.pdf"
  },
  {
    id: "87",
    title: "NOM-041-PESC-2004 - Lago de Catemaco, Veracruz",
    type: "PDF",
    category: "noms",
    description: "Pesca en el Lago de Catemaco, Veracruz",
    date: "2007-03-15",
    tags: ["NOM", "Lago de Catemaco", "Veracruz", "Pesca Responsable"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/28_NOM_041_PESC_2004.pdf"
  },
  {
    id: "88",
    title: "NOM-042-PESC-2003 - Presa Falcón, Tamaulipas",
    type: "PDF",
    category: "noms",
    description: "Pesca en la presa Falcón, Tamaulipas",
    date: "2006-07-19",
    tags: ["NOM", "Presa Falcón", "Tamaulipas", "Embalse"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/29_NOM_042_PESC_2003.pdf"
  },
  {
    id: "89",
    title: "NOM-043-PESC-2003 - Presa Marte R. Gómez, Tamaulipas",
    type: "PDF",
    category: "noms",
    description: "Pesca en la presa Marte R. Gómez, Tamaulipas",
    date: "2006-07-20",
    tags: ["NOM", "Presa Marte R. Gómez", "Tamaulipas", "Embalse"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/30_NOM_043_PESC_2003.pdf"
  },
  {
    id: "90",
    title: "NOM-044-SAG/PESC-2017 - Presa La Boquilla, Chihuahua",
    type: "PDF",
    category: "noms",
    description: "Pesca en la presa La Boquilla, Chihuahua",
    date: "2017-08-23",
    tags: ["NOM", "Presa La Boquilla", "Chihuahua", "Embalse"],
    url: "https://dof.gob.mx/nota_detalle.php?codigo=5494807&fecha=23/08/2017"
  },
  {
    id: "91",
    title: "NOM-045-SAG/PESC-2015 - Cangrejo Moro en Campeche",
    type: "PDF",
    category: "noms",
    description: "Pesca de cangrejo moro en Campeche",
    date: "2016-02-15",
    tags: ["NOM", "Cangrejo Moro", "Menippe mercenaria", "Campeche"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/32_NOM_045_SAG_PESC_2015.pdf"
  },
  {
    id: "92",
    title: "NOM-046-SAG/PESC-2017 - Presa La Amistad, Coahuila",
    type: "PDF",
    category: "noms",
    description: "Pesca en la presa La Amistad, Coahuila",
    date: "2017-07-27",
    tags: ["NOM", "Presa La Amistad", "Coahuila", "Embalse"],
    url: "https://dof.gob.mx/nota_detalle.php?codigo=5492067&fecha=27/07/2017"
  },
  {
    id: "93",
    title: "NOM-047-SAG/PESC-2014 - Identificación del Origen de Camarones",
    type: "PDF",
    category: "noms",
    description: "Cómo se indica si el camarón es de cultivo, de mar o de esteros y bahías",
    date: "2014-04-15",
    tags: ["NOM", "Identificación", "Camarones Cultivados", "Aguas Marinas", "Esteros"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/34_NOM_047_SAG_PESC_2014.pdf"
  },
  {
    id: "94",
    title: "NOM-049-SAG/PESC-2014 - Procedimiento para Zonas de Refugio",
    type: "PDF",
    category: "noms",
    description: "Cómo se establecen las zonas de refugio pesquero",
    date: "2014-04-14",
    tags: ["NOM", "Zonas de Refugio", "Recursos Pesqueros", "Procedimiento"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/35_NOM_049_SAG_PESC_2014.pdf"
  },
  {
    id: "95",
    title: "NOM-050-PESC-2004 - Lago Tecocomulco, Hidalgo",
    type: "PDF",
    category: "noms",
    description: "Pesca en el lago de Tecocomulco, Hidalgo",
    date: "2006-08-14",
    tags: ["NOM", "Lago Tecocomulco", "Hidalgo", "Embalse"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/36_NOM_050_PESC_2004.pdf"
  },
  {
    id: "96",
    title: "NOM-058-SAG/PESC/SEMARNAT-2013 - Cultivo de Ostras Perleras",
    type: "PDF",
    category: "noms",
    description: "Cultivo de ostras perleras",
    date: "2013-12-23",
    tags: ["NOM", "Ostras Perleras", "Madreperla", "Concha Nacar", "Cultivo"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/37_NOM_058_SAG_SEMARNAT.pdf"
  },
  {
    id: "97",
    title: "NOM-060-SAG/PESC-2016 - Pesca Responsable en Aguas Continentales Dulceacuícolas",
    type: "PDF",
    category: "noms",
    description: "Pesca en ríos, lagos y presas de agua dulce de jurisdicción federal",
    date: "2016-09-19",
    tags: ["NOM", "Aguas Continentales", "Dulceacuícolas", "Pesca Responsable"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/38_NOM_060_SAG_PESC_2016.pdf"
  },
  {
    id: "98",
    title: "NOM-061-SAG-PESC/SEMARNAT-2016 - Excluidores de Tortugas Marinas",
    type: "PDF",
    category: "noms",
    description: "Excluidores de tortugas en las redes de arrastre de los barcos camaroneros",
    date: "2016-12-13",
    tags: ["NOM", "Excluidores", "Tortugas Marinas", "Flota de Arrastre", "Camaronera"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/39_NOM_061_PESC_2016_161213.pdf"
  },
  {
    id: "99",
    title: "NOM-062-SAG/PESC-2014 - Sistema de Localización y Monitoreo Satelital",
    type: "PDF",
    category: "noms",
    description: "Localización y monitoreo satelital de embarcaciones pesqueras",
    date: "2015-07-03",
    tags: ["NOM", "Localización", "Monitoreo Satelital", "Embarcaciones Pesqueras"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/40_NOM_062_SAG_PESC_2014.pdf"
  },
  {
    id: "100",
    title: "NOM-063-PESC-2005 - Curvina Golfina en Alto Golfo de California",
    type: "PDF",
    category: "noms",
    description: "Pesca de curvina golfina en el Alto Golfo de California y delta del río Colorado",
    date: "2007-08-16",
    tags: ["NOM", "Curvina Golfina", "Cynoscion othonopterus", "Alto Golfo de California", "Delta del Río Colorado"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/41_NOM_063_PESC_2005.pdf"
  },
  {
    id: "101",
    title: "NOM-064-SAG/PESC/SEMARNAT-2013 - Sistemas, Métodos y Técnicas de Captura Prohibidos",
    type: "PDF",
    category: "noms",
    description: "Artes, métodos y técnicas de pesca prohibidos en aguas federales",
    date: "2015-01-21",
    tags: ["NOM", "Sistemas Prohibidos", "Métodos de Captura", "Técnicas Prohibidas"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/42_NOM_064_SAG_PESC_SEMARNAT_2013.pdf"
  },
  {
    id: "102",
    title: "NOM-065-SAG/PESC-2014 - Mero y Especies Asociadas",
    type: "PDF",
    category: "noms",
    description: "Pesca de mero y especies asociadas en el Golfo de México y Mar Caribe",
    date: "2015-07-03",
    tags: ["NOM", "Mero", "Especies Asociadas", "Golfo de México", "Mar Caribe"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/43_NOM_065_SAG_PESC_2014.pdf"
  },
  {
    id: "103",
    title: "NOM-070-SAG/PESC-2014 - Presa La Muñeca, San Luis Potosí",
    type: "PDF",
    category: "noms",
    description: "Pesca en la presa La Muñeca, San Luis Potosí",
    date: "2014-12-09",
    tags: ["NOM", "Presa La Muñeca", "San Luis Potosí", "Embalse"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/44_NOM_070_SAG_PESC_2014.pdf"
  },
  {
    id: "104",
    title: "NOM-074-SAG/PESC-2014 - Sistemas de Exclusión de Fauna Acuática (SEFA)",
    type: "PDF",
    category: "noms",
    description: "Sistemas que impiden la entrada de fauna silvestre a las granjas de camarón de Sinaloa",
    date: "2014-04-28",
    tags: ["NOM", "SEFA", "Sistemas de Exclusión", "Fauna Acuática", "Cultivo de Camarón", "Sinaloa"],
    url: "https://www.conapesca.gob.mx/work/sites/cona/dgop/2018/normas/45_NOM_074_SAG_PESC_2014.pdf"
  },
    // CNP
    {
      id: "105",
      title: "Carta Nacional Pesquera Versión 2025",
      type: "PDF",
      category: "cnp",
      description: "Estado de cada pesquería y recomendaciones de manejo, edición 2025",
      date: "2025-03-10",
      tags: ["CNP", "Carta Nacional Pesquera", "2025", "Política Pesquera", "Diagnóstico"],
      url: "https://www.gob.mx/cms/uploads/attachment/file/982574/CNP_2025.pdf"
    },
    {
      id: "106",
      title: "Carta Nacional Pesquera Versión 2023",
      type: "PDF",
      category: "cnp",
      description: "Estado de cada pesquería y recomendaciones de manejo, edición 2023",
      date: "2023-07-21",
      tags: ["CNP", "Carta Nacional Pesquera", "2023", "Política Pesquera", "Diagnóstico"],
      url: "https://www.gob.mx/cms/uploads/attachment/file/892410/CNP_2023.pdf"
    },
    {
      id: "107",
      title: "Carta Nacional Pesquera Versión 2022",
      type: "PDF",
      category: "cnp",
      description: "Estado de cada pesquería y recomendaciones de manejo, edición 2022",
      date: "2022-07-26",
      tags: ["CNP", "Carta Nacional Pesquera", "2022", "Política Pesquera", "Diagnóstico"],
      url: "https://www.gob.mx/cms/uploads/attachment/file/892409/CNP_2022.pdf"
    },
    {
      id: "108",
      title: "Carta Nacional Pesquera Versión 2018",
      type: "PDF",
      category: "cnp",
      description: "Estado de cada pesquería y recomendaciones de manejo, edición 2018",
      date: "2018-06-11",
      tags: ["CNP", "Carta Nacional Pesquera", "2018", "Política Pesquera", "Diagnóstico"],
      url: "https://www.gob.mx/cms/uploads/attachment/file/892407/CNP_2017.pdf"
    },
    {
      id: "109",
      title: "Carta Nacional Pesquera Versión 2012 - Actualización",
      type: "PDF",
      category: "cnp",
      description: "Estado de cada pesquería y recomendaciones de manejo, actualización de la edición 2012",
      date: "2012-08-24",
      tags: ["CNP", "Carta Nacional Pesquera", "2012", "Actualización", "Política Pesquera"],
      url: "https://www.gob.mx/cms/uploads/attachment/file/892415/CNP_2012_Actualizaci_n.pdf"
    },
    {
      id: "110",
      title: "Carta Nacional Pesquera Versión 2012",
      type: "PDF",
      category: "cnp",
      description: "Estado de cada pesquería y recomendaciones de manejo, edición 2012",
      date: "2012-08-24",
      tags: ["CNP", "Carta Nacional Pesquera", "2012", "Política Pesquera", "Diagnóstico"],
      url: "https://www.gob.mx/cms/uploads/attachment/file/892408/CNP_2012.pdf"
    },
    {
      id: "111",
      title: "Carta Nacional Pesquera Versión 2010",
      type: "PDF",
      category: "cnp",
      description: "Estado de cada pesquería y recomendaciones de manejo, edición 2010",
      date: "2010-12-02",
      tags: ["CNP", "Carta Nacional Pesquera", "2010", "Política Pesquera", "Diagnóstico"],
      url: "https://www.gob.mx/cms/uploads/attachment/file/892412/CNP_2010.pdf"
    },
    {
      id: "112",
      title: "Carta Nacional Pesquera Versión 2006",
      type: "PDF",
      category: "cnp",
      description: "Estado de cada pesquería y recomendaciones de manejo, edición 2006",
      date: "2006-08-25",
      tags: ["CNP", "Carta Nacional Pesquera", "2006", "Política Pesquera", "Diagnóstico"],
      url: "https://www.gob.mx/cms/uploads/attachment/file/892413/CNP_2006.pdf"
    },
    {
      id: "113",
      title: "Carta Nacional Pesquera Versión 2004",
      type: "PDF",
      category: "cnp",
      description: "Estado de cada pesquería y recomendaciones de manejo, edición 2004",
      date: "2004-03-15",
      tags: ["CNP", "Carta Nacional Pesquera", "2004", "Política Pesquera", "Diagnóstico"],
      url: "https://www.gob.mx/cms/uploads/attachment/file/892414/CNP_2004.pdf"
    },
    {
      id: "114",
      title: "Carta Nacional Pesquera Versión 2000",
      type: "PDF",
      category: "cnp",
      description: "Estado de cada pesquería y recomendaciones de manejo, edición 2000",
      date: "2000-08-17",
      tags: ["CNP", "Carta Nacional Pesquera", "2000", "Política Pesquera", "Diagnóstico"],
      url: "https://www.gob.mx/cms/uploads/attachment/file/892411/CNP_2000.pdf"
  },
]

// Etiqueta corta y colores por categoría (riel, badge y punto del filtro)
export const CATEGORY_META: Record<
  LibraryCategory,
  { short: string; full: string; rail: string; badge: string; dot: string }
> = {
  leyes: {
    short: "Leyes",
    full: "Leyes y Reglamentos",
    rail: "bg-blue-500",
    badge: "bg-blue-50 text-blue-700 border-blue-200",
    dot: "bg-blue-500",
  },
  noms: {
    short: "NOM",
    full: "NOMs",
    rail: "bg-green-500",
    badge: "bg-green-50 text-green-700 border-green-200",
    dot: "bg-green-500",
  },
  // Avisos de autorización de artes y equipos de pesca: se publican al amparo de una
  // NOM (p. ej. la NOM-002 de camarón), pero no son normas.
  avisos: {
    short: "Aviso",
    full: "Avisos de autorización",
    rail: "bg-sky-500",
    badge: "bg-sky-50 text-sky-700 border-sky-200",
    dot: "bg-sky-500",
  },
  planes: {
    short: "Plan",
    full: "Planes de Manejo Pesquero",
    rail: "bg-purple-500",
    badge: "bg-purple-50 text-purple-700 border-purple-200",
    dot: "bg-purple-500",
  },
  zrp: {
    short: "ZRP",
    full: "Zonas de Refugio Pesquero",
    rail: "bg-orange-500",
    badge: "bg-orange-50 text-orange-700 border-orange-200",
    dot: "bg-orange-500",
  },
  cnp: {
    short: "CNP",
    full: "Carta Nacional Pesquera",
    rail: "bg-amber-500",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
  },
  vedas: {
    short: "Veda",
    full: "Vedas",
    rail: "bg-teal-500",
    badge: "bg-teal-50 text-teal-700 border-teal-200",
    dot: "bg-teal-500",
  },
}
