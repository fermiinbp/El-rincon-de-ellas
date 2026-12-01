import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { NEGOCIO } from "../../data/negocio.js";
import { urlWhatsApp } from "../../lib/negocio-utils.js";
import useIrA from "../../lib/useIrA.js";
import { IconoInstagram, IconoWhatsApp } from "../ui/Iconos.jsx";

const ENLACES = [
  ["carta", "Carta"],
  ["nosotras", "Nosotras"],
  ["horario", "Horario"],
  ["instagram", "Instagram"],
];

export default function Navbar() {
  const irA = useIrA();
  const [conFondo, setConFondo] = useState(false);

  useEffect(() => {
    const onScroll = () => setConFondo(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        conFondo ? "bg-crema/90 backdrop-blur-md border-b-2 border-tinta/80" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 h-14 md:h-16">
        <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-baseline gap-1.5">
          <span className="titulo text-xl text-burdeos">El Rincón</span>
          <span className="font-mano text-xl text-oliva -translate-y-0.5">de Ellas</span>
        </Link>

        <ul className="hidden md:flex items-center gap-7 font-bold text-[15px]">
          {ENLACES.map(([id, txt]) => (
            <li key={id}>
              <button onClick={() => irA(id)} className="relative hover:text-burdeos transition after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-burdeos after:transition-all hover:after:w-full">
                {txt}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={NEGOCIO.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="w-10 h-10 grid place-items-center rounded-full border-2 border-tinta/80 hover:bg-tinta hover:text-crema transition"
          >
            <IconoInstagram />
          </a>
          <a
            href={urlWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="w-10 h-10 grid place-items-center rounded-full bg-oliva text-crema hover:bg-oliva-claro transition"
          >
            <IconoWhatsApp />
          </a>
        </div>
      </nav>
    </header>
  );
}
