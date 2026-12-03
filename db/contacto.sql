-- Tabla de mensajes del formulario de contacto (/contacto).
-- Ejecutar una vez en el SQL Editor de Neon (o con psql "$DATABASE_URL" -f db/contacto.sql).
CREATE TABLE IF NOT EXISTS mensajes_contacto (
  id         BIGSERIAL PRIMARY KEY,
  nombre     TEXT        NOT NULL CHECK (char_length(nombre) BETWEEN 2 AND 100),
  correo     TEXT        NOT NULL CHECK (char_length(correo) <= 254),
  motivo     TEXT        NOT NULL CHECK (motivo IN ('comentario', 'correccion', 'colaboracion', 'otro')),
  mensaje    TEXT        NOT NULL CHECK (char_length(mensaje) BETWEEN 10 AND 5000),
  idioma     TEXT        NOT NULL DEFAULT 'es' CHECK (idioma IN ('es', 'en')),
  leido      BOOLEAN     NOT NULL DEFAULT FALSE,
  creado_en  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS mensajes_contacto_creado_en_idx ON mensajes_contacto (creado_en DESC);
