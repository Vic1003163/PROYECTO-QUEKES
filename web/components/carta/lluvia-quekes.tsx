"use client";
// ⭐ Lluvia de quekes (plan 4b, 2026-11-29; cambio 2026-11-30): el video V4 de la pestaña "Adiciones" de La carta.
// Siete quekes caen sobre la crema de la casa. El video se queda quieto en su lugar (no sigue al scroll) y se reproduce
// completo, una vez, en cuanto se ve (al abrir la pestaña se vuelve a ver desde el principio).
// Computador: video en 2/3 a la izquierda y la lista de adiciones (children) en el tercio derecho. Celular: video arriba de la lista.
// Mientras carga se ve su primer cuadro (T2); con "reducir movimiento" se ve quieto el bowl terminado (H1).

import Image from "next/image";
import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import { useReducir } from "@/lib/usar-reducir";

export function LluviaQuekes({ children }: { children: ReactNode }) {
  const reduce = useReducir();
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    if (reduce || !v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        v.currentTime = 0;
        v.play().catch(() => {}); // si el navegador no deja reproducir, queda el primer cuadro
        io.disconnect();
      },
      { threshold: 0.6 },
    );
    io.observe(v);
    // Empieza a bajar cuando falta ~1 pantalla para verlo.
    const cerca = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      v.preload = "auto";
      if (v.paused) v.load(); // si ya empezó a reproducirse, load() lo cortaría
      cerca.disconnect();
    }, { rootMargin: "100% 0px" });
    cerca.observe(v);
    return () => {
      io.disconnect();
      cerca.disconnect();
    };
  }, [reduce]);

  return (
    <div className="lg:grid lg:grid-cols-[2fr_1fr] lg:items-start lg:gap-10">
      <div className="relative mb-5 aspect-video overflow-hidden rounded-[28px] bg-crema lg:mb-0">
        {reduce ? (
          <Image src="/videos/cuadros/final-lluvia.jpg" alt="El bowl del Ármalo: crema de la casa con siete quekes encima" fill sizes="(max-width: 1024px) 92vw, 760px" className="object-cover" />
        ) : (
          <video
            ref={video}
            src="/videos/lluvia-quekes.mp4"
            poster="/videos/cuadros/primero-lluvia.jpg"
            muted
            playsInline
            preload="none"
            aria-label="Video: siete quekes caen sobre la crema de la casa del bowl"
            className="size-full object-cover"
          />
        )}
      </div>
      <div>{children}</div>
    </div>
  );
}
