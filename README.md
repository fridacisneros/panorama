# Panorama Pesquero — Vedas, pesquerías y normas de pesca de México

https://panoramapesca.org

Plataforma web de consulta para navegar la legislación pesquera mexicana: pesquerías, vedas y normativas de la Carta Nacional Pesquera (CNP).

> Sitio informativo **no oficial**. Para efectos legales, consulta siempre el Diario Oficial de la Federación (DOF).

## 📋 Descripción

Panorama Pesquero centraliza en un solo lugar:

- **Pesquerías**: catálogo de 92 pesquerías marinas de la CNP (59 del Litoral del Pacífico y 33 del Golfo de México y Mar Caribe). Se publican las 59 que ya tienen ficha detallada; las demás quedan ocultas hasta que se agregue su ficha.
- **Vedas**: 146 vedas (permanentes, temporales fijas y temporales variables) con línea de tiempo, filtros y enlace al acuerdo en el DOF.
- **Normativas**: biblioteca con 114 documentos (leyes y reglamentos, NOMs, planes de manejo, zonas de refugio y versiones de la CNP), con descarga directa.

El sitio está en **español** (sin prefijo en la URL) y en **inglés** (`/en/…`).

Todo el contenido está **en el código fuente** (archivos TypeScript en `lib/`). La única base de datos es un Postgres en Neon que guarda los mensajes del formulario de contacto.

## 🚀 Tecnologías

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript 5**
- **Tailwind CSS 3.4** + **shadcn/ui** (Radix UI)
- **Recharts** — gráficas
- **Lucide React** — iconos
- **Vercel Analytics** — conteo de visitas
- **Neon Postgres** (`@neondatabase/serverless`) — mensajes del formulario de contacto
- **pnpm** — gestor de paquetes

## 📁 Estructura del Proyecto

```
panorama/
├── app/                         # Next.js App Router
│   ├── [lang]/                  # Todas las páginas, en "es" (sin prefijo) y "en" (/en)
│   │   ├── (inicio)/            # Portada
│   │   ├── especies/            # Catálogo de pesquerías con panel lateral de ficha
│   │   │   └── [especie]/       # Página propia de cada pesquería (/especies/{id})
│   │   ├── vedas/               # Vedas: filtros y línea de tiempo
│   │   ├── normativas/          # Biblioteca normativa
│   │   ├── contacto/            # Formulario de contacto
│   │   ├── layout.tsx           # Layout raíz (navbar, footer, metadatos, Analytics)
│   │   └── not-found.tsx        # Página 404
│   ├── api/contacto/            # Guarda los mensajes del formulario en Neon
│   ├── api/download/            # Proxy de descargas de documentos oficiales
│   ├── opengraph-image.tsx      # Imagen para compartir en redes
│   ├── robots.ts / sitemap.ts   # robots.txt y sitemap.xml
│   └── icon.svg                 # Favicon
├── components/                  # Componentes de la app
│   ├── ui/                      # Componentes shadcn/ui
│   ├── ficha-detalle.tsx        # Ficha detallada de una pesquería
│   ├── vedas-timeline.tsx       # Línea de tiempo de vedas
│   └── …
├── lib/                         # Datos estáticos y utilidades
│   ├── especies-data.ts         # Pesquerías y sus fichas
│   ├── fichas-en/               # Traducción al inglés de cada ficha
│   ├── vinculos-data.ts         # Vedas y normas vinculadas a cada pesquería
│   ├── sustentabilidad-data.ts  # MSC, FIPs y Seafood Watch por pesquería
│   ├── vedas-data.ts            # Vedas
│   ├── normativas-data.ts       # Documentos normativos
│   ├── *.en.ts                  # Versiones en inglés de los datos
│   ├── i18n.ts                  # Idiomas, rutas y etiquetas traducidas
│   ├── site.ts                  # URL del sitio y metadatos por sección
│   └── db.ts / contacto.ts      # Conexión a Neon y validación del formulario
├── db/migraciones/              # Migraciones SQL de la base de datos
├── scripts/                     # migrar.mjs y probar-migraciones.sh
├── proxy.ts                     # Reescritura de rutas por idioma y redirecciones
└── public/images/especies/      # Fotos de las pesquerías
```

