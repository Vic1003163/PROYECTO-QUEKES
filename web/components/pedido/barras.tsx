"use client";
// Barras fijas: arriba el logo y "Pedir"; abajo, solo en celular, el botón grande de WhatsApp.
// Con productos en el carrito, "Pedir" y la barra de abajo pasan a "Ver pedido (n) · $total" y abren el carrito.

import { IconoInstagram } from "@/components/iconos/icono-instagram";
import { IconoWhatsapp } from "@/components/iconos/icono-whatsapp";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { TEXTOS } from "@/contenido/textos";
import { cop } from "@/contenido/menu";
import { useCarrito } from "@/components/pedido/carrito";
import { MENSAJE_GENERAL, NEGOCIO, whatsapp } from "@/contenido/negocio";

export function BarraSuperior() {
  const { cantidad, setAbierto } = useCarrito();
  // Sobre la portada oscura la barra es transparente con letras crema; al bajar se vuelve crema.
  const [sobrePortada, setSobrePortada] = useState(true);
  // Safari de iPhone no aplica :active (el hundido de .neu-boton y .neu-tab) si la página no escucha los toques.
  useEffect(() => {
    const nada = () => {};
    document.addEventListener("touchstart", nada, { passive: true });
    return () => document.removeEventListener("touchstart", nada);
  }, []);
  useEffect(() => {
    const portada = document.getElementById("inicio-titulo")?.closest("section");
    if (!portada) {
      setSobrePortada(false);
      return;
    }
    // La portada termina en un fundido a crema (45 % de la pantalla + la barra de 56 px ≈ 52 %): la barra cambia cuando empieza el fundido.
    // El navegador avisa solo al cruzar esa línea; medir en cada scroll obligaba a recalcular la página y daba tirones en el celular.
    const io = new IntersectionObserver(([e]) => setSobrePortada(e.isIntersecting), { rootMargin: "-52% 0px 0px 0px" });
    io.observe(portada);
    return () => io.disconnect();
  }, []);
  const tinta = sobrePortada ? "text-crema" : "text-chocolate";
  return (
    <header
      id="barra-superior"
      data-fondo={sobrePortada ? "oscuro" : undefined}
      className={`fixed inset-x-0 top-0 z-40 flex h-[calc(3.5rem+env(safe-area-inset-top,0px))] items-center pt-[env(safe-area-inset-top,0px)] justify-between px-4 transition-colors duration-300 sm:px-6 ${sobrePortada ? "bg-transparent" : "bg-crema/85 backdrop-blur-md"}`}
    >
      <a href="#" aria-label="QUEKES, volver al inicio">
        <Image src="/fotos/wordmark.webp" alt="QUEKES" width={120} height={60} priority className="h-9 w-auto" />
      </a>
      <nav className={`flex items-center gap-3 text-[0.95rem] font-semibold transition-colors sm:gap-5 ${tinta}`}>
        <a href="#menu" className="hidden hover:text-accion sm:inline">
          Menú
        </a>
        <a href="#sorpresas" className="hidden hover:text-accion sm:inline">
          Sorpresas
        </a>
        <a href="#ubicacion" className="hidden hover:text-accion sm:inline">
          Ubicación
        </a>
        <a href={NEGOCIO.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Síguenos en Instagram ${NEGOCIO.instagramVisible}`} className="grid size-11 place-items-center rounded-full transition-colors hover:bg-chocolate/10 hover:text-accion">
          <IconoInstagram className="size-6" />
        </a>
        {cantidad > 0 ? (
          <button type="button" onClick={() => setAbierto(true)} className="neu-boton inline-flex items-center gap-1.5 rounded-full px-4 py-2">
            <ShoppingBag className="size-[1.1rem]" aria-hidden /> Pedido (<span key={cantidad} className="salto">{cantidad}</span>)
          </button>
        ) : (
          <a href={whatsapp(MENSAJE_GENERAL)} target="_blank" rel="noopener noreferrer" className="neu-boton inline-flex items-center gap-1.5 rounded-full px-4 py-2">
            <IconoWhatsapp className="size-[1.1rem]" /> Pedir
          </a>
        )}
      </nav>
    </header>
  );
}

export function BarraPedido() {
  const { cantidad, total, setAbierto } = useCarrito();
  const boton = "flex min-h-14 w-full items-center justify-center gap-2 neu-boton rounded-full font-semibold";
  return (
    <div id="barra-pedido" className="fixed inset-x-0 bottom-0 z-40 bg-gradient-to-t from-crema via-crema/80 to-transparent px-4 pt-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:hidden">
      {cantidad > 0 ? (
        <button type="button" onClick={() => setAbierto(true)} className={boton}>
          <ShoppingBag className="size-6" aria-hidden /> Ver pedido (<span key={cantidad} className="salto">{cantidad}</span>) · {cop(total)}
        </button>
      ) : (
        <a href={whatsapp(MENSAJE_GENERAL)} target="_blank" rel="noopener noreferrer" className={boton}>
          <IconoWhatsapp className="size-6" /> {TEXTOS.barra}
        </a>
      )}
    </div>
  );
}
