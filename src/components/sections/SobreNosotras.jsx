import { SOBRE_NOSOTRAS } from "../../data/negocio.js";
import Aparecer from "../ui/Aparecer.jsx";
import { RamaOlivo } from "../ui/Ilustraciones.jsx";

export default function SobreNosotras() {
  return (
    <section id="nosotras" className="scroll-mt-14 papel-burdeos relative overflow-hidden py-16 md:py-24">
      {/* Comillas gigantes decorativas */}
      <span className="absolute -top-10 -left-2 titulo text-[16rem] text-crema/[0.07] select-none" aria-hidden="true">
        “
      </span>

      <div className="relative max-w-3xl mx-auto px-5">
        <Aparecer>
          <p className="font-mano text-2xl text-mostaza">sobre nosotras</p>
          <h2 className="titulo text-5xl md:text-6xl mt-1">{SOBRE_NOSOTRAS.titulo}</h2>
        </Aparecer>

        <div className="mt-7 space-y-4 text-[17px] leading-relaxed text-crema/90">
          {SOBRE_NOSOTRAS.parrafos.map((p, i) => (
            <Aparecer key={i} delay={i * 0.08}>
              <p className={i === 0 ? "first-letter:titulo first-letter:float-left first-letter:text-6xl first-letter:mr-2 first-letter:mt-1 first-letter:text-mostaza" : ""}>
                {p}
              </p>
            </Aparecer>
          ))}
        </div>

        <Aparecer delay={0.2} className="mt-6 flex items-center gap-3">
          <RamaOlivo className="w-20" />
          <p className="font-mano text-3xl text-mostaza">— {SOBRE_NOSOTRAS.firma}</p>
        </Aparecer>

        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {SOBRE_NOSOTRAS.valores.map((v, i) => (
            <Aparecer key={v.titulo} delay={i * 0.1}>
              <div className="h-full rounded-2xl border-2 border-crema/30 p-4 bg-burdeos-oscuro/40">
                <p className="font-mano text-xl text-mostaza leading-none">0{i + 1}</p>
                <h3 className="titulo text-2xl mt-1">{v.titulo}</h3>
                <p className="text-[15px] text-crema/80 mt-1 leading-snug">{v.texto}</p>
              </div>
            </Aparecer>
          ))}
        </div>
      </div>
    </section>
  );
}
