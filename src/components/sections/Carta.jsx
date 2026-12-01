import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CARTA } from "../../data/carta.js";
import { formatoPrecio } from "../../lib/negocio-utils.js";
import Aparecer from "../ui/Aparecer.jsx";

function Plato({ plato }) {
  const variosPrecios = Array.isArray(plato.precios) && plato.precios.length > 0;

  return (
    <li className="py-3.5 border-b border-dashed border-tinta/20 last:border-0">
      {plato.casa && (
        <span className="inline-block -rotate-2 font-mano font-bold text-burdeos text-lg leading-none mb-1">
          ★ ¡de la casa!
        </span>
      )}
      <div className="flex items-end">
        <h4 className="font-display font-semibold text-[17px] leading-tight">{plato.nombre}</h4>
        {!variosPrecios && plato.precio != null && (
          <>
            <span className="puntos" />
            <span className="font-bold text-burdeos tabular-nums whitespace-nowrap">{formatoPrecio(plato.precio)}</span>
          </>
        )}
      </div>
      {plato.desc && <p className="text-[14px] text-tinta/65 mt-0.5 leading-snug">{plato.desc}</p>}
      {variosPrecios && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {plato.precios.map((p) => (
            <span key={p.etiqueta} className="inline-flex items-baseline gap-1.5 rounded-full bg-crema px-2.5 py-0.5 text-[13px] border border-tinta/15">
              <span className="text-tinta/60">{p.etiqueta}</span>
              <span className="font-bold text-burdeos tabular-nums">{formatoPrecio(p.precio)}</span>
            </span>
          ))}
        </div>
      )}
    </li>
  );
}

export default function Carta({ comoPagina = false }) {
  const [activa, setActiva] = useState(CARTA[0].id);
  const categoria = CARTA.find((c) => c.id === activa);

  return (
    <section id="carta" className={`scroll-mt-14 ${comoPagina ? "pt-24" : "pt-16 md:pt-24"} pb-16 md:pb-24`}>
      <div className="max-w-3xl mx-auto px-5">
        <Aparecer className="text-center">
          <p className="font-mano text-2xl text-oliva">lo que hay en el mostrador</p>
          <h2 className="titulo text-6xl md:text-7xl text-burdeos">La carta</h2>
        </Aparecer>

        {/* Pestañas de categorías: scroll horizontal en móvil, pegadas arriba */}
        <div className="sticky top-14 md:top-16 z-30 -mx-5 px-5 py-3 mt-6 bg-crema/90 backdrop-blur-md">
          <div className="grid grid-cols-2 gap-2 sm:flex sm:justify-center" role="tablist">
            {CARTA.map((c) => {
              const sel = c.id === activa;
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={sel}
                  onClick={() => setActiva(c.id)}
                  className={`relative rounded-full px-3 py-2 text-[14px] font-bold border-2 transition ${
                    sel ? "text-crema border-burdeos" : "border-tinta/70 text-tinta bg-crema-claro"
                  }`}
                >
                  {sel && (
                    <motion.span
                      layoutId="pestana-activa"
                      className="absolute inset-0 rounded-full bg-burdeos"
                      transition={{ type: "spring", damping: 26, stiffness: 320 }}
                    />
                  )}
                  <span className="relative">{c.nombre}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="etiqueta mt-4 px-5 pt-6 pb-3 md:px-9 md:pt-8">
          {/* Esquinas de etiqueta */}
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 rounded-b-full bg-crema border-2 border-t-0 border-tinta/80" aria-hidden="true" />

          <AnimatePresence mode="wait">
            <motion.div
              key={categoria.id}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.25 }}
            >
              <div className="text-center">
                <h3 className="titulo text-4xl text-tinta">{categoria.nombre}</h3>
                {categoria.nota && <p className="font-mano text-xl text-oliva mt-1">{categoria.nota}</p>}
              </div>
              <ul className="mt-3">
                {categoria.items.map((plato) => (
                  <Plato key={plato.nombre} plato={plato} />
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="text-center text-[13px] text-tinta/55 mt-6">
          IVA incluido · Consulta alérgenos con nosotras
        </p>
      </div>
    </section>
  );
}
