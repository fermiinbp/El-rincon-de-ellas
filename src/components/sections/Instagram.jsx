import { NEGOCIO } from "../../data/negocio.js";
import Aparecer from "../ui/Aparecer.jsx";
import { IconoInstagram } from "../ui/Iconos.jsx";
import { Copa, Queso, RamaOlivo, Taza } from "../ui/Ilustraciones.jsx";

// Mosaico ilustrado. Cuando haya fotos reales, sustituir cada tile por un <img>.
const TILES = [
  { fondo: "papel-burdeos", Ilus: Copa, texto: "Una copita", clase: "w-12" },
  { fondo: "bg-mostaza", Ilus: Queso, texto: "Payoyo", clase: "w-20" },
  { fondo: "papel-oliva", Ilus: RamaOlivo, texto: "De la tierra", clase: "w-24" },
  { fondo: "bg-crema-oscuro", Ilus: Taza, texto: "El primer café", clase: "w-16" },
  { fondo: "bg-crema-claro", Ilus: Queso, texto: "La tabla", clase: "w-20" },
  { fondo: "papel-burdeos", Ilus: Copa, texto: "Tinto joven", clase: "w-12" },
];

export default function Instagram() {
  return (
    <section id="instagram" className="scroll-mt-14 papel-oliva py-16 md:py-24 overflow-hidden">
      <div className="max-w-5xl mx-auto px-5 md:grid md:grid-cols-[1fr_1.2fr] md:gap-12 md:items-center">
        <Aparecer>
          <p className="font-mano text-2xl text-mostaza">síguenos</p>
          <h2 className="titulo text-5xl md:text-6xl">Lo que se cuece en el Rincón</h2>

          {/* Mini-perfil con la bio real */}
          <a
            href={NEGOCIO.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex items-center gap-3 rounded-2xl bg-crema text-tinta p-3 border-2 border-tinta/80 shadow-[4px_4px_0_#2b1d16] active:translate-y-0.5 transition"
          >
            <span className="w-14 h-14 shrink-0 rounded-full p-[3px] bg-[conic-gradient(#c8962e,#3d4220,#5b6331,#c8962e)]">
              <span className="w-full h-full rounded-full bg-crema grid place-items-center titulo text-burdeos text-lg">RE</span>
            </span>
            <span className="min-w-0">
              <span className="block font-bold text-[15px] truncate">@{NEGOCIO.instagram.usuario}</span>
              <span className="block text-[13px] text-tinta/70 leading-snug">
                🧀 El Rincón de Ellas 🍷 Abacería · Desayunos · Tapas
              </span>
            </span>
          </a>

          <a
            href={NEGOCIO.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="boton mt-5 w-full sm:w-auto bg-crema text-oliva-oscuro shadow-[0_3px_0_#3d4220] hover:bg-crema-claro"
          >
            <IconoInstagram /> Síguenos en Instagram
          </a>
        </Aparecer>

        <div className="mt-10 md:mt-0 grid grid-cols-3 gap-2.5">
          {TILES.map(({ fondo, Ilus, texto, clase }, i) => (
            <Aparecer key={i} delay={i * 0.06} y={16}>
              <a
                href={NEGOCIO.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${fondo} aspect-square rounded-xl border-2 border-tinta/80 grid place-items-center relative overflow-hidden group`}
                style={{ transform: `rotate(${[-2, 1.5, -1, 2, -1.5, 1][i]}deg)` }}
              >
                <Ilus className={`${clase} group-hover:scale-110 transition`} />
                <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-crema/95 px-2 pt-0.5 font-mano text-[15px] leading-tight text-tinta">
                  {texto}
                </span>
              </a>
            </Aparecer>
          ))}
        </div>
      </div>
    </section>
  );
}
