"use client";

import { motion, useReducedMotion } from "motion/react";
import type { CSSProperties } from "react";

// Formas del mural del local (referencias/marca/03, 08, 10): flor, asterisco, zigzag, hoja y mancha.
// Dibujadas a mano en SVG; rellenan con currentColor para tomar el color de cada escena.

export type Forma = "flor" | "asterisco" | "zigzag" | "hoja" | "mancha";

function Svg({ forma }: { forma: Forma }) {
  switch (forma) {
    case "flor":
      return (
        <svg viewBox="0 0 100 100" className="size-full" aria-hidden>
          {[0, 60, 120, 180, 240, 300].map((r) => (
            <ellipse key={r} cx="50" cy="26" rx="13" ry="22" fill="currentColor" transform={`rotate(${r} 50 50)`} />
          ))}
        </svg>
      );
    case "asterisco":
      return (
        <svg viewBox="0 0 100 100" className="size-full" aria-hidden>
          {[0, 45, 90, 135].map((r) => (
            <rect key={r} x="43" y="6" width="14" height="88" rx="7" fill="currentColor" transform={`rotate(${r} 50 50)`} />
          ))}
        </svg>
      );
    case "zigzag":
      return (
        <svg viewBox="0 0 120 50" className="size-full" aria-hidden>
          <path d="M6 25 L20 9 L34 41 L48 9 L62 41 L76 9 L90 41 L104 9 L114 25" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "hoja":
      return (
        <svg viewBox="0 0 100 100" className="size-full" aria-hidden>
          <path d="M50 4 C82 28 84 70 50 96 C16 70 18 28 50 4Z" fill="currentColor" />
        </svg>
      );
    case "mancha":
      return (
        <svg viewBox="0 0 100 100" className="size-full" aria-hidden>
          <path d="M54 7c21 3 39 19 37 42-2 22-17 43-41 44C27 94 8 77 9 54 10 30 31 4 54 7Z" fill="currentColor" />
        </svg>
      );
  }
}

/** Forma que flota sola (deriva lenta), como las fotos del campo de la referencia. */
export function FormaFlotante({
  forma,
  className,
  style,
  duracion = 7,
  retraso = 0,
}: {
  forma: Forma;
  className?: string;
  style?: CSSProperties;
  duracion?: number;
  retraso?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none absolute ${className ?? ""}`}
      style={style}
      animate={reduce ? undefined : { y: [0, -12, 0], rotate: [0, 8, 0] }}
      transition={{ duration: duracion, delay: retraso, repeat: Infinity, ease: "easeInOut" }}
    >
      <Svg forma={forma} />
    </motion.div>
  );
}
