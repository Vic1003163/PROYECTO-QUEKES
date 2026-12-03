"use client";
// Carrito: los productos que el cliente va sumando. Se guarda en ese mismo navegador (localStorage)
// y se envía todo junto en UN mensaje de WhatsApp. La hoja del carrito se abre desde las barras.
// shortcut: el carrito vive solo en el navegador del cliente; pasa a Supabase cuando exista el panel.

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer";
import { IconoWhatsapp } from "@/components/iconos/icono-whatsapp";
import { cop, MENU, precioAdicion, type Tamano } from "@/contenido/menu";
import { GALERIA } from "@/contenido/galeria";
import { mensajePedido, whatsapp } from "@/contenido/negocio";

export type ItemCarrito = {
  /** Producto + opciones elegidas: dos items iguales se suman en la misma línea. */
  clave: string;
  nombre: string;
  /** Tamaño, opciones, adiciones y nota en una línea. */
  detalle?: string;
  /** Precio de una unidad, con sus adiciones. */
  precio: number;
  cant: number;
  /** De dónde salió, para volver a ponerle el precio actual de la carta al abrir la página. */
  ref?: { de: "carta"; id: string; tam: Tamano; adic: string[] } | { de: "galeria"; id: string; opcion: string };
};

type Carrito = {
  items: ItemCarrito[];
  cantidad: number;
  total: number;
  agregar: (item: ItemCarrito) => void;
  cambiar: (clave: string, delta: number) => void;
  quitar: (clave: string) => void;
  vaciar: () => void;
  abierto: boolean;
  setAbierto: (v: boolean) => void;
};

const CLAVE = "quekes-carrito";
const Contexto = createContext<Carrito | null>(null);

export function useCarrito() {
  const c = useContext(Contexto);
  if (!c) throw new Error("useCarrito necesita <CarritoProvider>");
  return c;
}

/** Suma un item: si ya existe la misma combinación, solo aumenta la cantidad (máximo 20). */
export function sumar(items: ItemCarrito[], nuevo: ItemCarrito): ItemCarrito[] {
  const i = items.findIndex((x) => x.clave === nuevo.clave);
  if (i < 0) return [...items, nuevo];
  return items.map((x, j) => (j === i ? { ...x, cant: Math.min(20, x.cant + nuevo.cant) } : x));
}

/** Precio actual de una unidad según la carta; null si el producto, el tamaño o una adición ya no existen. */
export function precioActual(r: NonNullable<ItemCarrito["ref"]>): number | null {
  if (r.de === "galeria") return GALERIA.piezas.find((p) => p.id === r.id)?.opciones.find((o) => o.nombre === r.opcion)?.precio ?? null;
  const p = MENU.flatMap((c) => c.productos).find((x) => x.id === r.id);
  if (!p) return null;
  const base = r.tam === "compartir" ? p.precioCompartir : p.precio;
  const extras = r.adic.map(precioAdicion);
  if (base == null || extras.includes(0)) return null;
  return extras.reduce((s, n) => s + n, base);
}

/** Lo guardado en el navegador, con los precios de hoy; se quita lo que ya no está en la carta (o se guardó antes de existir `ref`). */
export function actualizar(guardado: unknown[]): ItemCarrito[] {
  return guardado.flatMap((x) => {
    const it = x as ItemCarrito;
    if (!it || typeof it.clave !== "string" || !(it.cant > 0) || !it.ref) return [];
    const precio = precioActual(it.ref);
    return precio ? [{ ...it, precio }] : [];
  });
}

/** El mensaje de WhatsApp con todo el pedido, escrito como lo diría el cliente. */
export function mensajeCarrito(items: ItemCarrito[]) {
  const total = items.reduce((s, x) => s + x.precio * x.cant, 0);
  return mensajePedido([
    ...items.map((x) => `🥞 ${x.cant} ${x.nombre}${x.detalle ? ` · ${x.detalle}` : ""} — ${cop(x.precio * x.cant)}`),
    `💰 Total: ${cop(total)}`,
  ]);
}

// Revisión rápida: sumar dos veces lo mismo junta la línea y el total cuadra.
{
  const a: ItemCarrito = { clave: "x", nombre: "X", precio: 1000, cant: 1 };
  const r = sumar(sumar([], a), { ...a, cant: 2 });
  console.assert(r.length === 1 && r[0].cant === 3 && mensajeCarrito(r).includes("$ 3.000"), "carrito: sumar/mensaje");
  // Un precio viejo se corrige, lo que ya no existe se quita y lo guardado sin `ref` también.
  const p = MENU[0].productos[0];
  const act = actualizar([
    { clave: "a", nombre: "A", precio: 1, cant: 1, ref: { de: "carta", id: p.id, tam: "personal", adic: ["Fresa"] } },
    { clave: "b", nombre: "B", precio: 1, cant: 1, ref: { de: "carta", id: "no-existe", tam: "personal", adic: [] } },
    { clave: "c", nombre: "C", precio: 1, cant: 1 },
  ]);
  console.assert(act.length === 1 && act[0].precio === p.precio + precioAdicion("Fresa"), "carrito: actualizar precios");
}

