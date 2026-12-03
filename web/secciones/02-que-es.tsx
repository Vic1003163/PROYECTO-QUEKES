"use client";
// Sección 2 · Qué es un queke (2026-11-30): el video de las mascotas va fijo detrás (components/tramo-liquido.tsx, que envuelve
// esta sección y la 03). Aquí solo el texto, fijo en el tercio izquierdo y abajo (debajo de las mascotas) mientras se baja: una a una se nombran las partes del bowl,
// una por mascota. El cierre ("Este es el Queke Cream, el más pedido.") sale al final del tramo, cuando el bowl se arma.
// En computador, una sombra suave solo abajo deja leer el texto cuando las mascotas se derriten detrás.
// Con "reducir movimiento" no se fija: se ven todas las partes de una vez.

import { useReducir } from "@/lib/usar-reducir";
import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { DiaTextReveal } from "@/components/ui/dia-text-reveal";
import { TEXTOS } from "@/contenido/textos";

const T = TEXTOS.queEs;
const dos = (n: number) => String(n).padStart(2, "0");
// Avance del scroll (0 a 1) donde entra cada parte.
const ENTRA = [0.12, 0.34, 0.56, 0.78];

export function QueEs() {
  const reduce = useReducir();
  const seccion = useRef<HTMLElement>(null);
  const [paso, setPaso] = useState(0);
  const { scrollYProgress } = useScroll({ target: seccion, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => setPaso(ENTRA.filter((e) => p >= e).length));
  const visto = reduce ? T.partes.length : paso;

  return (
    <section id="que-es" ref={seccion} aria-labelledby="que-es-titulo" className="relative" style={{ height: reduce ? "auto" : "220svh" }}>
      <div className={`${reduce ? "py-20" : "sticky top-0 h-svh"} flex flex-col px-5 max-sm:pt-[calc(4rem+75vw+1.5rem)] sm:justify-end sm:bg-gradient-to-t sm:from-[#1e130d]/85 sm:via-[#1e130d]/35 sm:via-30% sm:to-transparent sm:to-55% sm:pb-[10svh] sm:pl-[5vw]`}>
        <div className="sm:max-w-[28vw]">
          <h2 id="que-es-titulo" className="titulo-seccion">
            <DiaTextReveal text={T.titulo} textColor="var(--color-crema)" />
          </h2>

          {/* Contador y barra que se llena al bajar. */}
          {!reduce && (
            <div aria-hidden className="mt-4 flex items-center gap-3 sm:mt-6">
              <span className="font-maquina text-[1rem] tracking-[0.16em] tabular-nums">
                <b className="text-[#ee6a24]">{dos(Math.max(visto, 1))}</b> / {dos(T.partes.length)}
              </span>
              <span className="h-1 flex-1 overflow-hidden rounded-full bg-crema/15">
                <span className="block h-full rounded-full bg-accion transition-[width] duration-600" style={{ width: `${(visto / T.partes.length) * 100}%` }} />
              </span>
            </div>
          )}

          <ol className="mt-3 space-y-1 max-sm:h-[8.5rem] max-sm:overflow-hidden sm:mt-6 sm:space-y-3">
            {T.partes.map((parte, i) => {
              const activa = visto === i + 1 || (reduce ?? false);
              const vista = visto > i;
              return (
                <li key={parte.nombre} className={`flex gap-3 transition-opacity duration-600 ${vista ? "opacity-100" : "opacity-40"} ${activa ? "" : "max-sm:hidden"}`}>
                  <span className="pt-1 font-maquina text-[0.8rem] tracking-[0.16em] text-accion max-sm:hidden">{dos(i + 1)}</span>
                  <span>
                    <span className="block font-display text-[2.5rem] leading-none sm:text-[1.6rem]">{parte.nombre}</span>
                    <span className={`mt-1 block text-[1.2rem] leading-snug text-crema/75 sm:mt-0 sm:text-[0.98rem] ${activa ? "" : "sm:hidden"}`}>{parte.texto}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
