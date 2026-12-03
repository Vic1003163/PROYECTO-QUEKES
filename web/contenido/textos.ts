// Textos de cada sección de la página (fuente: documentos/textos/TEXTOS-QUEKES.md).
// Para cambiar un titular o un párrafo se edita aquí, no en las secciones.

import { NEGOCIO, PENDIENTE } from "./negocio";

export const TEXTOS = {
  inicio: {
    titular: "Mini pancakes. Gran antojo.",
    acento: "En bowl, en Popayán.",
    pista: "Baja para ver caer los toppings",
    subtitulo: "Mini pancakes esponjosos con crema de la casa, fruta y chocolate. Para ti, para compartir o para sorprender a alguien.",
    rating: `${NEGOCIO.rating} en Google`,
    pedir: "Pedir por WhatsApp",
    verMenu: "Ver menú",
  },
  queEs: {
    titulo: "¿Qué es un queke?",
    // Partes del Queke Cream (video V6, mascotas que se vuelven líquido), solo lo que se ve en la foto y en su descripción oficial.
    // Van en el orden real del armado (plan 4b, 2026-11-29): crema, quekes, fruta y helado.
    // recortes: fotos de ingredientes sueltos que flotan junto al bowl (web/public/fotos/recortes/).
    // Mientras la foto no exista, se ve un marco vacío con el nombre, listo para pegarla.
    partes: [
      { nombre: "Crema de la casa", texto: "La base del bowl. Todo lo demás va encima.", recortes: [{ archivo: "recorte-crema.webp", nombre: "Crema de la casa" }] },
      { nombre: "Quekes", texto: "Mini pancakes abombados y esponjosos.", recortes: [{ archivo: "recorte-queke.webp", nombre: "Queke" }] },
      {
        nombre: "Fruta",
        texto: "Fresa y banano en rodajas.",
        recortes: [
          { archivo: "recorte-fresa.webp", nombre: "Fresa" },
          { archivo: "recorte-banano.webp", nombre: "Banano" },
        ],
      },
      {
        nombre: "Helado y chocolate",
        texto: "Helado cookies & cream, Oreo y salsa de chocolate.",
        recortes: [
          { archivo: "recorte-helado.webp", nombre: "Helado cookies & cream" },
          { archivo: "recorte-oreo.webp", nombre: "Oreo" },
        ],
      },
    ],
    cierre: "Este es el Queke Cream, el más pedido.",
  },
  sorpresas: {
    titular: "Sorprende a alguien con un desayuno que llega con globo",
    // Plan 4b (2026-11-29): el párrafo quedó en una línea; lo que incluye va en etiquetas.
    texto: "Nosotros armamos el detalle y tú pones el nombre.",
    incluye: ["jugo", "bolsita", "globo", "tarjeta"],
    boton: "Agenda tu sorpresa",
    nota: "Dinos la fecha, la hora y a quién va dirigida, y nosotros nos encargamos.",
  },
  local: {
    titular: "¿Para llevar? Mejor quédate y vívelo aquí.",
    tarjetas: [
      { titulo: "Adentro", texto: "Paredes blancas con mural, mostrador naranja y lámparas de campana." },
      { titulo: "Afuera", texto: "Mesas y sombrillas naranjas frente a la casona." },
    ],
  },
  // Va dentro de "Ven al local" desde el 2026-11-30 (secciones/06-local.tsx); la dirección y el horario solo salen aquí y en el footer.
  ubicacion: {
    titular: "Estamos en el norte de Popayán",
    comoLlegar: "Cómo llegar",
    referencia: PENDIENTE,
  },
  resenas: {
    titular: "Lo dicen quienes ya pidieron.", // la calificación sale aparte, en grande
    // Reseñas reales de Google, con nombre, texto y permiso.
    lista: [PENDIENTE, PENDIENTE, PENDIENTE],
    verTodas: "Ver todas las reseñas en Google",
  },
  preguntas: {
    titular: "Lo que más nos preguntan",
    lista: [
      // "¿Cómo pido?" va primero (plan 4b, 2026-11-29): es la duda que frena el pedido.
      { p: "¿Cómo pido?", r: "Elige en el menú, toca “Pedir” y se abre WhatsApp con tu pedido ya escrito. Solo lo envías." },
      { p: "¿Qué es un queke?", r: "Un mini pancake esponjoso. Lo servimos en bowl, sobre crema de la casa, con fruta, chocolate y lo que se te antoje." },
      { p: "¿Hacen domicilio?", r: NEGOCIO.domicilio },
      { p: "¿Cómo puedo pagar?", r: NEGOCIO.pagos },
      { p: "¿Con cuánta anticipación agendo una sorpresa?", r: NEGOCIO.anticipacionSorpresas },
      { p: "¿Cuál es el horario?", r: NEGOCIO.horario },
    ],
  },
  footer: {
    resumen: "Mini pancakes, fresas con crema, crepes y desayunos sorpresa en Popayán.",
    tagline: "Panquekes que despiertan sonrisas.",
    privacidad: `Aviso de privacidad ${PENDIENTE}`,
  },
  barra: "Pedir por WhatsApp",
};
