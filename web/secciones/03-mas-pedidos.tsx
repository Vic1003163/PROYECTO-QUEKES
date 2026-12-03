"use client";
// Sección 3 · Los más pedidos: las 5 fotos colgadas de un tendedero (carrusel de polaroids).
// La del medio es la elegida; el botón de abajo abre su ficha con tamaños, precios y el pedido por WhatsApp.
// Desde el 2026-11-30 va sobre el video de las mascotas (fondo transparente, textos en crema; ver components/tramo-liquido.tsx).

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Hand } from "lucide-react";
import { Drawer, DrawerContent } from "@/components/ui/drawer";
import { useReducir } from "@/lib/usar-reducir";
import PolaroidLineCarousel from "@/components/ui/polaroid-line-carousel";
import { DiaTextReveal } from "@/components/ui/dia-text-reveal";
import { GALERIA } from "@/contenido/galeria";
import { cop } from "@/contenido/menu";
import { Ficha } from "@/components/galeria/ficha";
import { TendederoVivo } from "@/components/galeria/tendedero-vivo";

const piezas = GALERIA.piezas;
const desde = (i: number) => cop(Math.min(...piezas[i].opciones.map((o) => o.precio)));
const sinCambios = () => () => {};
const CELULAR = "(max-width: 639px)";
const suscribirCelular = (aviso: () => void) => {
  const mq = window.matchMedia(CELULAR);
  mq.addEventListener("change", aviso);
  return () => mq.removeEventListener("change", aviso);
};
const FOTOS = piezas.map((p) => ({ image: p.foto, title: p.nombre, caption: p.lleva, alt: p.nombre }));

