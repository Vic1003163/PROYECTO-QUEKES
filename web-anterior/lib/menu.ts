// Catálogo real (OlaClick, 2026-11-23). shortcut: datos locales, migrar a Supabase cuando exista el panel.

export type Tamano = "personal" | "compartir";

export type Producto = {
  id: string;
  nombre: string;
  desc: string;
  precio: number; // COP
  img?: string; // uuid en assets.olaclick.app
  precioCompartir?: number;
  imgCompartir?: string;
  quekes?: number;
  opciones?: boolean; // requiere elegir salsa + premium + clásica
};

export type Categoria = { id: string; nombre: string; productos: Producto[] };

export const imgUrl = (uuid: string) =>
  `https://assets.olaclick.app/companies/products/images/800/${uuid}.webp`;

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
      { id: "tradicional", nombre: "Tradicional", desc: "El clásico: crema de la casa, fresa, banano y chocolate de avellanas.", precio: 19900, precioCompartir: 31000, img: "3568fa98-27fc-4069-870c-966d180358de", imgCompartir: "71193aea-c7e2-48ae-a59e-2d28d0cb6847" },
      { id: "frutal", nombre: "Frutal", desc: "Crema, fresa, banano, mango y kiwi, con chocolate de avellanas.", precio: 22000, precioCompartir: 34000, img: "c2fdf617-05e2-43c8-a1e3-21b204b64d4a", imgCompartir: "395c6873-121e-4e7d-98fe-5fdefaea3be8" },
      { id: "cream", nombre: "Cream", desc: "Crema, fresa y banano con helado, Oreo y salsa de chocolate.", precio: 23000, precioCompartir: 37000, img: "70368295-104e-4790-b899-413a2a3a99e2", imgCompartir: "66eb8cd6-d724-42b7-b21a-b014271b7666" },
      { id: "krispy", nombre: "Krispy", desc: "Crema, fresa y durazno con masmelo derretido y Choco Krispis bañados en chocolate.", precio: 24900, precioCompartir: 42000, img: "de4e7d82-1f9f-4e53-b3c9-11062663ea52", imgCompartir: "290ed19c-54a2-4b29-8623-07daea085182" },
      { id: "fit", nombre: "Fit", desc: "Yogurt griego, fresa, banano, granola, arándanos y almendras. La opción liviana.", precio: 26500, precioCompartir: 41000, img: "c0627a6b-8d1c-4dcd-aa7e-d2a60c4a97b4", imgCompartir: "79dd5e56-781b-4c24-8c00-9f949a8d17d3" },
      { id: "salado", nombre: "Salado", desc: "Para los que no quieren dulce: huevos, ranchera, queso y un toque de sirope.", precio: 18900, precioCompartir: 32900, img: "bc4fd8d6-149d-4353-9215-8856ab19f993", imgCompartir: "b3ed0e24-30cc-4705-8544-807ec379b205" },
    ],
  },
  {
    id: "fresas",
    nombre: "Fresas",
    productos: [
      { id: "fresas-crema", nombre: "Fresas con Crema", desc: "Fresas frescas con crema de la casa y mini quekes.", precio: 13000, quekes: 3, img: "95fb9356-9412-44b7-999f-d9711ba79c1a" },
      { id: "coquetas", nombre: "Fresas Coquetas", desc: "Armas tu vaso: 1 salsa, 1 adición premium y 1 clásica.", precio: 17000, quekes: 3, opciones: true, img: "674c1f2e-5744-4a08-8a34-a93a20e1b66b" },
      { id: "coquetas-2", nombre: "Fresas Coquetas para 2", desc: "Lo mismo, en tamaño para dos.", precio: 21000, quekes: 4, opciones: true, img: "ae24efa8-c055-4bb6-9eed-4ac17cf5ae0b" },
    ],
  },
  {
    id: "sorpresas",
    nombre: "Sorpresas",
    productos: [
      { id: "ds1", nombre: "Desayuno Sorpresa 1", desc: "Queke Salado, jugo de naranja, bolsita, globo con helio y tarjeta.", precio: 32500, img: "43f434ff-8371-4374-ab61-740fd9be8c7e" },
      { id: "ds2", nombre: "Desayuno Sorpresa 2", desc: "Queke Frutal, jugo de naranja, bolsita, globo con helio y tarjeta.", precio: 34500, img: "e4c4ccc2-74f6-4652-9fd8-e233467c21d1" },
      { id: "ds3", nombre: "Desayuno Sorpresa 3", desc: "Queke Salado y Queke Frutal para compartir, jugo, bolsita, globo y tarjeta.", precio: 57000, img: "8ed41391-dd65-47c5-95d8-ac0d0d41d80b" },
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
      { id: "milo", nombre: "Milo", desc: "Caliente.", precio: 9000, img: "4c7a5d35-f8af-422c-82f1-2d281af5d59e" },
      { id: "jugo", nombre: "Jugo de naranja", desc: "Natural.", precio: 8000, img: "7f4ce30a-73dc-4a63-96e9-67746da2ec6a" },
      { id: "chocolate", nombre: "Chocolate", desc: "Caliente.", precio: 7500, img: "2bbc1c66-ea96-480c-90d8-2d11033d9c1e" },
      { id: "te-hatsu", nombre: "Té Hatsu", desc: "400 ml.", precio: 6500, img: "be93ea07-843b-4e96-a28e-a6e0d6db068a" },
      { id: "soda-hatsu", nombre: "Soda Hatsu", desc: "Fría.", precio: 4500, img: "94489b21-d45b-4324-99f4-1da09b3fccc1" },
      { id: "h2o", nombre: "H2O", desc: "Fría.", precio: 4000, img: "378c465f-ad97-49b9-a054-64cd30d40bbf" },
      { id: "bretana", nombre: "Bretaña", desc: "Fría.", precio: 4000, img: "2960bbef-9fef-4fdf-8335-96ccaad6644c" },
      { id: "agua-gas", nombre: "Agua con gas", desc: "600 ml.", precio: 3500, img: "9ff43330-aed7-4f30-bbb4-98045c730b09" },
      { id: "cafe", nombre: "Café americano", desc: "Caliente.", precio: 3000, img: "88513b12-1093-4d1b-abde-dd8193ee9e55" },
      { id: "agua", nombre: "Agua", desc: "600 ml.", precio: 3000, img: "2d93e5b4-1e83-4ca7-98c7-4b775e9dd665" },
    ],
  },
];

export const OPCIONES_COQUETAS = {
  salsa: ["Avellanas", "Chocolate", "Lecherita"],
  premium: ["Queso", "Helado frutos del bosque", "Helado de brownie", "Helado vainilla chips", "Helado tres leches", "Fresa", "Arándanos", "Kiwi", "Kinder", "Biscolata", "Nutella", "Frambuesas cubiertas"],
  clasica: ["M&M", "Chokis", "Chips de chocolate", "Mango", "Banano", "Granola", "Oreo en trocitos", "Piazza", "Ositos", "Chocorramito", "Mini chips", "Chocmelos", "Quipitos"],
};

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

export const NEGOCIO = {
  whatsapp: "573229032759",
  instagram: "https://www.instagram.com/quekes_/",
  resenas: "https://search.google.com/local/reviews?placeid=ChIJMeXRPAADMI4Rc47iASAnvlg",
  direccion: "Cra. 9 #18 Norte-327, Popayán, Cauca",
  rating: "4,9",
};
