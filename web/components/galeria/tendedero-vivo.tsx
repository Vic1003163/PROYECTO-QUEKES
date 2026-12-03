"use client";
// Envoltura de un tendedero de polaroids (2026-11-29), usada en "Los más pedidos" y en La carta:
// la polaroid del medio se inclina en 3D hacia el mouse o, en el celular, según la velocidad del arrastre
// (escribe --rx/--ry; la regla .inclinable está en app/globals.css). Con "reducir movimiento" no hay inclinación (lo corta el CSS).
// El nombre grande de fondo se quitó el 2026-11-30: repetía el nombre por tercera vez, se cortaba y dejaba espacio vacío.

import type { ReactNode } from "react";
import { useRef } from "react";

export function TendederoVivo({ onTocar, children }: { onTocar?: () => void; children: ReactNode }) {
  const caja = useRef<HTMLDivElement>(null);
  const ultimo = useRef<{ x: number; t: number } | null>(null);
  const inclinar = (rx: number, ry: number) => {
    caja.current?.style.setProperty("--rx", `${rx.toFixed(1)}deg`);
    caja.current?.style.setProperty("--ry", `${ry.toFixed(1)}deg`);
  };
  const alMover = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") {
      const r = e.currentTarget.getBoundingClientRect();
      inclinar(-((e.clientY - r.top) / r.height - 0.5) * 16, ((e.clientX - r.left) / r.width - 0.5) * 16);
    } else if (ultimo.current) {
      const v = (e.clientX - ultimo.current.x) / Math.max(1, e.timeStamp - ultimo.current.t);
      ultimo.current = { x: e.clientX, t: e.timeStamp };
      inclinar(0, Math.max(-8, Math.min(8, v * 6)));
    }
  };
  const alSoltar = () => {
    ultimo.current = null;
    inclinar(0, 0);
  };

  return (
    <div
      ref={caja}
      className="inclinable relative"
      onPointerDownCapture={(e) => {
        onTocar?.();
        if (e.pointerType !== "mouse") ultimo.current = { x: e.clientX, t: e.timeStamp };
      }}
      onKeyDownCapture={onTocar}
      onPointerMove={alMover}
      onPointerUp={alSoltar}
      onPointerCancel={alSoltar}
      onPointerLeave={alSoltar}
    >
      {children}
    </div>
  );
}