export function CarritoProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ItemCarrito[]>([]);
  const [listo, setListo] = useState(false);
  const [abierto, setAbierto] = useState(false);

  // Se lee lo guardado después de montar (en el servidor no existe localStorage).
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const g = JSON.parse(localStorage.getItem(CLAVE) ?? "[]");
        if (Array.isArray(g)) setItems(actualizar(g));
      } catch {}
      setListo(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!listo) return;
    try {
      localStorage.setItem(CLAVE, JSON.stringify(items));
    } catch {}
  }, [items, listo]);

  const valor: Carrito = {
    items,
    cantidad: items.reduce((s, x) => s + x.cant, 0),
    total: items.reduce((s, x) => s + x.precio * x.cant, 0),
    agregar: (item) => setItems((s) => sumar(s, item)),
    cambiar: (clave, delta) => setItems((s) => s.map((x) => (x.clave === clave ? { ...x, cant: Math.max(1, Math.min(20, x.cant + delta)) } : x))),
    quitar: (clave) => setItems((s) => s.filter((x) => x.clave !== clave)),
    vaciar: () => setItems([]),
    abierto,
    setAbierto,
  };

  return (
    <Contexto.Provider value={valor}>
      {children}
      <HojaCarrito />
    </Contexto.Provider>
  );
}

function HojaCarrito() {
  const { items, total, cambiar, quitar, vaciar, abierto, setAbierto } = useCarrito();
  return (
    <Drawer open={abierto} onOpenChange={setAbierto} showSwipeHandle>
      <DrawerContent className="mx-auto max-w-xl bg-crema text-chocolate">
        <div className="flex items-center justify-between gap-3 px-5 pt-2">
          <DrawerTitle className="font-display text-[2rem] leading-none font-normal text-chocolate">Tu pedido</DrawerTitle>
          <DrawerClose aria-label="Cerrar" className="grid size-11 place-items-center rounded-full border-2 border-chocolate/15">
            <X className="size-5" aria-hidden />
          </DrawerClose>
        </div>
        <DrawerDescription className="px-5 pt-1 text-chocolate-suave">{items.length ? "Revisa y envíalo todo en un solo mensaje." : "Todavía no has agregado nada."}</DrawerDescription>

        <ul className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-5 py-4">
          {items.map((x) => (
            <li key={x.clave} className="rounded-[20px] bg-white/60 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[1.1rem] leading-tight font-semibold">{x.nombre}</p>
                  {x.detalle && <p className="mt-0.5 text-[0.95rem] leading-snug text-chocolate-suave">{x.detalle}</p>}
                </div>
                <button type="button" onClick={() => quitar(x.clave)} aria-label={`Quitar ${x.nombre}`} className="grid size-10 shrink-0 place-items-center rounded-full text-chocolate-suave hover:bg-chocolate/8 hover:text-accion">
                  <Trash2 className="size-5" aria-hidden />
                </button>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center rounded-full bg-chocolate/8 p-1">
                  <button type="button" aria-label="Quitar uno" disabled={x.cant <= 1} onClick={() => cambiar(x.clave, -1)} className="grid size-9 place-items-center rounded-full disabled:opacity-35">
                    <Minus className="size-4" aria-hidden />
                  </button>
                  <span className="w-7 text-center font-bold tabular-nums">{x.cant}</span>
                  <button type="button" aria-label="Agregar uno" disabled={x.cant >= 20} onClick={() => cambiar(x.clave, 1)} className="grid size-9 place-items-center rounded-full disabled:opacity-35">
                    <Plus className="size-4" aria-hidden />
                  </button>
                </div>
                <span className="font-display text-[1.4rem] tabular-nums">{cop(x.precio * x.cant)}</span>
              </div>
            </li>
          ))}
        </ul>

        {items.length > 0 && (
          <div className="border-t-2 border-dashed border-chocolate/12 px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <div className="flex items-baseline justify-between">
              <button type="button" onClick={vaciar} className="text-[0.95rem] text-chocolate-suave underline underline-offset-4 hover:text-accion">
                Vaciar pedido
              </button>
              <p className="font-display text-[2rem] leading-none tabular-nums">{cop(total)}</p>
            </div>
            <a
              href={whatsapp(mensajeCarrito(items))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex min-h-14 items-center justify-center gap-2 neu-boton rounded-full text-[1.05rem] font-semibold"
            >
              <IconoWhatsapp className="size-6" /> Enviar pedido por WhatsApp
            </a>
          </div>
        )}
      </DrawerContent>
    </Drawer>
  );
}
