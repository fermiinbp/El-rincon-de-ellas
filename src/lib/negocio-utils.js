import { NEGOCIO, HORARIO } from "../data/negocio.js";

export const direccionCompleta = () => {
  const d = NEGOCIO.direccion;
  return `${d.calle}, ${d.barrio}, ${d.cp} ${d.ciudad}`;
};

export const urlMaps = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${NEGOCIO.nombre}, ${direccionCompleta()}`
  )}`;

export const urlMapsEmbed = () =>
  `https://www.google.com/maps?q=${encodeURIComponent(
    `${NEGOCIO.nombre}, ${direccionCompleta()}`
  )}&output=embed`;

export const urlWhatsApp = () =>
  `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(NEGOCIO.mensajeWhatsApp)}`;

export const urlTelefono = () => `tel:${NEGOCIO.telefono.replace(/\s/g, "")}`;

export const formatoPrecio = (n) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

const aMinutos = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

// Devuelve { abierto, texto } según la hora local del visitante.
export function estadoAhora(fecha = new Date()) {
  const dia = fecha.getDay();
  const min = fecha.getHours() * 60 + fecha.getMinutes();
  const hoy = HORARIO.find((h) => h.dias.includes(dia));
  const tramos = hoy?.tramos ?? [];

  for (const [ini, fin] of tramos) {
    if (min >= aMinutos(ini) && min < aMinutos(fin)) {
      return { abierto: true, texto: `Abierto ahora · hasta las ${fin === "24:00" ? "00:00" : fin}` };
    }
  }
  const siguiente = tramos.find(([ini]) => aMinutos(ini) > min);
  if (siguiente) return { abierto: false, texto: `Cerrado · abrimos a las ${siguiente[0]}` };
  return { abierto: false, texto: "Cerrado ahora" };
}

export const diaDeHoy = () => new Date().getDay();

const DIAS_SCHEMA = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// JSON-LD para SEO (lo inyecta vite.config.js en index.html al compilar)
export function jsonLd() {
  const d = NEGOCIO.direccion;
  return {
    "@context": "https://schema.org",
    "@type": NEGOCIO.schemaType,
    name: NEGOCIO.nombre,
    description: NEGOCIO.descripcionSEO,
    url: NEGOCIO.url,
    image: NEGOCIO.url + "og-image.png",
    telephone: NEGOCIO.telefono,
    servesCuisine: ["Andaluza", "Tapas", "Desayunos"],
    priceRange: "€",
    address: {
      "@type": "PostalAddress",
      streetAddress: d.calle,
      addressLocality: d.ciudad,
      postalCode: d.cp,
      addressRegion: d.region,
      addressCountry: "ES",
    },
    openingHoursSpecification: HORARIO.flatMap((h) =>
      h.tramos.map(([opens, closes]) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.dias.map((n) => DIAS_SCHEMA[n]),
        opens,
        closes: closes === "24:00" ? "23:59" : closes,
      }))
    ),
    sameAs: [NEGOCIO.instagram.url],
  };
}
