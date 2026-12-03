"use client";
// "Wow" de 02 a 04 (2026-11-30): el video V6 queda fijo detrás de "¿Qué es un queke?" y "Los más pedidos" y avanza con el scroll.
// En la 02 corre el clip 1 (las mascotas saludan); detrás de las polaroids de la 03, más tenue, se derriten (clip 2);
// al final de la 03 el bowl se arma (clip 3) con "Este es el Queke Cream, el más pedido." y el oscuro se desvanece hasta dejar ver el fondo de La carta.
// Computador: el video cubre toda la pantalla, de borde a borde y sin viñeta. Celular: arriba, en 4:3 a todo el ancho, con fundido
// solo arriba y abajo (ahí el borde del video no siempre coincide con el fondo). Con "reducir movimiento": el bowl final, quieto.

import { useReducir } from "@/lib/usar-reducir";
import Image from "next/image";
import type { ReactNode } from "react";
import { useCallback, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useVideoConScroll } from "@/lib/video-con-scroll";
import { TEXTOS } from "@/contenido/textos";

export const FONDO_LIQUIDO = "#1e130d"; // el mismo del video, para que no se vean sus bordes
const FIN_CLIP1 = 4.7 / 14.4; // parte del video que corre mientras la 02 está fija
const TENUE = 0.3; // cuánto se oscurece el video detrás de las polaroids (0,3 = el video queda al 70 %)
const sube = (v: number, de: number, a: number) => Math.min(1, Math.max(0, (v - de) / (a - de)));

export function TramoLiquido({ children }: { children: ReactNode }) {
  const reduce = useReducir();
  const tramo = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const corte = useRef(0.7); // avance del scroll en que la 02 se suelta y entra la 03

  useEffect(() => {
    const medir = () => {
      const t = tramo.current;
      const m = document.getElementById("mas-pedidos");
      if (!t || !m) return;
      const recorrido = Math.max(1, t.offsetHeight - window.innerHeight);
      corte.current = (m.getBoundingClientRect().top - t.getBoundingClientRect().top - window.innerHeight) / recorrido;
    };
    medir();
    const ro = new ResizeObserver(medir);
    if (tramo.current) ro.observe(tramo.current);
    return () => ro.disconnect();
  }, []);

  // Clip 1 durante la 02; clips 2 y 3 durante la 03 y el espacio del bowl.
  const curva = useCallback((p: number) => {
    const c = corte.current;
    return p < c ? (p / c) * FIN_CLIP1 : FIN_CLIP1 + ((p - c) / (1 - c)) * (1 - FIN_CLIP1);
  }, []);
  useVideoConScroll(tramo, video, reduce ? null : "mascotas-liquido", { curva });

  const { scrollYProgress } = useScroll({ target: tramo, offset: ["start start", "end end"] });
  // Se oscurece al entrar la 03 y vuelve a brillar cuando el bowl ya se está armando.
  const tenue = useTransform(scrollYProgress, (v) => TENUE * sube(v, corte.current - 0.02, corte.current + 0.06) * (1 - sube(v, 0.8, 0.9)));

  return (
    <div ref={tramo} className="relative text-crema">
      {/* Fondo oscuro + video. Abajo se desvanece hasta volverse transparente, para que La carta empiece sin línea de corte. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_calc(100%-12svh),transparent)] sm:[mask-image:linear-gradient(to_bottom,#000_calc(100%-25svh),transparent)]" style={{ backgroundColor: FONDO_LIQUIDO }}>
        {/* Celular: la caja fija mide solo el video + la frase final, para que La carta empiece justo debajo de la frase. */}
        <div className="sticky top-0 h-[calc(4rem+75vw+13rem)] overflow-hidden sm:h-svh">
          <div className="absolute inset-x-0 top-16 aspect-[4/3] [mask-image:linear-gradient(to_bottom,transparent,#000_12%,#000_88%,transparent)] sm:inset-0 sm:aspect-auto sm:[mask-image:none]">
            {reduce ? (
              <Image src="/videos/cuadros/final-mascotas.jpg" alt="" fill sizes="100vw" className="object-cover" />
            ) : (
              <video ref={video} src="/videos/mascotas-liquido.mp4" poster="/videos/cuadros/primero-mascotas.jpg" muted playsInline preload="none" className="size-full object-cover" />
            )}
          </div>
          {!reduce && <motion.div className="absolute inset-0" style={{ backgroundColor: FONDO_LIQUIDO, opacity: tenue }} />}
        </div>
      </div>

      <div className="relative">{children}</div>

      {/* El bowl ya armado: espacio libre para verlo, con su frase en el tercio izquierdo (en el celular, justo debajo del video). */}
      <div className="relative flex h-[calc(4rem+75vw+13rem)] items-end px-5 pb-[calc(12svh+0.5rem)] sm:h-[90svh] sm:items-center sm:pb-0 sm:pl-[5vw]">
        <p className="max-w-[26vw] font-display text-[2rem] leading-none text-accion max-sm:max-w-none sm:text-[clamp(1.8rem,2.6vw,2.6rem)]">{TEXTOS.queEs.cierre}</p>
      </div>
    </div>
  );
}
