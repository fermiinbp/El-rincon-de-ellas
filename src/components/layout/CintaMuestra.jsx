import { MODO_MUESTRA } from "../../data/negocio.js";

// Etiqueta discreta mientras la web es un boceto (desactivar en data/negocio.js)
export default function CintaMuestra() {
  if (!MODO_MUESTRA) return null;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-mostaza/90 text-tinta text-[11px] font-bold tracking-[0.14em] uppercase px-3 py-1 border-2 border-tinta/80">
      Boceto · carta y horario de ejemplo
    </span>
  );
}
