import type { Metadata, Viewport } from "next";
import { Bagel_Fat_One, Caveat_Brush, Fredoka } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({ variable: "--font-fredoka", subsets: ["latin"] });
const bagel = Bagel_Fat_One({ variable: "--font-bagel", weight: "400", subsets: ["latin"] });
const caveat = Caveat_Brush({ variable: "--font-caveat", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "QUEKES | Mini pancakes y fresas con crema en Popayán",
  description:
    "Mini pancakes en bowl, fresas con crema, crepes y desayunos sorpresa en Popayán. Calificación 4.9 en Google. Pide por WhatsApp.",
};

// Sin maximum-scale: el zoom queda habilitado (OlaClick lo bloqueaba).
export const viewport: Viewport = { themeColor: "#fbb273" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className={`${fredoka.variable} ${bagel.variable} ${caveat.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
