import { Link } from "react-router-dom";
import { NEGOCIO } from "../data/negocio.js";
import { direccionCompleta } from "../lib/negocio-utils.js";

// ⚠️ Rellenar titular y email reales antes de publicar en serio.
const TITULAR = "[NOMBRE DEL TITULAR / RAZÓN SOCIAL]";
const EMAIL = "[EMAIL DE CONTACTO]";

function Plantilla({ titulo, children }) {
  return (
    <section className="pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-5">
        <Link to="/" className="font-mano text-xl text-oliva hover:text-burdeos">← volver al Rincón</Link>
        <h1 className="titulo text-5xl text-burdeos mt-2">{titulo}</h1>
        <div className="prosa-legal mt-4">{children}</div>
      </div>
    </section>
  );
}

export function Privacidad() {
  return (
    <Plantilla titulo="Política de privacidad">
      <h2>Responsable</h2>
      <p>{TITULAR}, que gestiona {NEGOCIO.nombre}, con domicilio en {direccionCompleta()} y correo de contacto {EMAIL}.</p>
      <h2>Qué datos recogemos</h2>
      <p>Esta web no tiene formularios ni registro. Solo tratamos los datos que nos facilites voluntariamente si nos escribes por WhatsApp, Instagram o teléfono, y los datos técnicos de navegación necesarios para que la web funcione.</p>
      <h2>Para qué</h2>
      <p>Para atender tus consultas y reservas.</p>
      <h2>Legitimación</h2>
      <p>Tu consentimiento al contactar con nosotras.</p>
      <h2>Conservación</h2>
      <p>El tiempo necesario para atender tu consulta y mientras no solicites su supresión.</p>
      <h2>Destinatarios</h2>
      <p>No cedemos datos a terceros salvo obligación legal. WhatsApp, Instagram y Google Maps son servicios de terceros con sus propias políticas de privacidad.</p>
      <h2>Tus derechos</h2>
      <p>Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a {EMAIL}. También puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).</p>
    </Plantilla>
  );
}

export function Cookies() {
  return (
    <Plantilla titulo="Política de cookies">
      <h2>¿Qué son?</h2>
      <p>Pequeños archivos que se guardan en tu dispositivo al visitar una web.</p>
      <h2>Cuáles usamos</h2>
      <ul>
        <li><strong>Técnicas (necesarias):</strong> guardamos en tu navegador si has aceptado o rechazado las cookies, para no volver a preguntarte.</li>
        <li><strong>De terceros (opcionales):</strong> el mapa de Google Maps solo se carga si aceptas o si pulsas “Cargar mapa”. Google puede instalar sus propias cookies.</li>
      </ul>
      <p>No usamos cookies de analítica ni de publicidad.</p>
      <h2>Cómo gestionarlas</h2>
      <p>Puedes aceptarlas o rechazarlas desde el aviso de la web y borrarlas o bloquearlas en cualquier momento desde los ajustes de tu navegador.</p>
    </Plantilla>
  );
}

export function NoEncontrada() {
  return (
    <Plantilla titulo="Aquí no hay queso">
      <p>Esta página no existe. Vuelve al Rincón, que allí sí hay de todo.</p>
    </Plantilla>
  );
}
