"use client";
// Sección 5 · Regalos y desayunos sorpresa: tarjetas grandes estilo galería (esquinas de 28px, sin sombra)
// sobre una franja de color suave. Se pasan de lado con el dedo o, en computador, con las flechas. Cada tarjeta agenda por WhatsApp.
// Con el mouse también se arrastran (2026-11-30); un arrastre no abre el "Agendar" que quede debajo.
// Computador (2026-11-30, regla 2/3): el título y lo que incluye quedan fijos en el tercio izquierdo; las tarjetas en los otros dos.

import { IconoWhatsapp } from "@/components/iconos/icono-whatsapp";
import Image from "next/image";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Entrada, retrasoLista } from "@/components/efectos/entrada";
import { DiaTextReveal } from "@/components/ui/dia-text-reveal";
import { TEXTOS } from "@/contenido/textos";
import { MENU, cop, imgUrl } from "@/contenido/menu";
import { mensajeSorpresa, whatsapp } from "@/contenido/negocio";

const T = TEXTOS.sorpresas;
/** Hasta dónde llegaría un lanzamiento a esta velocidad (px/s), con la fórmula de Apple (decaimiento 0,998). */
const proyectar = (v: number) => ((v / 1000) * 0.998) / (1 - 0.998);
console.assert(Math.round(proyectar(1000)) === 499 && proyectar(0) === 0, "sorpresas: proyectar");
const SORPRESAS = MENU.find((c) => c.id === "sorpresas")!.productos;
const tarjeta =
  "flex h-full w-[min(80vw,22rem)] flex-col overflow-hidden rounded-[28px] bg-crema";

