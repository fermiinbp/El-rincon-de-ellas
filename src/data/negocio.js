// ─────────────────────────────────────────────────────────────
//  DATOS DEL NEGOCIO · El Rincón de Ellas
//  Todo lo que sale en la web (y en el SEO) bebe de este archivo.
//  Lo marcado con ⚠️ es de EJEMPLO: cambiar por el dato real.
// ─────────────────────────────────────────────────────────────

// Muestra una cinta discreta de "Boceto" arriba. Poner en false al publicar en serio.
export const MODO_MUESTRA = true;

export const NEGOCIO = {
  nombre: "El Rincón de Ellas",
  tipo: "Abacería",
  schemaType: "Restaurant",
  lema: "Quesos, chacinas y vinos de la tierra. Y el café, como en casa.",
  descripcionSEO:
    "Abacería en Bellavista (Sevilla) con desayunos, tapas, quesos, chacinas y vinos por copa. Un rincón de barrio llevado por mujeres.",

  direccion: {
    calle: "Urb. Nueva Bellavista 5",
    barrio: "Bellavista",
    ciudad: "Sevilla",
    cp: "41014",
    region: "Andalucía",
  },

  // ⚠️ Teléfono y WhatsApp de EJEMPLO
  telefono: "+34 600 000 000",
  whatsapp: "34600000000", // sin + ni espacios
  mensajeWhatsApp: "¡Hola! Os escribo desde la web de El Rincón de Ellas 🧀🍷",

  instagram: {
    usuario: "elrincondeellas_abaceria",
    url: "https://www.instagram.com/elrincondeellas_abaceria/",
  },

  google: { nota: 4.8 },

  // URL pública de la web (para SEO / Open Graph). Cambiar al publicar.
  url: "https://fermiinbp.github.io/el-rincon-de-ellas/",
};

// ⚠️ HORARIO DE EJEMPLO
// dias: 0 = domingo, 1 = lunes … 6 = sábado
// tramos: [["apertura", "cierre"], ...] en formato 24 h. Vacío = cerrado.
export const HORARIO = [
  { etiqueta: "Lunes", dias: [1], tramos: [] },
  { etiqueta: "Martes a viernes", dias: [2, 3, 4, 5], tramos: [["08:00", "16:00"], ["20:00", "23:30"]] },
  { etiqueta: "Sábado", dias: [6], tramos: [["09:00", "16:30"], ["20:00", "24:00"]] },
  { etiqueta: "Domingo", dias: [0], tramos: [["09:00", "16:30"]] },
];

// Texto de "Sobre nosotras". Cada string es un párrafo.
export const SOBRE_NOSOTRAS = {
  titulo: "Un rincón de barrio, hecho por nosotras",
  parrafos: [
    "El Rincón de Ellas nace de unas cuantas mujeres de Bellavista con una idea muy sencilla: abrir el sitio al que nos gustaría ir a nosotras. Un mostrador con buen queso, una chacina cortada con cariño y un vino servido sin prisas.",
    "Aquí se viene a desayunar antes del trabajo, a tapear al mediodía o a echar la tarde con una copa. Nos conocemos a casi todo el mundo por su nombre, y al que no, lo conoceremos pronto.",
    "Somos abacería de las de siempre: producto de la tierra, trato cercano y la puerta abierta para el barrio.",
  ],
  firma: "Las de El Rincón",
  valores: [
    { titulo: "Producto de aquí", texto: "Quesos y chacinas de Andalucía, elegidos uno a uno." },
    { titulo: "De barrio", texto: "Bellavista es nuestra casa, y la tuya también." },
    { titulo: "Sin prisas", texto: "Un desayuno, una tapa o una copa, a tu ritmo." },
  ],
};
