import { useState } from "react";
import { HORARIO, NEGOCIO } from "../../data/negocio.js";
import { diaDeHoy, direccionCompleta, estadoAhora, urlMaps, urlMapsEmbed, urlTelefono } from "../../lib/negocio-utils.js";
import { useConsentimiento } from "../../lib/consentimiento.jsx";
import Aparecer from "../ui/Aparecer.jsx";
import { IconoPin, IconoReloj, IconoTelefono } from "../ui/Iconos.jsx";

const fmtTramo = ([a, b]) => `${a} – ${b === "24:00" ? "00:00" : b}`;

function Mapa() {
  const { aceptadas } = useConsentimiento();
  const [forzar, setForzar] = useState(false);

  if (aceptadas || forzar) {
    return (
      <iframe
        title={`Mapa de ${NEGOCIO.nombre}`}
        src={urlMapsEmbed()}
        className="w-full h-full border-0 grayscale-[35%] sepia-[20%]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  }
  return (
    <div className="w-full h-full grid place-items-center text-center p-6 bg-oliva/10">
      <div>
        <IconoPin className="w-10 h-10 mx-auto text-burdeos" />
        <p className="mt-2 text-[14px] text-tinta/70 max-w-[16rem]">
          El mapa lo pone Google y usa sus propias cookies.
        </p>
        <button onClick={() => setForzar(true)} className="boton-borde mt-3 !py-2 !text-[14px]">
          Cargar mapa
        </button>
      </div>
    </div>
  );
}

export default function HorarioUbicacion() {
  const hoy = diaDeHoy();
  const estado = estadoAhora();

  return (
    <section id="horario" className="scroll-mt-14 py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-5">
        <Aparecer className="text-center">
          <p className="font-mano text-2xl text-oliva">ven a vernos</p>
          <h2 className="titulo text-5xl md:text-6xl text-burdeos">Horario y ubicación</h2>
        </Aparecer>

        <div className="mt-10 grid gap-6 md:grid-cols-2 md:items-stretch">
          {/* Horario */}
          <Aparecer>
            <div className="etiqueta p-5 md:p-7 h-full">
              <div className="flex items-center justify-between gap-3">
                <h3 className="titulo text-3xl flex items-center gap-2">
                  <IconoReloj className="w-6 h-6 text-burdeos" /> Horario
                </h3>
                <span className={`rounded-full px-3 py-1 text-[12px] font-bold ${estado.abierto ? "bg-oliva text-crema" : "bg-burdeos/10 text-burdeos"}`}>
                  {estado.abierto ? "Abierto" : "Cerrado"}
                </span>
              </div>

              <ul className="mt-4">
                {HORARIO.map((h) => {
                  const esHoy = h.dias.includes(hoy);
                  return (
                    <li
                      key={h.etiqueta}
                      className={`flex items-start justify-between gap-4 py-3 border-b border-dashed border-tinta/20 last:border-0 ${
                        esHoy ? "text-burdeos" : ""
                      }`}
                    >
                      <span className="font-bold">
                        {h.etiqueta}
                        {esHoy && <span className="font-mano text-lg ml-2">hoy</span>}
                      </span>
                      <span className="text-right tabular-nums text-[15px]">
                        {h.tramos.length === 0 ? (
                          <span className="italic text-tinta/50">Cerrado</span>
                        ) : (
                          h.tramos.map((t) => <span key={t[0]} className="block">{fmtTramo(t)}</span>)
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Aparecer>

          {/* Ubicación */}
          <Aparecer delay={0.1}>
            <div className="etiqueta overflow-hidden h-full flex flex-col">
              <div className="aspect-[4/3] md:aspect-auto md:flex-1 md:min-h-[260px] border-b-2 border-tinta/80">
                <Mapa />
              </div>
              <div className="p-5">
                <p className="font-bold text-[17px] flex items-start gap-2">
                  <IconoPin className="w-5 h-5 mt-0.5 shrink-0 text-burdeos" />
                  {direccionCompleta()}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <a href={urlMaps()} target="_blank" rel="noopener noreferrer" className="boton-burdeos !text-[14px]">
                    <IconoPin className="w-4 h-4" /> Cómo llegar
                  </a>
                  <a href={urlTelefono()} className="boton-borde !text-[14px]">
                    <IconoTelefono className="w-4 h-4" /> Llamar
                  </a>
                </div>
              </div>
            </div>
          </Aparecer>
        </div>
      </div>
    </section>
  );
}
