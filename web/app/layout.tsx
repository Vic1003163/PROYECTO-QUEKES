import type { Metadata, Viewport } from "next";
import { Bagel_Fat_One, Caveat_Brush, Fredoka } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({ variable: "--font-fredoka", subsets: ["latin"] });
// Letra de máquina de escribir para los textos pequeños de la galería.
const bagel = Bagel_Fat_One({ variable: "--font-bagel", weight: "400", subsets: ["latin"] });
const caveat = Caveat_Brush({ variable: "--font-caveat", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "QUEKES | Mini pancakes y fresas con crema en Popayán",
  description:
    "Mini pancakes en bowl, fresas con crema, crepes y desayunos sorpresa en Popayán. Calificación 4.9 en Google. Pide por WhatsApp.",
};

// Sin maximum-scale: el zoom queda habilitado (OlaClick lo bloqueaba).
// themeColor = el fondo oscuro de la portada (--noche), para que la barra del navegador empate con lo primero que se ve.
// viewportFit "cover": sin él, env(safe-area-inset-*) vale 0 y la barra de abajo queda pegada a la rayita del iPhone.
// interactiveWidget: en Android el teclado achica la página, y el botón de la hoja queda visible encima de él.
export const viewport: Viewport = { themeColor: "#1e130d", viewportFit: "cover", interactiveWidget: "resizes-content" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className={`${fredoka.variable} ${bagel.variable} ${caveat.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
