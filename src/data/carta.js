// ─────────────────────────────────────────────────────────────
//  CARTA · ⚠️ DE EJEMPLO — sustituir por la carta real
//
//  Cada categoría:
//    id        → identificador sin espacios (se usa en las pestañas)
//    nombre    → título visible
//    nota      → línea pequeña bajo el título (opcional)
//    items     → platos
//
//  Cada plato:
//    nombre    → obligatorio
//    desc      → descripción corta (opcional)
//    precio    → número, p. ej. 2.5  (si solo hay un precio)
//    precios   → [{ etiqueta: "Media", precio: 1.8 }, ...]  (si hay varios formatos)
//    casa      → true para marcarlo como "de la casa" (opcional)
// ─────────────────────────────────────────────────────────────

export const CARTA = [
  {
    id: "desayunos",
    nombre: "Desayunos",
    nota: "Hasta las 12:30 · Pan de mollete o de pueblo",
    items: [
      {
        nombre: "Tostada de aceite y tomate",
        desc: "AOVE de la Sierra Sur y tomate rallado del día.",
        precios: [{ etiqueta: "Media", precio: 1.8 }, { etiqueta: "Entera", precio: 2.5 }],
      },
      {
        nombre: "Tostada de jamón ibérico",
        desc: "Con tomate y un hilo de aceite.",
        precios: [{ etiqueta: "Media", precio: 3.2 }, { etiqueta: "Entera", precio: 4.8 }],
        casa: true,
      },
      {
        nombre: "Mollete de manteca colorá",
        desc: "Con su carne, como manda la tradición.",
        precios: [{ etiqueta: "Media", precio: 2.0 }, { etiqueta: "Entero", precio: 2.8 }],
      },
      {
        nombre: "Mollete de zurrapa de lomo",
        precios: [{ etiqueta: "Media", precio: 2.2 }, { etiqueta: "Entero", precio: 3.0 }],
      },
      {
        nombre: "Tostada de queso fresco y miel",
        desc: "Queso de cabra fresco y miel de romero.",
        precios: [{ etiqueta: "Media", precio: 2.4 }, { etiqueta: "Entera", precio: 3.4 }],
      },
      { nombre: "Café (solo, cortado o con leche)", precio: 1.4 },
      { nombre: "Zumo de naranja natural", precio: 2.5 },
      {
        nombre: "Desayuno de Ellas",
        desc: "Café + media tostada a elegir + zumo de naranja.",
        precio: 4.5,
        casa: true,
      },
    ],
  },
  {
    id: "tapas",
    nombre: "Tapas",
    nota: "Pregunta por el guiso del día",
    items: [
      {
        nombre: "Salmorejo cordobés",
        desc: "Con huevo duro y virutas de jamón.",
        precios: [{ etiqueta: "Tapa", precio: 3.0 }, { etiqueta: "Ración", precio: 8.0 }],
      },
      {
        nombre: "Ensaladilla de la casa",
        precios: [{ etiqueta: "Tapa", precio: 3.0 }, { etiqueta: "Ración", precio: 8.5 }],
        casa: true,
      },
      {
        nombre: "Espinacas con garbanzos",
        desc: "Con su comino y su pan frito.",
        precios: [{ etiqueta: "Tapa", precio: 3.2 }, { etiqueta: "Ración", precio: 9.0 }],
      },
      {
        nombre: "Carrillada al Pedro Ximénez",
        desc: "Guisada a fuego lento.",
        precios: [{ etiqueta: "Tapa", precio: 3.8 }, { etiqueta: "Ración", precio: 11.0 }],
        casa: true,
      },
      {
        nombre: "Montadito de pringá",
        desc: "La del puchero de la casa.",
        precio: 2.8,
      },
      {
        nombre: "Montadito de lomo en manteca",
        precio: 2.8,
      },
      {
        nombre: "Chicharrones de Cádiz",
        desc: "Con limón, sal y comino.",
        precios: [{ etiqueta: "Tapa", precio: 3.5 }, { etiqueta: "Ración", precio: 9.5 }],
      },
      {
        nombre: "Papas aliñás",
        precios: [{ etiqueta: "Tapa", precio: 2.8 }, { etiqueta: "Ración", precio: 7.5 }],
      },
    ],
  },
  {
    id: "quesos",
    nombre: "Quesos y chacinas",
    nota: "Cortados al momento en el mostrador",
    items: [
      {
        nombre: "Jamón ibérico de bellota",
        desc: "Cortado a cuchillo.",
        precios: [{ etiqueta: "Media", precio: 12.0 }, { etiqueta: "Ración", precio: 21.0 }],
      },
      {
        nombre: "Caña de lomo ibérico",
        precios: [{ etiqueta: "Media", precio: 8.0 }, { etiqueta: "Ración", precio: 14.0 }],
      },
      {
        nombre: "Salchichón y chorizo ibérico",
        precios: [{ etiqueta: "Media", precio: 6.5 }, { etiqueta: "Ración", precio: 11.0 }],
      },
      {
        nombre: "Queso payoyo curado",
        desc: "De cabra, de la Sierra de Grazalema.",
        precios: [{ etiqueta: "Media", precio: 7.5 }, { etiqueta: "Ración", precio: 13.0 }],
      },
      {
        nombre: "Queso de oveja en aceite",
        precios: [{ etiqueta: "Media", precio: 7.0 }, { etiqueta: "Ración", precio: 12.0 }],
      },
      {
        nombre: "Queso de cabra al romero",
        precios: [{ etiqueta: "Media", precio: 6.5 }, { etiqueta: "Ración", precio: 11.5 }],
      },
      {
        nombre: "Tabla de Ellas",
        desc: "Tres quesos, tres chacinas, picos y regañás. Para compartir.",
        precio: 19.0,
        casa: true,
      },
    ],
  },
  {
    id: "vinos",
    nombre: "Vinos",
    nota: "Por copa · También por botella, pregúntanos",
    items: [
      { nombre: "Manzanilla", desc: "Sanlúcar de Barrameda.", precio: 2.5 },
      { nombre: "Fino", desc: "Jerez.", precio: 2.5 },
      { nombre: "Oloroso", desc: "Jerez.", precio: 3.0 },
      { nombre: "Blanco verdejo", desc: "D.O. Rueda.", precio: 2.8 },
      { nombre: "Tinto joven", desc: "Sierra de Sevilla.", precio: 2.8, casa: true },
      { nombre: "Tinto crianza", desc: "D.O.Ca. Rioja.", precio: 3.2 },
      { nombre: "Tinto roble", desc: "D.O. Ribera del Duero.", precio: 3.2 },
      { nombre: "Vermut de grifo", desc: "Con su naranja y su aceituna.", precio: 2.8 },
      { nombre: "Pedro Ximénez", desc: "Para el postre.", precio: 3.0 },
    ],
  },
];