export function MasPedidos() {
  const [activa, setActiva] = useState(0);
  const [abierta, setAbierta] = useState<number | null>(null);
  // La última ficha abierta se queda dibujada mientras la hoja o la caja se cierran (si no, se iría vacía).
  const [ultima, setUltima] = useState(0);
  // Desde dónde sale la ficha en computador: el centro de la polaroid tocada, medido desde el centro de la pantalla.
  const [origen, setOrigen] = useState({ x: 0, y: 0 });
  const celular = useSyncExternalStore(suscribirCelular, () => window.matchMedia(CELULAR).matches, () => false);
  const reduce = useReducir();
  // Un protagonista a la vez: primero barre el título (~1,4 s) y después el tendedero empieza a avanzar solo.
  const seccion = useRef<HTMLElement>(null);
  const enVista = useInView(seccion, { once: true, margin: "0px 0px -33% 0px" });
  const [avanza, setAvanza] = useState(false);
  // En cuanto la persona toca el tendedero (arrastre, flecha o teclado), deja de avanzar solo para siempre.
  const [tocado, setTocado] = useState(false);
  useEffect(() => {
    if (!enVista) return;
    const t = setTimeout(() => setAvanza(true), 1400);
    return () => clearTimeout(t);
  }, [enVista]);
  const cerrar = useCallback(() => setAbierta(null), []);
  const abrir = useCallback((i: number) => {
    const r = seccion.current?.querySelector(`[data-i="${i}"]`)?.getBoundingClientRect();
    if (r) setOrigen({ x: r.left + r.width / 2 - window.innerWidth / 2, y: r.top + r.height / 2 - window.innerHeight / 2 });
    setUltima(i);
    setAbierta(i);
  }, []);
  const montado = useSyncExternalStore(sinCambios, () => true, () => false); // document.body solo existe en el navegador

  // Con la ficha abierta la página no se mueve; Esc la cierra. El resto queda inerte (ni clic ni tabulador),
  // el foco entra a la ficha y, al cerrar, vuelve a lo que estaba enfocado (la polaroid).
  useEffect(() => {
    if (abierta === null || celular) return;
    const antes = document.activeElement as HTMLElement | null;
    const modal = document.querySelector<HTMLElement>("[data-modal-ficha]");
    const fuera = [...document.body.children].filter((el): el is HTMLElement => el !== modal && el instanceof HTMLElement && !el.inert);
    fuera.forEach((el) => (el.inert = true));
    modal?.querySelector<HTMLElement>("button")?.focus();
    const html = document.documentElement;
    html.style.overflow = "hidden";
    html.dataset.ficha = "";
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && cerrar();
    window.addEventListener("keydown", tecla);
    return () => {
      fuera.forEach((el) => (el.inert = false));
      antes?.focus();
      html.style.overflow = "";
      delete html.dataset.ficha;
      window.removeEventListener("keydown", tecla);
    };
  }, [abierta, cerrar, celular]);

  return (
    <section ref={seccion} id="mas-pedidos" aria-labelledby="mas-pedidos-titulo" className="revelar scroll-mt-14 [--alto-tendedero:490px] sm:[--alto-tendedero:min(62svh,560px)] py-20 text-crema sm:py-28">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-5">
        <div>
          <h2 id="mas-pedidos-titulo" className="titulo-seccion">
            <DiaTextReveal text={GALERIA.titulo} textColor="var(--color-crema)" />
          </h2>
        </div>
        <a href={GALERIA.enlace.href} className="mb-2 font-semibold text-accion hover:underline">
          {GALERIA.enlace.texto} →
        </a>
      </div>

      <TendederoVivo
        onTocar={() => setTocado(true)}
      >
        <PolaroidLineCarousel
          slides={FOTOS}
          onChange={setActiva}
          onAbrir={abrir}
          autoplay={avanza && !tocado ? 4500 : 0}
          height="var(--alto-tendedero)"
          cardWidth={340}
          anchoCelular={0.58}
          background="transparent"
          ink="var(--crema)"
          cuerda={0.06}
          string="#b4844d"
          ariaLabel={GALERIA.titulo}
          labels={{ previous: "Producto anterior", next: "Producto siguiente", status: (i, n, t) => `Producto ${i} de ${n}${t ? `: ${t}` : ""}` }}
        />
      </TendederoVivo>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 px-[clamp(16px,4vw,56px)]">
        <p className="font-display text-[2rem] leading-none text-crema tabular-nums">
          <span className="mr-1.5 align-middle font-sans text-base text-crema/70">desde</span>
          {desde(activa)}
        </p>
        <p className="inline-flex items-center gap-2 text-[1rem] font-semibold text-accion">
          <Hand className="size-5" aria-hidden /> {GALERIA.toca}
        </p>
      </div>

      {/* Celular: hoja que sube desde abajo y se cierra arrastrándola (o lanzándola) hacia abajo, como el carrito. */}
      {celular ? (
        <Drawer open={abierta !== null} onOpenChange={(v) => !v && cerrar()} showSwipeHandle>
          <DrawerContent aria-labelledby={`ficha-${piezas[ultima].id}`} className="mx-auto max-w-xl bg-crema text-chocolate">
            <div className="flex min-h-0 flex-1 flex-col px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <Ficha pieza={piezas[ultima]} onCerrar={cerrar} conFoto className="flex-1" />
            </div>
          </DrawerContent>
        </Drawer>
      ) : (
        /* Computador: la ficha crece desde la polaroid tocada y vuelve a ella al cerrar. Portal en <body> para dejar inerte lo demás. */
        montado &&
        createPortal(
          <AnimatePresence>
            {abierta !== null && (
              <motion.div
                key="modal"
                data-modal-ficha=""
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-chocolate/45 p-6"
                onClick={(e) => e.target === e.currentTarget && cerrar()}
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby={`ficha-${piezas[abierta].id}`}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.3, ...origen }}
                  animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.3, ...origen }}
                  transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                  className="flex max-h-[94svh] w-full max-w-lg flex-col overflow-hidden rounded-[28px] bg-crema p-6"
                >
                  <Ficha pieza={piezas[abierta]} onCerrar={cerrar} conFoto />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )
      )}
    </section>
  );
}