export function Sorpresas() {
  const fila = useRef<HTMLUListElement>(null);
  // Cada clic corre una tarjeta (su ancho + el espacio entre tarjetas).
  const mover = (dir: number) => {
    const ul = fila.current;
    const li = ul?.querySelector("li");
    if (ul && li)
      ul.scrollBy({ left: dir * (li.offsetWidth + 20), behavior: "smooth" });
  };
  // Arrastre con el mouse (el dedo y el trackpad ya desplazan solos). Mientras se arrastra se apaga el "snap" para que siga al mouse.
  const arrastre = useRef<{ x: number; izq: number; movio: boolean; ultX: number; ultT: number; vel: number } | null>(null);
  const alBajar = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    arrastre.current = { x: e.clientX, izq: e.currentTarget.scrollLeft, movio: false, ultX: e.clientX, ultT: e.timeStamp, vel: 0 };
  };
  const alMover = (e: React.PointerEvent<HTMLUListElement>) => {
    const a = arrastre.current;
    if (!a) return;
    const dx = e.clientX - a.x;
    if (!a.movio && Math.abs(dx) < 5) return;
    if (!a.movio) {
      a.movio = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.style.scrollSnapType = "none";
    }
    e.currentTarget.scrollLeft = a.izq - dx;
    // Velocidad del mouse (px/s), suavizada, para lanzar las tarjetas al soltar.
    const dt = e.timeStamp - a.ultT;
    if (dt > 0) a.vel = 0.8 * ((e.clientX - a.ultX) / dt) * 1000 + 0.2 * a.vel;
    a.ultX = e.clientX;
    a.ultT = e.timeStamp;
  };
  const alSoltar = (e: React.PointerEvent<HTMLUListElement>) => {
    const ul = e.currentTarget;
    const a = arrastre.current;
    if (a?.movio) {
      // Al soltar, la fila sigue hacia donde iba el gesto (proyección de impulso de Apple, decaimiento 0,998)
      // y se detiene en la tarjeta más cercana a ese punto; después vuelve el snap.
      const quieto = e.timeStamp - a.ultT > 80; // si el mouse se detuvo antes de soltar, no hay lanzamiento
      const destino = ul.scrollLeft + (quieto ? 0 : proyectar(-a.vel));
      const lis = [...ul.children] as HTMLElement[];
      const base = lis[0]?.offsetLeft ?? 0;
      const max = ul.scrollWidth - ul.clientWidth;
      const izq = Math.min(max, lis.map((li) => li.offsetLeft - base).reduce((m, p) => (Math.abs(p - destino) < Math.abs(m - destino) ? p : m), 0));
      ul.scrollTo({ left: izq, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      // El snap vuelve solo al llegar: el "scrollend" que deja el propio arrastre llega antes y lo haría saltar a la tarjeta de al lado.
      const volverSnap = () => {
        if (Math.abs(ul.scrollLeft - izq) > 2) return;
        ul.style.scrollSnapType = "";
        ul.removeEventListener("scrollend", volverSnap);
      };
      ul.addEventListener("scrollend", volverSnap);
      setTimeout(() => {
        ul.style.scrollSnapType = "";
        ul.removeEventListener("scrollend", volverSnap);
      }, 1500); // por si nunca llega (Safari viejo no tiene scrollend)
      // El clic que sigue al arrastre no debe abrir WhatsApp.
      const bloquear = (c: MouseEvent) => c.preventDefault();
      ul.addEventListener("click", bloquear, { capture: true, once: true });
      setTimeout(() => ul.removeEventListener("click", bloquear, { capture: true })); // si no hubo clic, no queda puesto
    }
    arrastre.current = null;
  };
  const flecha =
    "grid size-12 place-items-center rounded-full border-2 border-chocolate/25 text-chocolate transition-colors hover:border-chocolate hover:bg-chocolate hover:text-crema";
  return (
    <section
      id="sorpresas"
      aria-labelledby="sorpresas-titulo"
      className="bg-muted/60 py-20 text-chocolate sm:py-28 lg:flex lg:items-start lg:pl-[5vw]"
    >
      <div className="mx-auto max-w-6xl px-5 lg:sticky lg:top-24 lg:w-1/3 lg:shrink-0 lg:px-0">
        <h2 id="sorpresas-titulo" className="titulo-seccion max-w-3xl">
          <DiaTextReveal text={T.titular} />
        </h2>
        <Entrada className="flex items-end justify-between gap-6 lg:flex-col lg:items-start">
          <div>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-chocolate-suave">
              {T.texto}
            </p>
            <ul aria-label="Cada desayuno incluye" className="mt-3 flex flex-wrap gap-2">
              {T.incluye.map((x) => (
                <li key={x} className="rounded-full bg-crema px-3.5 py-1 text-[0.95rem] font-semibold">
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden shrink-0 gap-3 sm:flex">
            <button
              type="button"
              onClick={() => mover(-1)}
              aria-label="Sorpresa anterior"
              className={flecha}
            >
              <ArrowLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => mover(1)}
              aria-label="Sorpresa siguiente"
              className={flecha}
            >
              <ArrowRight className="size-5" aria-hidden />
            </button>
          </div>
        </Entrada>
      </div>

      <ul
        ref={fila}
        onPointerDown={alBajar}
        onPointerMove={alMover}
        onPointerUp={alSoltar}
        onPointerCancel={alSoltar}
        onDragStart={(e) => e.preventDefault()}
        className="mt-12 flex cursor-grab snap-x select-none active:cursor-grabbing snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:scroll-px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] sm:px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] lg:mt-0 lg:min-w-0 lg:flex-1 lg:scroll-px-10 lg:px-10"
      >
        {SORPRESAS.map((p, i) => (
          <li key={p.id} className="shrink-0 snap-start">
            <Entrada retraso={retrasoLista(i)} sube={8} className={tarjeta}>
              <Image
                src={imgUrl(p.img!)}
                alt={p.nombre}
                width={720}
                height={540}
                sizes="22rem"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-7">
                <p className="font-display text-[1.6rem] leading-none">
                  {p.nombre}
                </p>
                <p className="mt-2 flex-1 text-[0.98rem] leading-snug text-chocolate-suave">
                  {p.desc}
                </p>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="font-display text-[1.6rem] leading-none tabular-nums">
                    {cop(p.precio)}
                  </span>
                  <a
                    href={whatsapp(
                      mensajeSorpresa(`${p.nombre} — ${cop(p.precio)}`),
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 neu-boton rounded-full px-4 text-[0.95rem] font-semibold"
                  >
                    <IconoWhatsapp className="size-[1.1rem]" /> Agendar
                  </a>
                </div>
              </div>
            </Entrada>
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-8 max-w-6xl px-5 lg:hidden">
        <a
          href={whatsapp(mensajeSorpresa())}
          target="_blank"
          rel="noopener noreferrer"
          className="neu-boton inline-flex min-h-12 items-center rounded-full px-5 font-semibold"
        >
          {T.boton} →
        </a>
        <p className="mt-1 text-[0.95rem] text-chocolate-suave">{T.nota}</p>
      </div>
    </section>
  );
}
