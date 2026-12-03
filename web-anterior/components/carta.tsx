"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Minus, Plus, MessageCircle, X } from "lucide-react";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer";
import { ADICIONES, cop, imgUrl, MENU, NEGOCIO, OPCIONES_COQUETAS, TAMANOS, type Producto, type Tamano } from "@/lib/menu";

// La carta. Firma: las pestañas son el mostrador naranja de listones del local.
// Cada categoría tiene su propio esqueleto (tarjetas, filas destacadas, carta clásica, chips).

const TABS = [...MENU.map((c) => ({ id: c.id, nombre: c.nombre })), { id: "adiciones", nombre: "Adiciones" }];
const LISTONES = "repeating-linear-gradient(90deg, var(--naranja) 0 9px, #d85c1a 9px 11px)";
const ARMALO = MENU.flatMap((c) => c.productos).find((p) => p.id === "armalo")!;
const ADIC_PLANA = ADICIONES.flatMap((g) => g.items.map((n) => ({ nombre: n, precio: g.precio })));

/** Precio que entra deslizándose cuando cambia (tamaño, cantidad, adiciones). */
function Precio({ valor, className }: { valor: number; className?: string }) {
  return (
    <span className={`relative inline-flex overflow-hidden tabular-nums ${className ?? ""}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={valor}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
        >
          {cop(valor)}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Selector de dos o más opciones con indicador que se desliza. */
function Segmento<T extends string>({ id, valor, opciones, onCambio, label }: { id: string; valor: T; opciones: [T, string][]; onCambio: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-full bg-chocolate/8 p-1 text-[0.95rem] font-semibold">
      {opciones.map(([v, texto]) => (
        <button key={v} type="button" role="radio" aria-checked={valor === v} onClick={() => onCambio(v)} className="relative min-h-10 rounded-full px-4 transition-colors duration-200 aria-checked:text-crema">
          {valor === v && <motion.span layoutId={`seg-${id}`} className="absolute inset-0 rounded-full bg-chocolate" transition={{ type: "spring", stiffness: 500, damping: 38 }} />}
          <span className="relative">{texto}</span>
        </button>
      ))}
    </div>
  );
}

export function Carta() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState(TABS[0].id);
  const [tam, setTam] = useState<Tamano>("personal");
  const [abierto, setAbierto] = useState(false);
  const [sel, setSel] = useState<Producto | null>(null);
  const categoria = MENU.find((c) => c.id === tab);

  const abrir = (p: Producto) => {
    setSel(p);
    setAbierto(true);
  };

  return (
    <section id="menu" aria-labelledby="carta-titulo" className="relative rounded-t-[2.5rem] bg-crema pb-24">
      <div className="mx-auto max-w-xl px-4 pt-10">
        <p className="font-mano text-2xl leading-none text-accion">elige, arma y pide</p>
        <h2 id="carta-titulo" className="mt-1 font-display text-[clamp(3rem,15vw,4.5rem)] leading-[0.9] text-chocolate">
          La carta
        </h2>
      </div>

      {/* Pestañas: el mostrador. El indicador de listones se desliza a la categoría activa. */}
      <nav aria-label="Categorías de la carta" className="sticky top-0 z-30 mt-5 bg-crema/95 py-3 backdrop-blur-sm">
        <div role="tablist" className="mx-auto flex max-w-xl gap-1 overflow-x-auto px-4 [scrollbar-width:none]">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls="panel-carta"
              onClick={(e) => {
                setTab(t.id);
                e.currentTarget.scrollIntoView({ inline: "center", block: "nearest", behavior: reduce ? "auto" : "smooth" });
              }}
              className="relative min-h-11 shrink-0 rounded-[0.9rem] px-4 font-semibold text-chocolate transition-colors duration-200 focus-visible:outline-offset-[-3px] aria-selected:text-crema"
            >
              {tab === t.id && (
                <motion.span
                  layoutId="mostrador"
                  className="absolute inset-0 rounded-[0.9rem] shadow-[0_6px_14px_-6px_rgba(150,60,10,0.7)]"
                  style={{ background: LISTONES }}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative">{t.nombre}</span>
            </button>
          ))}
        </div>
      </nav>

      <div id="panel-carta" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mx-auto max-w-xl px-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, filter: "blur(4px)", transition: { duration: 0.14 } }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="pt-4"
          >
            {tab === "quekes" && categoria && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[0.95rem] text-chocolate-suave">{TAMANOS[tam]}</p>
                  <Segmento id="tam" label="Tamaño de los quekes" valor={tam} onCambio={setTam} opciones={[["personal", "Personal"], ["compartir", "Para compartir"]]} />
                </div>
                <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-6">
                  {categoria.productos.map((p, i) => {
                    const img = tam === "compartir" && p.imgCompartir ? p.imgCompartir : p.img!;
                    return (
                      <motion.li key={p.id} initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04, duration: 0.3 }}>
                        <button type="button" onClick={() => abrir(p)} className="group block w-full text-left">
                          <div className="relative">
                            <Image src={imgUrl(img)} alt={`Queke ${p.nombre}`} width={400} height={400} sizes="(max-width: 576px) 45vw, 270px" className="aspect-square w-full rounded-[1.6rem] object-cover transition-transform duration-300 group-active:scale-[0.97]" />
                            {/* Sticker de precio, como el de los empaques. */}
                            <span className="absolute -right-1 -bottom-2 grid size-[4.4rem] rotate-[-8deg] place-items-center rounded-full bg-crema text-center text-[0.95rem] leading-tight font-bold text-accion shadow-[0_6px_14px_-6px_rgba(80,30,5,0.45)]">
                              <Precio valor={tam === "compartir" ? p.precioCompartir! : p.precio} />
                            </span>
                          </div>
                          <h3 className="mt-3 font-display text-[1.45rem] leading-none text-chocolate">{p.nombre}</h3>
                          <p className="mt-1 line-clamp-2 text-[0.9rem] leading-snug text-chocolate-suave">{p.desc}</p>
                        </button>
                      </motion.li>
                    );
                  })}
                </ul>
              </>
            )}

            {(tab === "fresas" || tab === "crepes") && categoria && (
              <ul className="space-y-3">
                {categoria.productos.map((p) => (
                  <li key={p.id}>
                    <button type="button" onClick={() => abrir(p)} className="flex w-full items-stretch gap-4 rounded-[1.6rem] bg-durazno/35 p-2.5 text-left transition-transform duration-200 active:scale-[0.98]">
                      <Image src={imgUrl(p.img!)} alt={p.nombre} width={300} height={300} sizes="128px" className="aspect-square w-32 shrink-0 rounded-[1.2rem] object-cover" />
                      <span className="flex min-w-0 flex-col justify-center py-1 pr-2">
                        <span className="font-display text-[1.45rem] leading-none text-chocolate">{p.nombre}</span>
                        <span className="mt-1.5 line-clamp-3 text-[0.92rem] leading-snug text-chocolate-suave">{p.desc}</span>
                        <span className="mt-2 font-bold text-accion">
                          {p.precioCompartir ? "desde " : ""}
                          {cop(p.precio)}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {tab === "sorpresas" && categoria && (
              <>
                <p className="text-[0.95rem] text-chocolate-suave">Incluyen jugo de naranja, bolsita, globo con helio y tarjeta. Agéndalos con anticipación.</p>
                <ul className="mt-4 grid gap-4">
                  {categoria.productos.map((p, i) => (
                    <li key={p.id}>
                      <button type="button" onClick={() => abrir(p)} className="relative block aspect-[16/10] w-full overflow-hidden rounded-[1.8rem] text-left transition-transform duration-200 active:scale-[0.98]">
                        <Image src={imgUrl(p.img!)} alt={p.nombre} fill sizes="(max-width: 576px) 92vw, 540px" className="object-cover" />
                        <span className="absolute inset-0 bg-gradient-to-t from-chocolate/85 via-chocolate/20 to-transparent" />
                        <span className={`absolute top-3 rounded-full bg-crema px-3 py-1 text-sm font-bold text-accion ${i % 2 ? "left-3 rotate-[-4deg]" : "right-3 rotate-[4deg]"}`}>{cop(p.precio)}</span>
                        <span className="absolute inset-x-0 bottom-0 p-4 text-crema">
                          <span className="block font-display text-[1.7rem] leading-none">{p.nombre}</span>
                          <span className="mt-1 line-clamp-2 block text-[0.92rem] leading-snug text-crema/90">{p.desc}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {tab === "bebidas" && categoria && (
              <ul className="rounded-[1.6rem] bg-durazno/25 px-4 py-2">
                {categoria.productos.map((p) => (
                  <li key={p.id}>
                    <button type="button" onClick={() => abrir(p)} className="flex min-h-14 w-full items-baseline gap-2 py-3 text-left">
                      <span className="font-semibold text-chocolate">{p.nombre}</span>
                      <span className="text-sm text-chocolate-suave">{p.desc.replace(/\.$/, "")}</span>
                      <span aria-hidden className="mx-1 flex-1 translate-y-[-3px] border-b-2 border-dotted border-chocolate/25" />
                      <span className="font-bold text-accion tabular-nums">{cop(p.precio)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {tab === "adiciones" && (
              <>
                <p className="text-[0.95rem] text-chocolate-suave">Súmalas a tu bowl. Con el Ármalo eliges todas las que quieras.</p>
                <div className="mt-4 space-y-4">
                  {ADICIONES.map((g) => (
                    <div key={g.precio} className="flex gap-3">
                      <span className="w-[4.6rem] shrink-0 pt-1.5 font-bold text-accion tabular-nums">{cop(g.precio)}</span>
                      <ul className="flex flex-wrap gap-1.5">
                        {g.items.map((n) => (
                          <li key={n} className="rounded-full border-2 border-chocolate/12 px-3 py-1 text-[0.92rem] font-medium text-chocolate">
                            {n}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <button type="button" onClick={() => abrir(ARMALO)} className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-accion px-5 font-semibold text-crema active:scale-95">
                  <Plus className="size-5" aria-hidden /> Arma tu bowl
                </button>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <Drawer open={abierto} onOpenChange={setAbierto} showSwipeHandle>
        <DrawerContent className="mx-auto max-w-xl bg-crema text-chocolate">
          {sel && <HojaProducto key={sel.id} p={sel} tamInicial={tam} />}
        </DrawerContent>
      </Drawer>
    </section>
  );
}

type Grupo = keyof typeof OPCIONES_COQUETAS;
const GRUPOS: [Grupo, string][] = [
  ["salsa", "Tu salsa"],
  ["premium", "Adición premium"],
  ["clasica", "Adición clásica"],
];

function Chip({ activo, onClick, children, rol }: { activo: boolean; onClick: () => void; children: React.ReactNode; rol: "radio" | "checkbox" }) {
  return (
    <button
      type="button"
      role={rol}
      aria-checked={activo}
      onClick={onClick}
      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border-2 border-chocolate/15 px-3.5 text-[0.93rem] font-medium transition-colors duration-150 aria-checked:border-chocolate aria-checked:bg-chocolate aria-checked:text-crema"
    >
      {activo && <Check className="size-4" aria-hidden />}
      {children}
    </button>
  );
}

export function HojaProducto({ p, tamInicial }: { p: Producto; tamInicial: Tamano }) {
  const conTamano = p.precioCompartir != null;
  const [tam, setTam] = useState<Tamano>(tamInicial);
  const [cant, setCant] = useState(1);
  const [nota, setNota] = useState("");
  const [opc, setOpc] = useState<Partial<Record<Grupo, string>>>({});
  const [adic, setAdic] = useState<string[]>([]);

  const base = conTamano && tam === "compartir" ? p.precioCompartir! : p.precio;
  const extra = useMemo(() => adic.reduce((s, n) => s + (ADIC_PLANA.find((a) => a.nombre === n)?.precio ?? 0), 0), [adic]);
  const total = (base + extra) * cant;
  const faltan = p.opciones ? GRUPOS.filter(([g]) => !opc[g]).map(([, t]) => t.toLowerCase()) : [];
  const img = conTamano && tam === "compartir" && p.imgCompartir ? p.imgCompartir : p.img;

  const mensaje = [
    "Hola, QUEKES. Quiero hacer un pedido:",
    `${cant} × ${p.nombre}${conTamano ? ` (${TAMANOS[tam]})` : ""} — ${cop(total)}`,
    ...(p.opciones ? [`   Salsa: ${opc.salsa} · Premium: ${opc.premium} · Clásica: ${opc.clasica}`] : []),
    ...(adic.length ? [`   Adiciones: ${adic.join(", ")}`] : []),
    ...(nota.trim() ? [`   Nota: ${nota.trim()}`] : []),
    "Nombre:",
    "¿Recojo en el local o es domicilio?",
    "¿Para cuándo?",
  ].join("\n");

  return (
    <>
      <div className="flex-1 overflow-y-auto overscroll-contain px-4 pb-4">
        <div className="relative mt-1">
          {img && <Image src={imgUrl(img)} alt={p.nombre} width={720} height={540} sizes="(max-width: 576px) 92vw, 540px" className="aspect-[4/3] w-full rounded-[1.6rem] object-cover" />}
          <DrawerClose aria-label="Cerrar" className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-crema/90 text-chocolate">
            <X className="size-5" aria-hidden />
          </DrawerClose>
        </div>
        <DrawerTitle className="mt-4 font-display text-[2.1rem] leading-none font-normal text-chocolate">{p.nombre}</DrawerTitle>
        <DrawerDescription className="mt-2 text-[1rem] text-chocolate-suave">
          {p.desc}
          {p.quekes ? ` · ${p.quekes} quekes` : ""}
        </DrawerDescription>

        {conTamano && (
          <div className="mt-5">
            <Segmento id="hoja-tam" label="Tamaño" valor={tam} onCambio={setTam} opciones={[["personal", "Personal · 7"], ["compartir", "Compartir · 12"]]} />
          </div>
        )}

        {p.opciones &&
          GRUPOS.map(([g, titulo]) => (
            <fieldset key={g} className="mt-6">
              <legend className="flex w-full items-center justify-between font-semibold">
                {titulo}
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${opc[g] ? "bg-menta text-chocolate" : "bg-accion/12 text-accion"}`}>{opc[g] ? "Listo" : "Elige 1"}</span>
              </legend>
              <div role="radiogroup" aria-label={titulo} className="mt-2.5 flex flex-wrap gap-1.5">
                {OPCIONES_COQUETAS[g].map((o) => (
                  <Chip key={o} rol="radio" activo={opc[g] === o} onClick={() => setOpc((s) => ({ ...s, [g]: o }))}>
                    {o}
                  </Chip>
                ))}
              </div>
            </fieldset>
          ))}

        {p.id === "armalo" && (
          <fieldset className="mt-6">
            <legend className="font-semibold">Tus adiciones</legend>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {ADIC_PLANA.map((a) => (
                <Chip key={a.nombre} rol="checkbox" activo={adic.includes(a.nombre)} onClick={() => setAdic((s) => (s.includes(a.nombre) ? s.filter((x) => x !== a.nombre) : [...s, a.nombre]))}>
                  {a.nombre} <span className="opacity-70">+{cop(a.precio).replace("$ ", "$")}</span>
                </Chip>
              ))}
            </div>
          </fieldset>
        )}

        <label className="mt-6 block font-semibold" htmlFor="nota">
          Nota para la cocina <span className="font-normal text-chocolate-suave">(opcional)</span>
        </label>
        <textarea
          id="nota"
          value={nota}
          onChange={(e) => setNota(e.target.value)}
          maxLength={160}
          rows={2}
          placeholder="Ej.: sin banano, fruta de la crepe: fresa"
          className="mt-2 w-full resize-none rounded-[1rem] border-2 border-chocolate/15 bg-white/60 px-3 py-2 text-base placeholder:text-chocolate-suave/70"
        />
      </div>

      {/* Pie fijo: cantidad, total y pedido. */}
      <div className="border-t-2 border-dashed border-chocolate/12 bg-crema px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
        {faltan.length > 0 && <p className="mb-2 text-sm font-medium text-accion">Falta elegir: {faltan.join(", ")}.</p>}
        <div className="flex items-center gap-3">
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
          <a
            href={faltan.length ? undefined : `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(mensaje)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={faltan.length > 0}
            onClick={(e) => faltan.length && e.preventDefault()}
            className="flex min-h-12 flex-1 items-center justify-between gap-2 rounded-full bg-accion px-5 font-semibold text-crema transition-opacity duration-200 aria-disabled:opacity-45"
          >
            <span className="inline-flex items-center gap-2">
              <MessageCircle className="size-5" aria-hidden /> Pedir
            </span>
            <Precio valor={total} className="font-bold" />
          </a>
        </div>
      </div>
    </>
  );
}
