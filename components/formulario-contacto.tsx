"use client"

import { useEffect, useRef, useState } from "react"
import { AlertCircle, CheckCircle, Loader2, Send } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useIdioma } from "@/components/idioma-provider"
import { CORREO_REGEX, LIMITES, MOTIVOS, type Motivo } from "@/lib/contacto"
import type { Idioma } from "@/lib/i18n"

const TEXTOS: Record<
  Idioma,
  {
    nombre: string
    nombrePh: string
    correo: string
    correoPh: string
    motivo: string
    motivos: Record<Motivo, string>
    mensaje: string
    mensajePh: string
    enviar: string
    enviando: string
    exito: string
    otro: string
    privacidad: string
    errores: {
      nombre: string
      correo: string
      mensaje: string
      invalido: string
      servidor: string
      conexion: string
    }
  }
> = {
  es: {
    nombre: "Nombre",
    nombrePh: "Tu nombre",
    correo: "Correo electrónico",
    correoPh: "tu@correo.com",
    motivo: "Motivo",
    motivos: {
      comentario: "Comentario o sugerencia",
      correccion: "Corrección de datos",
      colaboracion: "Colaboración",
      otro: "Otro",
    },
    mensaje: "Mensaje",
    mensajePh: "Escribe tu mensaje…",
    enviar: "Enviar mensaje",
    enviando: "Enviando…",
    exito: "Recibimos tu mensaje. ¡Gracias por escribirnos!",
    otro: "Enviar otro mensaje",
    privacidad: "Usaremos tu correo solo para responderte. No lo compartimos con nadie.",
    errores: {
      nombre: `El nombre debe tener entre ${LIMITES.nombre.min} y ${LIMITES.nombre.max} caracteres.`,
      correo: "Escribe un correo electrónico válido.",
      mensaje: `El mensaje debe tener entre ${LIMITES.mensaje.min} y ${LIMITES.mensaje.max} caracteres.`,
      invalido: "Revisa los datos del formulario.",
      servidor: "No pudimos guardar tu mensaje. Intenta de nuevo más tarde.",
      conexion: "Error de conexión. Intenta de nuevo.",
    },
  },
  en: {
    nombre: "Name",
    nombrePh: "Your name",
    correo: "Email",
    correoPh: "you@email.com",
    motivo: "Reason",
    motivos: {
      comentario: "Comment or suggestion",
      correccion: "Data correction",
      colaboracion: "Collaboration",
      otro: "Other",
    },
    mensaje: "Message",
    mensajePh: "Write your message…",
    enviar: "Send message",
    enviando: "Sending…",
    exito: "We received your message. Thanks for writing to us!",
    otro: "Send another message",
    privacidad: "We'll only use your email to reply to you. We don't share it with anyone.",
    errores: {
      nombre: `Your name must be between ${LIMITES.nombre.min} and ${LIMITES.nombre.max} characters.`,
      correo: "Enter a valid email address.",
      mensaje: `Your message must be between ${LIMITES.mensaje.min} and ${LIMITES.mensaje.max} characters.`,
      invalido: "Please check the form.",
      servidor: "We couldn't save your message. Please try again later.",
      conexion: "Connection error. Please try again.",
    },
  },
}

type Estado = "inicial" | "enviando" | "enviado" | "error"

export function FormularioContacto() {
  const { idioma } = useIdioma()
  const t = TEXTOS[idioma]

  const [nombre, setNombre] = useState("")
  const [correo, setCorreo] = useState("")
  const [motivo, setMotivo] = useState<Motivo>("comentario")
  const [mensaje, setMensaje] = useState("")
  const [sitio, setSitio] = useState("") // campo trampa para bots
  const [estado, setEstado] = useState<Estado>("inicial")
  const [error, setError] = useState("")
  // Momento en que se mostró el formulario (antispam, ver app/api/contacto).
  const inicio = useRef(0)
  useEffect(() => {
    inicio.current = Date.now()
  }, [estado])

  const validar = (): string => {
    const n = nombre.trim()
    const m = mensaje.trim()
    if (n.length < LIMITES.nombre.min || n.length > LIMITES.nombre.max) return t.errores.nombre
    if (!CORREO_REGEX.test(correo.trim()) || correo.trim().length > LIMITES.correo.max) return t.errores.correo
    if (m.length < LIMITES.mensaje.min || m.length > LIMITES.mensaje.max) return t.errores.mensaje
    return ""
  }

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault()
    const problema = validar()
    if (problema) {
      setError(problema)
      setEstado("error")
      return
    }

    setEstado("enviando")
    setError("")
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, correo, motivo, mensaje, idioma, sitio, inicio: inicio.current }),
      })
      if (!res.ok) {
        const datos = await res.json().catch(() => ({}))
        setError(datos.error === "invalido" ? t.errores.invalido : t.errores.servidor)
        setEstado("error")
        return
      }
      setNombre("")
      setCorreo("")
      setMotivo("comentario")
      setMensaje("")
      setEstado("enviado")
    } catch {
      setError(t.errores.conexion)
      setEstado("error")
    }
  }

  const ocupado = estado === "enviando"

  return (
    <Card>
      <CardContent className="p-6">
        {estado === "enviado" ? (
          <div className="space-y-4">
            <Alert className="border-green-200 bg-green-50 text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-200">
              <CheckCircle className="h-4 w-4 !text-green-600" />
              <AlertDescription>{t.exito}</AlertDescription>
            </Alert>
            <Button type="button" variant="outline" onClick={() => setEstado("inicial")}>
              {t.otro}
            </Button>
          </div>
        ) : (
          <form onSubmit={enviar} className="space-y-5" noValidate>
            {estado === "error" && error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contacto-nombre">{t.nombre}</Label>
                <Input
                  id="contacto-nombre"
                  autoComplete="name"
                  placeholder={t.nombrePh}
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  maxLength={LIMITES.nombre.max}
                  disabled={ocupado}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contacto-correo">{t.correo}</Label>
                <Input
                  id="contacto-correo"
                  type="email"
                  autoComplete="email"
                  placeholder={t.correoPh}
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  maxLength={LIMITES.correo.max}
                  disabled={ocupado}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="contacto-motivo">{t.motivo}</Label>
              <Select value={motivo} onValueChange={(v) => setMotivo(v as Motivo)} disabled={ocupado}>
                <SelectTrigger id="contacto-motivo">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {MOTIVOS.map((m) => (
                    <SelectItem key={m} value={m}>
                      {t.motivos[m]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="contacto-mensaje">{t.mensaje}</Label>
              <Textarea
                id="contacto-mensaje"
                rows={6}
                placeholder={t.mensajePh}
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
                maxLength={LIMITES.mensaje.max}
                disabled={ocupado}
                className="resize-y"
                required
              />
            </div>

            {/* Campo trampa: oculto para personas, los bots suelen llenarlo. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="contacto-sitio">Sitio web</label>
              <input
                id="contacto-sitio"
                tabIndex={-1}
                autoComplete="off"
                value={sitio}
                onChange={(e) => setSitio(e.target.value)}
              />
            </div>

            <p className="text-xs text-muted-foreground">{t.privacidad}</p>

            <Button
              type="submit"
              disabled={ocupado}
              className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white"
            >
              {ocupado ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t.enviando}
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  {t.enviar}
                </>
              )}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  )
}
