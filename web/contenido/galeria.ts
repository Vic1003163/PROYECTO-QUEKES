// Contenido de "Los más pedidos" (carrusel de polaroids). Para cambiar productos, textos o precios
// se edita SOLO este archivo; la sección vive en secciones/03-mas-pedidos.tsx y la ficha en components/galeria/ficha.tsx.
// Precios: carta de OlaClick (documentos/negocio/ANALISIS-QUEKES.md §4). Textos: TEXTOS-QUEKES.md §3.

export type Opcion = { nombre: string; detalle: string; precio: number; /** Foto de esta opción (si no, la del producto). */ foto?: string };

export type Pieza = {
  id: string;
  nombre: string;
  /** Línea corta para la etiqueta debajo del cuadro. */
  lleva: string;
  /** Descripción completa para la ficha. */
  desc: string;
  foto: string;
  /** Color de fondo de la marca para este producto. */
  fondo: string;
  opciones: Opcion[];
  /** Líneas que se agregan al mensaje de WhatsApp para que el cliente las complete. */
  pedirTambien?: string[];
  /** "sorpresa" usa el mensaje para agendar. */
  tipo?: "sorpresa";
};

export const GALERIA = {
  titulo: "Los más pedidos",
  enlace: { texto: "Ver toda la carta", href: "#menu" },
  toca: "Toca la foto para verla en grande y elegir",

  piezas: [
    {
      id: "cream",
      nombre: "Queke Cream",
      lleva: "Helado, Oreo y salsa de chocolate",
      desc: "Helado, Oreo y salsa de chocolate sobre crema, fresa y banano. El que pide quien quiere un postre de verdad.",
      foto: "/fotos/carta/cream-personal.webp",
      fondo: "#fbb273",
      opciones: [
        { nombre: "Personal", detalle: "7 quekes · bowl 26 oz", precio: 23000 },
        { nombre: "Para compartir", detalle: "12 quekes · bowl 44 oz", precio: 37000, foto: "/fotos/carta/cream-grande.webp" },
      ],
    },
    {
      id: "krispy",
      nombre: "Queke Krispy",
      lleva: "Masmelo derretido y Choco Krispis",
      desc: "Masmelo derretido, durazno y Choco Krispis bañados en chocolate. Crujiente, dulce y difícil de compartir.",
      foto: "/fotos/carta/krispy-personal.webp",
      fondo: "#8cc2b4",
      opciones: [
        { nombre: "Personal", detalle: "7 quekes · bowl 26 oz", precio: 24900 },
        { nombre: "Para compartir", detalle: "12 quekes · bowl 44 oz", precio: 42000, foto: "/fotos/carta/krispy-grande.webp" },
      ],
    },
    {
      id: "frutal",
      nombre: "Queke Frutal",
      lleva: "Fresa, banano, mango y kiwi",
      desc: "Fresa, banano, mango y kiwi con chocolate de avellanas. Fresco y cargado de fruta.",
      foto: "/fotos/carta/frutal-personal.webp",
      fondo: "#e9a08a",
      opciones: [
        { nombre: "Personal", detalle: "7 quekes · bowl 26 oz", precio: 22000 },
        { nombre: "Para compartir", detalle: "12 quekes · bowl 44 oz", precio: 34000, foto: "/fotos/carta/frutal-grande.webp" },
      ],
    },
    {
      id: "coquetas",
      nombre: "Fresas Coquetas",
      lleva: "Salsa, premium y clásica a tu gusto",
      desc: "Fresas con crema de la casa, 3 quekes y un corazón coqueto. Tú eliges la salsa y los toppings.",
      foto: "/fotos/carta/fresas-coquetas-personal.webp",
      fondo: "#fef5e7",
      opciones: [
        { nombre: "Personales", detalle: "3 quekes", precio: 17000 },
        { nombre: "Para 2", detalle: "3 quekes", precio: 21000, foto: "/fotos/carta/fresas-coquetas-para-2.webp" },
      ],
      pedirTambien: ["Salsa (avellanas, chocolate o lecherita):", "Adición premium:", "Adición clásica:"],
    },
    {
      id: "sorpresa",
      nombre: "Desayuno Sorpresa",
      lleva: "Queke, jugo, bolsita, globo y tarjeta",
      desc: "Queke, jugo de naranja, bolsita, globo con helio y tarjeta. Llega listo para emocionar.",
      foto: "/fotos/p5.webp",
      fondo: "#fbb273",
      tipo: "sorpresa",
      opciones: [
        { nombre: "Sorpresa 1", detalle: "con Queke Salado", precio: 32500, foto: "/fotos/carta/desayuno-sorpresa-1.webp" },
        { nombre: "Sorpresa 2", detalle: "con Queke Frutal", precio: 34500 },
        { nombre: "Sorpresa 3", detalle: "Salado y Frutal, para compartir", precio: 57000, foto: "/fotos/carta/desayuno-sorpresa-3.webp" },
      ],
    },
  ] satisfies Pieza[] as Pieza[],
};