## ✨ Características

### Pesquerías
- Catálogo agrupado por región, con filtros por región y estado de conservación, y búsqueda por nombre común, nombre científico o zona
- Panel lateral con la ficha: generalidades, indicadores (con gráficas de captura histórica y por estado), ambiente, normatividad, status y recomendaciones
- Año de la última actualización en la CNP en cada tarjeta

### Vedas
- Búsqueda por pesquería, región o nombre científico; filtros por estado (activa/inactiva), tipo de veda y zona
- Línea de tiempo con los periodos de cada veda
- Indicador de vedas activas y enlace al acuerdo en el DOF

### Normativas
- 114 documentos: Leyes y Reglamentos (8), NOMs (50), Planes de Manejo Pesquero (28), Zonas de Refugio Pesquero (18) y Carta Nacional Pesquera (10)
- Búsqueda por título, descripción y etiquetas; filtro por categoría
- Descarga mediante `/api/download`, limitada a dominios oficiales (`dof.gob.mx`, `gob.mx`, `diputados.gob.mx`, `conapesca.gob.mx`)

## 🛠️ Instalación

Requisitos: Node.js 20.9+ y pnpm.

```bash
pnpm install
cp .env.example .env.local   # opcional para desarrollo
pnpm dev
```

La aplicación estará disponible en `http://localhost:3000`.

### Variables de entorno

| Variable | Uso |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio (imagen al compartir, `robots.txt`, `sitemap.xml`). Por defecto `https://panoramapesca.org` en producción y `http://localhost:3000` en desarrollo. |
| `DATABASE_URL` | Cadena de conexión de Neon Postgres, solo en el servidor. La usa el formulario de contacto (`app/api/contacto`) y el script de migraciones. |

## 🧪 Scripts

```bash
pnpm dev      # servidor de desarrollo
pnpm build    # build de producción
pnpm start    # servir el build de producción
npx tsc --noEmit   # verificación de tipos
pnpm migrar        # aplica las migraciones pendientes (necesita DATABASE_URL)
pnpm migrar:probar # prueba las migraciones en la rama "development" de Neon
```

No hay suite de pruebas configurada.

### Migraciones

Los cambios de esquema van en `db/migraciones/NNNN_descripcion.sql`. Vercel las aplica antes de cada build de producción (`pnpm migrar && pnpm build`). Nunca edites una migración ya aplicada: agrega una nueva. Antes de subir una migración, corre `pnpm migrar:probar`.

## ✏️ Cómo actualizar los datos

- **Pesquerías**: `lib/especies-data.ts`. El arreglo `catalogo` define las pesquerías; el objeto `fichas` (indexado por `id`) contiene el detalle. Solo se publican las que tienen ficha. Si cambias el texto de una ficha, actualiza también su traducción en `lib/fichas-en/{id}.ts`.
- **Fotos**: `public/images/especies/{id}.jpg`. Si falta la foto, se muestra un ícono de respaldo. Los créditos están en `CREDITOS-IMAGENES.md`.
- **Vedas**: `lib/vedas-data.ts` (y su traducción en `lib/vedas-data.en.ts`).
- **Normativas**: `lib/normativas-data.ts` (y su traducción en `lib/normativas-data.en.ts`).

Los conteos de la portada se calculan a partir de estos datos.

## 📊 Analítica

Las visitas se registran con Vercel Analytics (`<Analytics />` en `app/[lang]/layout.tsx`). Se consultan en el panel del proyecto en Vercel, pestaña **Analytics**; solo cuenta en producción.

## 📚 Referencias

- [Carta Nacional Pesquera — CONAPESCA](https://www.gob.mx/conapesca)
- [Diario Oficial de la Federación](https://dof.gob.mx)
- [Next.js](https://nextjs.org/docs)

## 📄 Licencia

Proyecto de uso personal/educacional.
