import { NextResponse } from "next/server"
import { sql } from "@/lib/db"
import { CORREO_REGEX, LIMITES, MOTIVOS, TIEMPO_MINIMO_MS, type Motivo } from "@/lib/contacto"
import { esIdioma } from "@/lib/i18n"

// Guarda en Neon (tabla mensajes_contacto, ver db/contacto.sql) los mensajes del
// formulario de /contacto. No envía correos: los mensajes se leen en la base de datos.
export async function POST(request: Request) {
  let datos: Record<string, unknown>
  try {
    datos = await request.json()
  } catch {
    return NextResponse.json({ error: "invalido" }, { status: 400 })
  }

  const texto = (v: unknown) => (typeof v === "string" ? v.trim() : "")
  const nombre = texto(datos.nombre)
  const correo = texto(datos.correo).toLowerCase()
  const motivo = texto(datos.motivo)
  const mensaje = texto(datos.mensaje)
  const idioma = esIdioma(datos.idioma) ? datos.idioma : "es"

  // Antispam: el campo trampa ("sitio") va oculto y una persona no lo llena; y un
  // envío casi inmediato tras cargar el formulario es de un bot. A ambos se les
  // responde "ok" sin guardar nada para no darles pistas.
  const inicio = typeof datos.inicio === "number" ? datos.inicio : 0
  if (texto(datos.sitio) || Date.now() - inicio < TIEMPO_MINIMO_MS) {
    return NextResponse.json({ ok: true })
  }

  const valido =
    nombre.length >= LIMITES.nombre.min &&
    nombre.length <= LIMITES.nombre.max &&
    correo.length <= LIMITES.correo.max &&
    CORREO_REGEX.test(correo) &&
    MOTIVOS.includes(motivo as Motivo) &&
    mensaje.length >= LIMITES.mensaje.min &&
    mensaje.length <= LIMITES.mensaje.max
  if (!valido) {
    return NextResponse.json({ error: "invalido" }, { status: 400 })
  }

  try {
    await sql()`
      INSERT INTO mensajes_contacto (nombre, correo, motivo, mensaje, idioma)
      VALUES (${nombre}, ${correo}, ${motivo}, ${mensaje}, ${idioma})
    `
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error("Error al guardar el mensaje de contacto:", error)
    return NextResponse.json({ error: "servidor" }, { status: 500 })
  }
}
