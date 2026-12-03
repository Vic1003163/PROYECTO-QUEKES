// Catálogo real (OlaClick, 2026-11-23). shortcut: datos locales, migrar a Supabase cuando exista el panel.

export type Tamano = "personal" | "compartir";

export type Producto = {
  id: string;
  nombre: string;
  desc: string;
  precio: number; // COP
  img?: string; // foto propia ("/fotos/carta/…") o uuid de assets.olaclick.app
  precioCompartir?: number;
  imgCompartir?: string;
  quekes?: number;
  opciones?: boolean; // requiere elegir salsa + premium + clásica
};

export type Categoria = { id: string; nombre: string; productos: Producto[] };

export const imgUrl = (img: string) =>
  img.startsWith("/") ? img : `https://assets.olaclick.app/companies/products/images/800/${img}.webp`;

export const cop = (n: number) => "$ " + n.toLocaleString("es-CO");

export const TAMANOS = {
  personal: "Personal · 7 quekes · 26 oz",
  compartir: "Para compartir · 12 quekes · 44 oz",
} as const;

export const MENU: Categoria[] = [
  {
    id: "quekes",
    nombre: "Quekes",
    productos: [
      { id: "tradicional", nombre: "Tradicional", desc: "El clásico: crema de la casa, fresa, banano y chocolate de avellanas.", precio: 19900, precioCompartir: 31000, img: "/fotos/carta/tradicional-personal.webp", imgCompartir: "/fotos/carta/tradicional-grande.webp" },
      { id: "frutal", nombre: "Frutal", desc: "Crema, fresa, banano, mango y kiwi, con chocolate de avellanas.", precio: 22000, precioCompartir: 34000, img: "/fotos/carta/frutal-personal.webp", imgCompartir: "/fotos/carta/frutal-grande.webp" },
      { id: "cream", nombre: "Cream", desc: "Crema, fresa y banano con helado, Oreo y salsa de chocolate.", precio: 23000, precioCompartir: 37000, img: "/fotos/carta/cream-personal.webp", imgCompartir: "/fotos/carta/cream-grande.webp" },
      { id: "krispy", nombre: "Krispy", desc: "Crema, fresa y durazno con masmelo derretido y Choco Krispis bañados en chocolate.", precio: 24900, precioCompartir: 42000, img: "/fotos/carta/krispy-personal.webp", imgCompartir: "/fotos/carta/krispy-grande.webp" },
      { id: "fit", nombre: "Fit", desc: "Yogurt griego, fresa, banano, granola, arándanos y almendras. La opción liviana.", precio: 26500, precioCompartir: 41000, img: "/fotos/carta/fit-personal.webp", imgCompartir: "/fotos/carta/fit-grande.webp" },
      { id: "salado", nombre: "Salado", desc: "Para los que no quieren dulce: huevos, ranchera, queso y un toque de sirope.", precio: 18900, precioCompartir: 32900, img: "/fotos/carta/salado-personal.webp", imgCompartir: "/fotos/carta/salado-grande.webp" },
    ],
  },
  {
    id: "fresas",
    nombre: "Fresas",
    productos: [
      { id: "fresas-crema", nombre: "Fresas con Crema", desc: "Fresas frescas con crema de la casa y mini quekes.", precio: 13000, quekes: 3, img: "95fb9356-9412-44b7-999f-d9711ba79c1a" },
      { id: "coquetas", nombre: "Fresas Coquetas", desc: "Fresas con crema de la casa, 3 quekes y un corazón coqueto. Armas tu vaso: 1 salsa, 1 adición premium y 1 clásica.", precio: 17000, quekes: 3, opciones: true, img: "/fotos/carta/fresas-coquetas-personal.webp" },
      { id: "coquetas-2", nombre: "Fresas Coquetas para 2", desc: "Lo mismo, en tamaño para dos: 3 quekes y un corazón coqueto.", precio: 21000, quekes: 3, opciones: true, img: "/fotos/carta/fresas-coquetas-para-2.webp" },
      // De temporada (agregado el 2026-12-02 con el sí del usuario; sigue publicado en OlaClick).
      { id: "san-valentin", nombre: "Especial San Valentín", desc: "Vaso de 12 oz con crema de la casa, fresa, mango, queso, 3 quekes de red velvet, helado, crema de avellanas, frambuesas cubiertas y una gomita de corazón.", precio: 18500, quekes: 3, img: "a6e6703f-0f84-4f46-973d-a4355e293aef" },
    ],
  },
  {
    id: "sorpresas",
    nombre: "Sorpresas",
    productos: [
      { id: "ds1", nombre: "Desayuno Sorpresa 1", desc: "Queke Salado, jugo de naranja, bolsita, globo con helio y tarjeta.", precio: 32500, img: "/fotos/carta/desayuno-sorpresa-1.webp" },
      { id: "ds2", nombre: "Desayuno Sorpresa 2", desc: "Queke Frutal, jugo de naranja, bolsita, globo con helio y tarjeta.", precio: 34500, img: "/fotos/p5.webp" },
      { id: "ds3", nombre: "Desayuno Sorpresa 3", desc: "Queke Salado y Queke Frutal para compartir, jugo, bolsita, globo y tarjeta.", precio: 57000, img: "/fotos/carta/desayuno-sorpresa-3.webp" },
      { id: "cajita", nombre: "Cajita Especial", desc: "Vaso de 16 oz con fresas con crema, 3 mini quekes, mango, queso, Nutella, mini flores y tarjeta.", precio: 35000, img: "5670f50d-3ef4-4b78-aecc-6f03896bf2ee" },
    ],
  },
  {
    id: "crepes",
    nombre: "Crepes y Ármalo",
    productos: [
      { id: "crepes", nombre: "Crepes", desc: "Crema de la casa, la fruta que elijas y chocolate de avellanas.", precio: 15000, img: "1e1f77b1-5352-4544-af05-167fcfdc290f" },
      { id: "armalo", nombre: "Ármalo tú mismo", desc: "Base con crema de la casa y le sumas las adiciones que quieras.", precio: 13000, precioCompartir: 20000, img: "4d663be5-d4bc-434a-87ca-7160befda183", imgCompartir: "a46fa2a5-8bcc-46da-aaaf-2e5c83f361a9" },
    ],
  },
  {
    id: "bebidas",
    nombre: "Bebidas",
    productos: [
      { id: "milo", nombre: "Milo", desc: "", precio: 9000, img: "4c7a5d35-f8af-422c-82f1-2d281af5d59e" },
      { id: "jugo", nombre: "Jugo de naranja", desc: "", precio: 8000, img: "7f4ce30a-73dc-4a63-96e9-67746da2ec6a" },
      { id: "chocolate", nombre: "Chocolate", desc: "", precio: 7500, img: "2bbc1c66-ea96-480c-90d8-2d11033d9c1e" },
      { id: "te-hatsu", nombre: "Té Hatsu", desc: "400 ml.", precio: 6500, img: "be93ea07-843b-4e96-a28e-a6e0d6db068a" },
      { id: "soda-hatsu", nombre: "Soda Hatsu", desc: "", precio: 4500, img: "94489b21-d45b-4324-99f4-1da09b3fccc1" },
      { id: "h2o", nombre: "H2O", desc: "", precio: 4000, img: "378c465f-ad97-49b9-a054-64cd30d40bbf" },
      { id: "bretana", nombre: "Bretaña", desc: "", precio: 4000, img: "2960bbef-9fef-4fdf-8335-96ccaad6644c" },
      { id: "agua-gas", nombre: "Agua con gas", desc: "600 ml.", precio: 3500, img: "9ff43330-aed7-4f30-bbb4-98045c730b09" },
      { id: "cafe", nombre: "Café americano", desc: "", precio: 3000, img: "88513b12-1093-4d1b-abde-dd8193ee9e55" },
      { id: "agua", nombre: "Agua", desc: "600 ml.", precio: 3000, img: "2d93e5b4-1e83-4ca7-98c7-4b775e9dd665" },
    ],
  },
];

