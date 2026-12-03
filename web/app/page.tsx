// La página: solo el ORDEN de las secciones del boceto aprobado (2026-11-26). Desde el 2026-11-30 son 9: "Local" y "Ubicación" van juntas.
// Cada sección vive en secciones/; los textos y datos en contenido/.

import { BarraPedido, BarraSuperior } from "@/components/pedido/barras";
import { CarritoProvider } from "@/components/pedido/carrito";
import { TramoLiquido } from "@/components/efectos/tramo-liquido";
import { Inicio } from "@/secciones/01-inicio";
import { QueEs } from "@/secciones/02-que-es";
import { MasPedidos } from "@/secciones/03-mas-pedidos";
import { Menu } from "@/secciones/04-menu";
import { Sorpresas } from "@/secciones/05-sorpresas";
import { Local } from "@/secciones/06-local";
import { Resenas } from "@/secciones/08-resenas";
import { Preguntas } from "@/secciones/09-preguntas";
import { Footer } from "@/secciones/10-footer";

export default function Home() {
  return (
    <CarritoProvider>
      {/* Fondo de toda la página: manchas de color de la marca desenfocadas + grano (globals.css → .fondo-vivo). */}
      <div aria-hidden className="fondo-vivo pointer-events-none fixed inset-0 -z-10" />
      <BarraSuperior />
      <main>
        <Inicio />
        {/* El video de las mascotas queda fijo detrás de la 02 y la 03 (components/tramo-liquido.tsx). */}
        <TramoLiquido>
          <QueEs />
          <MasPedidos />
        </TramoLiquido>
        <Menu />
        <Sorpresas />
        <Local />
        <Resenas />
        <Preguntas />
      </main>
      <Footer />
      <BarraPedido />
    </CarritoProvider>
  );
}
