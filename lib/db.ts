import { neon } from "@neondatabase/serverless"

// Conexión a Postgres en Neon (solo en el servidor). DATABASE_URL es la cadena de
// conexión que da el panel de Neon; se lee al usarla para que el build no falle
// si no está definida.
export function sql() {
  const url = process.env.DATABASE_URL
  if (!url) throw new Error("Falta la variable de entorno DATABASE_URL")
  return neon(url)
}
