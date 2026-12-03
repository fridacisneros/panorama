// Reglas compartidas por el formulario de contacto (cliente) y su API (servidor).
export const MOTIVOS = ["comentario", "correccion", "colaboracion", "otro"] as const
export type Motivo = (typeof MOTIVOS)[number]

export const LIMITES = {
  nombre: { min: 2, max: 100 },
  correo: { max: 254 },
  mensaje: { min: 10, max: 5000 },
} as const

export const CORREO_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Envíos más rápidos que esto desde que se mostró el formulario se tratan como bots.
export const TIEMPO_MINIMO_MS = 3000
