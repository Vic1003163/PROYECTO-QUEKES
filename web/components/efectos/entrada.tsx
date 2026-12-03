"use client";
// Entrada de apoyo: lo que acompaña a un título (párrafo, tarjetas, botones) aparece y sube un poco
// mientras el título todavía barre, para que la sección entre como una sola ola y no como una fila.
// Arranca cuando el bloque ya asoma bien en pantalla (88 % de la altura), una sola vez: nunca queda invisible estando a la vista.
// Con "reducir movimiento" no se anima: todo aparece junto.

import { useReducir } from "@/lib/usar-reducir";
import type { ReactNode } from "react";
import { motion } from "motion/react";

/** Retraso de la n-ésima tarjeta de una lista: 0, 60 y 100 ms; desde la cuarta llegan con la tercera. */
export const retrasoLista = (i: number, base = 0.5) => base + [0, 0.06, 0.1][Math.min(i, 2)];

export function Entrada({ retraso = 0.35, sube = 10, className, children }: { retraso?: number; sube?: number; className?: string; children: ReactNode }) {
  const reduce = useReducir();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: sube }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.6, delay: retraso, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
