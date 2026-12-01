import { motion } from "framer-motion";
import { NEGOCIO } from "../../data/negocio.js";
import { estadoAhora, urlMaps, urlWhatsApp } from "../../lib/negocio-utils.js";
import useIrA from "../../lib/useIrA.js";
import Sello from "../ui/Sello.jsx";
import CintaMuestra from "../layout/CintaMuestra.jsx";
import { Copa, FranjaAzulejo, Queso, RamaOlivo, Taza } from "../ui/Ilustraciones.jsx";
import { IconoCarta, IconoEstrella, IconoPin, IconoWhatsApp } from "../ui/Iconos.jsx";

const entrada = (delay) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  const irA = useIrA();
  const estado = estadoAhora();

  return (
    <section id="inicio" className="relative overflow-hidden pt-20 md:pt-28">
      {/* Ilustraciones flotantes */}
      <motion.div {...entrada(0.5)} className="absolute right-[-14px] top-[92px] w-24 md:w-36 md:right-[8%] md:top-[120px]">
        <div className="animate-flotar" style={{ "--r": "8deg" }}>
          <Copa className="w-full" />
        </div>
      </motion.div>
      <motion.div {...entrada(0.65)} className="absolute left-[-18px] bottom-[150px] w-28 md:w-44 md:left-auto md:right-[34%] md:bottom-[70px] opacity-90">
        <div className="animate-flotar" style={{ "--r": "-10deg", animationDelay: "-2s" }}>
          <RamaOlivo className="w-full" />
        </div>
      </motion.div>

      <div className="relative max-w-6xl mx-auto px-5 pb-14 md:pb-24 md:grid md:grid-cols-[1.25fr_1fr] md:items-center md:gap-10">
        <div>
          <motion.div {...entrada(0)} className="mb-3">
            <CintaMuestra />
          </motion.div>
          <motion.p {...entrada(0.05)} className="font-mano text-2xl text-oliva">
            Abacería de barrio · Bellavista
          </motion.p>

          <motion.h1 {...entrada(0.15)} className="titulo text-[4.1rem] sm:text-7xl md:text-8xl lg:text-[7.5rem] text-tinta mt-1">
            El Rincón
            <br />
            <span className="italic text-burdeos font-bold">de Ellas</span>
          </motion.h1>

          {/* Subrayado dibujado a mano */}
          <motion.svg {...entrada(0.25)} viewBox="0 0 300 18" className="w-56 md:w-80 -mt-1 text-mostaza" aria-hidden="true">
            <motion.path
              d="M4 12 C60 4 120 16 180 8 S270 6 296 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, delay: 0.7, ease: "easeInOut" }}
            />
          </motion.svg>

          <motion.p {...entrada(0.35)} className="mt-4 text-[17px] md:text-xl leading-snug max-w-md text-tinta/85">
            {NEGOCIO.lema}
          </motion.p>

          <motion.div {...entrada(0.45)} className="mt-5 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-crema-claro border-2 border-tinta/80 px-3 py-1 text-[13px] font-bold">
              <IconoEstrella className="w-4 h-4 text-mostaza" />
              {NEGOCIO.google.nota.toLocaleString("es-ES")} en Google
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-crema-claro border-2 border-tinta/80 px-3 py-1 text-[13px] font-bold">
              <span className={`w-2 h-2 rounded-full ${estado.abierto ? "bg-oliva-claro animate-pulse" : "bg-burdeos"}`} />
              {estado.texto}
            </span>
          </motion.div>

          <motion.div {...entrada(0.55)} className="mt-7 grid gap-3 sm:flex sm:flex-wrap">
            <button onClick={() => irA("carta")} className="boton-burdeos">
              <IconoCarta /> Ver carta
            </button>
            <div className="grid grid-cols-2 gap-3 sm:flex">
              <a href={urlMaps()} target="_blank" rel="noopener noreferrer" className="boton-borde">
                <IconoPin /> Cómo llegar
              </a>
              <a href={urlWhatsApp()} target="_blank" rel="noopener noreferrer" className="boton-oliva">
                <IconoWhatsApp /> Escríbenos
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bodegón: sello + queso + taza */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-12 md:mt-0 w-[17rem] h-[15rem] md:w-[24rem] md:h-[21rem]"
        >
          <Sello className="absolute left-1/2 -translate-x-1/2 top-0 w-40 h-40 md:w-56 md:h-56 text-[15px] md:text-[20px]" />
          <Queso className="absolute left-0 bottom-0 w-40 md:w-56 drop-shadow-[4px_4px_0_rgba(43,29,22,.15)]" />
          <Taza className="absolute right-0 bottom-1 w-28 md:w-40" />
        </motion.div>
      </div>

      <FranjaAzulejo />
    </section>
  );
}
