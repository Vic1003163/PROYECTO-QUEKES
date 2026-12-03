"use client";
// "Reducir movimiento" sin error de hidratación (#418): el servidor y el primer dibujo del navegador
// arrancan en false, y justo después React pasa al valor real. Reemplaza a useReducedMotion de motion.

import { useSyncExternalStore } from "react";

const consulta = "(prefers-reduced-motion: reduce)";
const suscribir = (aviso: () => void) => {
  const mq = window.matchMedia(consulta);
  mq.addEventListener("change", aviso);
  return () => mq.removeEventListener("change", aviso);
};

export function useReducir() {
  return useSyncExternalStore(suscribir, () => window.matchMedia(consulta).matches, () => false);
}
