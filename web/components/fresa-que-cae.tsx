"use client";
// Fresa 03 → 04 (plan 4b, aprobado 2026-11-29): la fresa cae con el scroll, revienta contra el borde de La carta
// y salpica gotas de jugo que se apagan al seguir bajando. Va como "costura" de alto 0 entre las dos secciones.
// Solo anima transform y opacity. Con "reducir movimiento" la fresa queda quieta sobre el borde, sin gotas.

import Image from "next/image";
import { useEffect, useRef } from "react";
import { easeIn, motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

const JUGO = "#D22116"; // rojo tomado de la foto recorte-fresa.webp, no es un color de la marca
// Gotas fijas (no aleatorias, para que el servidor y el navegador pinten lo mismo): [ángulo°, fuerza, tamaño px].
// Las 8 primeras salen en el celular; las 6 últimas solo desde sm.
const GOTAS: [number, number, number][] = [
  [15, 1, 12], [165, 1, 12], [45, 0.8, 9], [135, 0.85, 10], [70, 1.1, 8], [110, 1, 8], [30, 0.6, 6], [150, 0.65, 6],
  [5, 1.3, 7], [175, 1.25, 7], [58, 0.5, 11], [122, 0.55, 11], [88, 1.2, 5], [95, 0.7, 6],
];

function Gota({ s, angulo, fuerza, tam, soloGrande }: { s: MotionValue<number>; angulo: number; fuerza: number; tam: number; soloGrande: boolean }) {
  const rad = (angulo * Math.PI) / 180;
  const vx = Math.cos(rad) * 240 * fuerza;
  const vy = Math.sin(rad) * 190 * fuerza;
  // Tiro parabólico: sube con vy y la "gravedad" la trae de vuelta hacia abajo.
  const x = useTransform(s, (t) => vx * t);
  const y = useTransform(s, (t) => -vy * t + 260 * t * t);
  // Invisibles hasta que la fresa ya chocó (s > 0,03): nada rojo antes del golpe.
  const opacity = useTransform(s, [0, 0.03, 0.05, 0.6, 1], [0, 0, 1, 0.8, 0]);
  const scale = useTransform(s, [0, 1], [1, 0.4]);
  return (
    <motion.span
      className={`absolute left-0 top-0 block ${soloGrande ? "max-sm:hidden" : ""}`}
      style={{ x, y, opacity, scale, width: tam, height: tam * 1.2, marginLeft: -tam / 2, background: JUGO, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%" }}
    />
  );
}

export function FresaQueCae() {
  const costura = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // Puntos según dónde está el borde de La carta (1 = abajo de la pantalla, 0 = arriba): [empieza a caer, choca, se apagan las gotas, distancia en svh].
  // Computador: asoma abajo → 55 % → 15 %. Celular (ajuste 2026-11-29): 45 % → 25 % → 0 %, para no caer sobre la polaroid de la 03.
  const puntos = useRef([1, 0.55, 0.15, 70]);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const fijar = () => { puntos.current = mq.matches ? [0.45, 0.25, 0, 40] : [1, 0.55, 0.15, 70]; };
    fijar();
    mq.addEventListener("change", fijar);
    return () => mq.removeEventListener("change", fijar);
  }, []);
  const { scrollYProgress: p } = useScroll({ target: costura, offset: ["start end", "start start"] });
  const tramo = (v: number, de: number, a: number) => Math.min(1, Math.max(0, (de - (1 - v)) / (de - a)));
  const caida = useTransform(p, (v) => tramo(v, puntos.current[0], puntos.current[1]));
  const s = useTransform(p, (v) => tramo(v, puntos.current[1], puntos.current[2]));

  const y = useTransform(caida, (v) => `${-puntos.current[3] * (1 - easeIn(v))}svh`);
  const rotate = useTransform(caida, [0, 1], [-25, 20]);
  const aparece = useTransform(caida, [0, 0.12], [0, 1]);
  // Al chocar se aplasta y desaparece en el primer tramo de la salpicadura.
  const scaleY = useTransform(s, [0, 0.04], [1, 0.5]);
  const scaleX = useTransform(s, [0, 0.04], [1, 1.3]);
  const seVa = useTransform(s, [0, 0.03, 0.07], [1, 1, 0]);
  const opacity = useTransform(() => aparece.get() * seVa.get());

  return (
    <div ref={costura} aria-hidden className="pointer-events-none relative z-20 h-0">
      {/* Las gotas viajan dentro de una franja recortada a lo ancho de la pantalla: nunca abren scroll de lado. */}
      {!reduce && (
        <div className="absolute inset-x-0 -top-[300px] h-[600px] overflow-hidden">
          <div className="absolute left-1/2 top-[300px]">
            {GOTAS.map(([a, f, t], i) => (
              <Gota key={i} s={s} angulo={a} fuerza={f} tam={t} soloGrande={i >= 8} />
            ))}
          </div>
        </div>
      )}
      {/* La foto tiene aire transparente abajo (el 24 %): el margen deja la punta visible de la fresa justo sobre el borde. */}
      <div className="absolute left-1/2 top-0">
        {reduce ? (
          <Image src="/fotos/recortes/recorte-fresa.webp" alt="" width={96} height={96} className="-ml-9 -mt-[55px] size-18 sm:-ml-12 sm:-mt-[73px] sm:size-24" />
        ) : (
          <>
            <motion.div style={{ y, rotate, scaleX, scaleY, opacity, originY: 0.76 }} className="-ml-9 -mt-[55px] sm:-ml-12 sm:-mt-[73px]">
              <Image src="/fotos/recortes/recorte-fresa.webp" alt="" width={96} height={96} className="size-18 sm:size-24" />
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
