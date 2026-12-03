// Datos del negocio en un solo lugar: contacto, dirección y lo que falta confirmar.
// Lo que diga "[PENDIENTE]" aparece así en la página hasta que el cliente lo confirme.

export const PENDIENTE = "[PENDIENTE]";

export const NEGOCIO = {
  whatsapp: "573229032759",
  whatsappVisible: "+57 322 903 2759",
  instagram: "https://www.instagram.com/quekes_/",
  instagramVisible: "@quekes_",
  resenas: "https://search.google.com/local/reviews?placeid=ChIJMeXRPAADMI4Rc47iASAnvlg",
  direccion: "Cra. 9 #18 Norte-327, Popayán, Cauca",
  comoLlegar: "https://www.google.com/maps/dir/?api=1&destination=QUEKES%2C+Cra.+9+%2318+Norte-327%2C+Popay%C3%A1n%2C+Cauca",
  mapaEmbebido: "https://www.google.com/maps?q=Cra.+9+%2318+Norte-327,+Popay%C3%A1n,+Cauca&output=embed",
  rating: "4,9",
  // Confirmados por el usuario el 2026-12-02 (fuente: OlaClick /info).
  horario: "Lunes a sábado de 8:15 a 11:00 a. m. y de 2:30 a 7:00 p. m.; domingo de 2:30 a 7:00 p. m.",
  domicilio: "Sí, en casi todo Popayán, y también para llevar. Si estás fuera de la zona, escríbenos.",
  // Sin confirmar: no inventar.
  pagos: PENDIENTE,
  anticipacionSorpresas: PENDIENTE,
};

/** Enlace de WhatsApp con el mensaje ya escrito. */
export const whatsapp = (mensaje: string) => `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(mensaje)}`;

/** Mensajes prellenados, escritos como los diría el cliente (decidido 2026-11-27: con emojis).
 *  Ejemplo: "¡Hola, QUEKES! 👋 Quiero pedir: / 🥞 1 Queke Cream · Personal / 💰 Total: $23.000 / Mi nombre es: …" */
export const mensajePedido = (lineas: string[]) =>
  ["¡Hola, QUEKES! 👋 Quiero pedir:", "", ...lineas, "", "Mi nombre es: ", "¿Lo recojo en el local o me lo envían?: ", "¿Para qué hora?: "].join("\n");

export const MENSAJE_GENERAL = mensajePedido(["🥞 "]);

export const mensajeSorpresa = (opcion = "") =>
  [
    "¡Hola, QUEKES! 🎁 Quiero agendar una sorpresa:",
    "",
    `🎈 ${opcion}`,
    "📅 Fecha y hora de entrega: ",
    "📍 Para quién y a qué dirección: ",
    "💌 Mensaje para la tarjeta: ",
    "",
    "Mi nombre es: ",
  ].join("\n");
