import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { urlMaps, urlWhatsApp } from "../../lib/negocio-utils.js";
import { useConsentimiento } from "../../lib/consentimiento.jsx";
import useIrA from "../../lib/useIrA.js";
import { IconoCarta, IconoPin, IconoWhatsApp } from "../ui/Iconos.jsx";

// Barra fija inferior en móvil: aparece al pasar el hero
export default function BarraAcciones() {
  const irA = useIrA();
  const { decidido } = useConsentimiento();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const clase = "flex-1 flex flex-col items-center gap-0.5 py-2 text-[12px] font-bold";

  return (
    <AnimatePresence>
      {visible && decidido && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: "spring", damping: 24, stiffness: 260 }}
          className="md:hidden fixed bottom-3 inset-x-3 z-40 pb-[env(safe-area-inset-bottom)]"
        >
          <div className="etiqueta !rounded-full flex items-stretch overflow-hidden !shadow-[3px_3px_0_#2b1d16]">
            <button onClick={() => irA("carta")} className={`${clase} text-burdeos`}>
              <IconoCarta /> Carta
            </button>
            <a href={urlMaps()} target="_blank" rel="noopener noreferrer" className={`${clase} border-x-2 border-tinta/15`}>
              <IconoPin /> Llegar
            </a>
            <a href={urlWhatsApp()} target="_blank" rel="noopener noreferrer" className={`${clase} bg-oliva text-crema`}>
              <IconoWhatsApp /> WhatsApp
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