export const OPCIONES_COQUETAS = {
  salsa: ["Avellanas", "Chocolate", "Lecherita"],
  premium: ["Queso", "Helado frutos del bosque", "Helado de brownie", "Helado vainilla chips", "Helado tres leches", "Fresa", "Arándanos", "Kiwi", "Kinder", "Biscolata", "Nutella", "Frambuesas cubiertas"],
  clasica: ["M&M", "Chokis", "Chips de chocolate", "Mango", "Banano", "Granola", "Oreo en trocitos", "Piazza", "Ositos", "Chocorramito", "Mini chips", "Chocmelos", "Quipitos"],
};

/** Grupos para ver las adiciones en la cuadrícula del Ármalo (solo el orden visual; los precios están en ADICIONES). */
export const GRUPOS_ADICIONES: { nombre: string; items: string[] }[] = [
  { nombre: "Frutas", items: ["Fresa", "Banano", "Mango", "Kiwi", "Arándanos", "Durazno en almíbar", "Frambuesas cubiertas"] },
  { nombre: "Helados, cremas y salsas", items: ["Helado", "Nutella", "Crema de avellanas", "Salsa de chocolate", "Leche condensada", "Sirope", "Yogurt griego"] },
  { nombre: "Dulces y crocantes", items: ["Oreo en trocitos", "M&M", "Kinder", "Biscolata", "Chokis", "Chips de chocolate", "Mini chips", "Chocorramito", "Chocmelos", "Ositos", "Piazza", "Quipitos", "Granola", "Almendras"] },
  { nombre: "Salado y extra", items: ["Queso", "Ranchera", "Quekes (7 und)"] },
];

export const ADICIONES: { precio: number; items: string[] }[] = [
  { precio: 6000, items: ["Yogurt griego"] },
  { precio: 5000, items: ["Frambuesas cubiertas", "Nutella", "Quekes (7 und)"] },
  { precio: 4000, items: ["Helado", "Crema de avellanas"] },
  { precio: 3500, items: ["Kinder", "Queso", "Ranchera", "Kiwi", "Fresa", "Durazno en almíbar"] },
  { precio: 3000, items: ["Arándanos", "Salsa de chocolate", "Biscolata"] },
  { precio: 2500, items: ["Chocorramito", "Chocmelos", "M&M", "Chokis", "Chips de chocolate", "Almendras", "Leche condensada", "Mango"] },
  { precio: 2000, items: ["Banano", "Mini chips", "Granola", "Sirope", "Oreo en trocitos"] },
  { precio: 1600, items: ["Ositos"] },
  { precio: 1500, items: ["Piazza", "Quipitos"] },
];

/** Precio de una adición por su nombre (0 si no existe). */
export const precioAdicion = (n: string) => ADICIONES.find((g) => g.items.includes(n))?.precio ?? 0;
