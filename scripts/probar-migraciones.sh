#!/usr/bin/env bash
# Prueba las migraciones pendientes antes de subirlas a GitHub (y por tanto antes
# de que el build de producción de Vercel las aplique). Deja la rama de Neon
# "development" como una copia fresca de "production" y corre ahí `pnpm migrar`.
# Si falla, producción no se toca. Uso: `pnpm migrar:probar`
# (requiere haber iniciado sesión con `npx neonctl auth`).
set -euo pipefail

PROYECTO="raspy-frog-49873704" # proyecto "panorama" en Neon
RAMA="development"
BASE="panorama"
neon() { npm_config_loglevel=error npx --yes neonctl "$@" --project-id "$PROYECTO"; }

cd "$(dirname "$0")/.."

if neon branches get "${RAMA}" >/dev/null 2>&1; then
  echo "→ Reiniciando la rama ${RAMA} con el estado actual de production…"
  neon branches reset "${RAMA}" --parent >/dev/null
else
  echo "→ Creando la rama ${RAMA} a partir de production…"
  neon branches create --name "${RAMA}" --parent production >/dev/null
fi

DATABASE_URL="$(neon connection-string "${RAMA}" --database-name "$BASE")"
case "$DATABASE_URL" in
  postgresql://*) ;;
  *) echo "✗ No se pudo obtener la conexión de la rama ${RAMA}" >&2; exit 1 ;;
esac

echo "→ Aplicando migraciones en ${RAMA}…"
DATABASE_URL="$DATABASE_URL" node scripts/migrar.mjs
echo "✓ Las migraciones funcionan sobre una copia de producción. Ya se pueden subir a GitHub."
