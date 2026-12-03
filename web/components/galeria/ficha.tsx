"use client";
// Ficha de un producto de "Los más pedidos": foto grande (cambia con el tamaño elegido y queda fija arriba),
// nombre, descripción, opciones, cantidad y "Agregar al pedido". Las sorpresas se agendan por WhatsApp.

import { useReducir } from "@/lib/usar-reducir";
import { IconoWhatsapp } from "@/components/iconos/icono-whatsapp";
import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { type Pieza } from "@/contenido/galeria";
import { cop } from "@/contenido/menu";
import { mensajeSorpresa, whatsapp } from "@/contenido/negocio";
import { useCarrito } from "@/components/pedido/carrito";

export function Ficha({ pieza, onCerrar, conFoto = false, className = "" }: { pieza: Pieza; onCerrar: () => void; conFoto?: boolean; className?: string }) {
  const reduce = useReducir();
  const { agregar } = useCarrito();
  const [sel, setSel] = useState(0);
  const [cant, setCant] = useState(1);
  const op = pieza.opciones[sel];
  const esSorpresa = pieza.tipo === "sorpresa";
  const foto = op.foto ?? pieza.foto;

  const alCarrito = () => {
    agregar({
      clave: `${pieza.id}|${op.nombre}`,
      nombre: pieza.nombre,
      detalle: [`${op.nombre} (${op.detalle})`, ...(pieza.pedirTambien ? ["salsa y toppings los digo en el chat"] : [])].join(" · "),
      precio: op.precio,
      cant,
      ref: { de: "galeria", id: pieza.id, opcion: op.nombre },
    });
    onCerrar();
  };

  return (
    // El diálogo y su animación los pone quien la abre (03-mas-pedidos.tsx): en computador sale de la polaroid, en celular es una hoja.
    <div className={`relative flex min-h-0 flex-col text-chocolate ${className}`}>
      <button type="button" onClick={onCerrar} aria-label="Cerrar ficha" className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full border-2 border-chocolate/20 bg-crema/90 transition-colors hover:bg-chocolate hover:text-crema">
        <X className="size-5" aria-hidden />
      </button>

      {/* La foto no se mueve al bajar por las opciones; cambia al elegir otro tamaño. */}
      {conFoto && (
        <div className="mx-auto aspect-square w-full max-w-[min(100%,46svh)] shrink-0 overflow-hidden rounded-[28px]" style={{ background: pieza.fondo }}>
          <motion.div key={foto} className="size-full" initial={reduce ? false : { opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
            <Image src={foto} alt={`${pieza.nombre} · ${op.nombre}`} width={900} height={900} sizes="(max-width: 640px) 92vw, 480px" className="size-full object-cover" />
          </motion.div>
        </div>
      )}

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pt-4">
        <h3 id={`ficha-${pieza.id}`} className="pr-14 font-display text-[clamp(2rem,5vw,3.4rem)] leading-[0.95]">
          {pieza.nombre}
        </h3>
        <p className="mt-2 max-w-md text-[1.05rem] leading-relaxed text-chocolate-suave">{pieza.desc}</p>

        <fieldset className="mt-4">
          <legend className="font-maquina text-[0.8rem] tracking-[0.18em] uppercase">
            Elige <span className="text-chocolate-suave normal-case tracking-normal">· {op.nombre}</span>
          </legend>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {pieza.opciones.map((o, i) => (
              <button
                key={o.nombre}
                type="button"
                role="radio"
                aria-checked={sel === i}
                onClick={() => setSel(i)}
                className="min-h-12 rounded-[14px] border-2 border-chocolate/20 px-3.5 py-2 text-left transition-colors aria-checked:border-chocolate aria-checked:bg-durazno/60"
              >
                <span className="block font-semibold leading-tight">{o.nombre}</span>
                <span className="block text-sm text-chocolate-suave">
                  {o.detalle} · {cop(o.precio)}
                </span>
              </button>
            ))}
          </div>
        </fieldset>

        {pieza.pedirTambien && <p className="mt-3 text-sm text-chocolate-suave">La salsa y las adiciones nos las dices en el chat.</p>}
      </div>

      {/* Pie fijo: cantidad, precio y el botón. */}
      <div className="mt-3 flex shrink-0 items-stretch gap-3 border-t-2 border-dashed border-chocolate/12 pt-3">
        {!esSorpresa && (
          <div className="flex items-center rounded-full bg-chocolate/8 p-1">
            <button type="button" aria-label="Quitar uno" disabled={cant <= 1} onClick={() => setCant((c) => c - 1)} className="grid size-10 place-items-center rounded-full disabled:opacity-35">
              <Minus className="size-4" aria-hidden />
            </button>
            <span className="w-7 text-center font-bold tabular-nums" aria-live="polite">
              {cant}
            </span>
            <button type="button" aria-label="Agregar uno" disabled={cant >= 20} onClick={() => setCant((c) => c + 1)} className="grid size-10 place-items-center rounded-full disabled:opacity-35">
              <Plus className="size-4" aria-hidden />
            </button>
          </div>
        )}
        {esSorpresa ? (
          <a
            href={whatsapp(mensajeSorpresa(`${pieza.nombre} · ${op.nombre} (${op.detalle}) — ${cop(op.precio)}`))}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-14 flex-1 items-center justify-between gap-2 neu-boton rounded-full px-5 font-semibold"
          >
            <span className="inline-flex items-center gap-2">
              <IconoWhatsapp className="size-5" /> Agendar
            </span>
            <span className="font-bold tabular-nums">{cop(op.precio)}</span>
          </a>
        ) : (
          <button type="button" onClick={alCarrito} className="flex min-h-14 flex-1 items-center justify-between gap-2 neu-boton rounded-full px-5 font-semibold">
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="size-5" aria-hidden /> Agregar
            </span>
            <span className="font-bold tabular-nums">{cop(op.precio * cant)}</span>
          </button>
        )}
      </div>
    </div>
  );
}
