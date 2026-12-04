import { EspeciesExplorador } from "@/components/especies-explorador"

// Catálogo de pesquerías. Cada ficha tiene su propia ruta (/especies/{id});
// los enlaces antiguos con ?id= los redirige proxy.ts. Es estática y sin
// loading.tsx, para que el HTML traiga el catálogo completo y no una pantalla de
// carga; el filtro ?region= lo aplica EspeciesExplorador en el navegador.
export default function EspeciesPage() {
  return <EspeciesExplorador />
}
