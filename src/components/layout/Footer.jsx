import { Link } from "react-router-dom";
import { NEGOCIO } from "../../data/negocio.js";
import { direccionCompleta, urlTelefono } from "../../lib/negocio-utils.js";
import { FranjaAzulejo } from "../ui/Ilustraciones.jsx";

export default function Footer() {
  return (
    <footer className="bg-tinta text-crema pb-24 md:pb-0" style={{ backgroundImage: "var(--grano)" }}>
      <FranjaAzulejo alto={26} />
      <div className="max-w-6xl mx-auto px-5 pt-10 pb-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="titulo text-4xl text-crema">
              El Rincón <span className="font-mano font-normal text-mostaza">de Ellas</span>
            </p>
            <p className="mt-2 text-crema/70 text-[15px]">{NEGOCIO.tipo} · {direccionCompleta()}</p>
            <a href={urlTelefono()} className="mt-1 inline-block text-crema/70 text-[15px] hover:text-crema">
              {NEGOCIO.telefono}
            </a>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-bold">
            <li>
              <a href={NEGOCIO.instagram.url} target="_blank" rel="noopener noreferrer" className="hover:text-mostaza">
                @{NEGOCIO.instagram.usuario}
              </a>
            </li>
            <li><Link to="/carta" className="hover:text-mostaza">Carta</Link></li>
            <li><Link to="/privacidad" className="hover:text-mostaza">Privacidad</Link></li>
            <li><Link to="/cookies" className="hover:text-mostaza">Cookies</Link></li>
          </ul>
        </div>

        <div className="mt-8 pt-5 border-t border-crema/15 flex flex-col md:flex-row gap-2 md:justify-between text-center text-[13px] text-crema/60">
          <p>© {new Date().getFullYear()} {NEGOCIO.nombre}</p>
          <a
            href="https://www.linkedin.com/in/ferm%C3%ADn-barba-p%C3%A9rez-815219395/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-crema transition"
          >
            Desarrollado con pan, queso y vino por Fermín B.
          </a>
        </div>
      </div>
    </footer>
  );
}
