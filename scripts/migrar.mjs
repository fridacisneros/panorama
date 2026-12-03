// Aplica en orden las migraciones de db/migraciones/*.sql que aún no se han
// aplicado a la base de datos de DATABASE_URL. Lo corre Vercel antes de cada
// build (buildCommand en vercel.json): si falla, el despliegue no sale. En los
// despliegues de vista previa (preview) no hace nada, porque comparten la base de
// datos con producción. También se puede correr a mano con `pnpm migrar` (lee
// DATABASE_URL del entorno).
//
// Cada migración corre en su propia transacción y queda registrada en la tabla
// _migraciones con su suma SHA-256. Las migraciones ya aplicadas no se editan:
// si el contenido de una cambia, el script se detiene; para cambiar algo, se
// agrega una migración nueva.
import { createHash } from "node:crypto"
import { readdir, readFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { Pool } from "@neondatabase/serverless"

const DIRECTORIO = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "db", "migraciones")
// Número arbitrario para el candado: evita que dos ejecuciones migren a la vez.
const CANDADO = 72_640_315

if (process.env.VERCEL && process.env.VERCEL_ENV !== "production") {
  console.log(`Migraciones omitidas: solo se aplican en producción (VERCEL_ENV=${process.env.VERCEL_ENV}).`)
  process.exit(0)
}

if (!process.env.DATABASE_URL) {
  console.error("Falta la variable de entorno DATABASE_URL")
  process.exit(1)
}
// El candado de sesión no funciona a través del pooler de Neon: se usa la conexión
// directa, que es la misma dirección sin "-pooler" en el host.
const url = process.env.DATABASE_URL.replace(/-pooler(?=\.)/, "")

const archivos = (await readdir(DIRECTORIO)).filter((a) => /^\d{4}_[\w-]+\.sql$/.test(a)).sort()
const pool = new Pool({ connectionString: url })
const cliente = await pool.connect()

try {
  await cliente.query("SELECT pg_advisory_lock($1)", [CANDADO])
  await cliente.query(`
    CREATE TABLE IF NOT EXISTS _migraciones (
      nombre      TEXT        PRIMARY KEY,
      suma        TEXT        NOT NULL,
      aplicada_en TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `)
  const { rows } = await cliente.query("SELECT nombre, suma FROM _migraciones")
  const aplicadas = new Map(rows.map((r) => [r.nombre, r.suma]))

  let nuevas = 0
  for (const archivo of archivos) {
    const contenido = await readFile(path.join(DIRECTORIO, archivo), "utf8")
    const suma = createHash("sha256").update(contenido).digest("hex")

    if (aplicadas.has(archivo)) {
      if (aplicadas.get(archivo) !== suma) {
        throw new Error(`${archivo} ya se aplicó y su contenido cambió. No edites migraciones aplicadas: crea una nueva.`)
      }
      continue
    }

    console.log(`→ Aplicando ${archivo}`)
    try {
      await cliente.query("BEGIN")
      await cliente.query(contenido)
      await cliente.query("INSERT INTO _migraciones (nombre, suma) VALUES ($1, $2)", [archivo, suma])
      await cliente.query("COMMIT")
    } catch (error) {
      await cliente.query("ROLLBACK")
      throw new Error(`Falló ${archivo}: ${error.message}`)
    }
    nuevas++
  }

  console.log(nuevas ? `✓ ${nuevas} migración(es) aplicada(s).` : "✓ La base de datos ya está al día.")
} catch (error) {
  console.error(`✗ ${error.message}`)
  process.exitCode = 1
} finally {
  await cliente.query("SELECT pg_advisory_unlock($1)", [CANDADO]).catch(() => {})
  cliente.release()
  await pool.end()
}
