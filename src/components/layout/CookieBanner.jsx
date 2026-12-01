import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useConsentimiento } from "../../lib/consentimiento.jsx";

// Banner con estética de etiqueta de tarro
export default function CookieBanner() {
  const { decidido, aceptar, rechazar } = useConsentimiento();

  return (
    <AnimatePresence>
      {!decidido && (
        <motion.div
          initial={{ y: 140, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 140, opacity: 0 }}
          transition={{ delay: 1.2, type: "spring", damping: 22 }}
          className="fixed bottom-3 inset-x-3 z-50 md:left-auto md:right-6 md:bottom-6 md:max-w-sm pb-[env(safe-area-inset-bottom)]"
          role="dialog"
          aria-label="Aviso de cookies"
        >
          <div className="etiqueta p-4 pt-5">
            <span className="absolute -top-3.5 left-5 papel-burdeos px-3 py-0.5 rounded-full font-mano text-lg leading-tight border-2 border-tinta/80">
              ¡Una cosita!
            </span>
            <p className="text-[14px] leading-snug text-tinta/85">
              Usamos solo las cookies necesarias. Si aceptas, también cargamos el mapa de Google para que
              llegues sin perderte.{" "}
              <Link to="/cookies" className="underline decoration-burdeos decoration-2 underline-offset-2 font-bold">
                Más info
              </Link>
            </p>
            <div className="mt-3 flex gap-2">
              <button onClick={rechazar} className="boton-borde flex-1 !py-2.5 !text-[14px]">
                Rechazar
              </button>
              <button onClick={aceptar} className="boton-burdeos flex-1 !py-2.5 !text-[14px]">
                Aceptar
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
