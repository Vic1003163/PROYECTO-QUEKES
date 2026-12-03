"use client";

import { useReducir } from "@/lib/usar-reducir";
import { IconoWhatsapp } from "@/components/iconos/icono-whatsapp";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Hand, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer";
import { ADICIONES, cop, GRUPOS_ADICIONES, imgUrl, MENU, OPCIONES_COQUETAS, precioAdicion, TAMANOS, type Producto, type Tamano } from "@/contenido/menu";
import { mensajeSorpresa, whatsapp } from "@/contenido/negocio";
import { useCarrito } from "@/components/pedido/carrito";
import PolaroidLineCarousel from "@/components/ui/polaroid-line-carousel";
import { TendederoVivo } from "@/components/galeria/tendedero-vivo";
import { LluviaQuekes } from "@/components/carta/lluvia-quekes";
import { DiaTextReveal } from "@/components/ui/dia-text-reveal";

// La carta. Firma: las pestañas son el mostrador naranja de listones del local.
// Quekes, fresas, crepes y sorpresas cuelgan de un tendedero de polaroids; bebidas es carta clásica y adiciones, chips.
// (El 2026-11-29 se probó una cuadrícula de tarjetas y el usuario pidió volver al tendedero.)

const TABS = [...MENU.map((c) => ({ id: c.id, nombre: c.nombre })), { id: "adiciones", nombre: "Adiciones" }];
const ARMALO = MENU.flatMap((c) => c.productos).find((p) => p.id === "armalo")!;
// Todos los productos con foto en un solo tendedero, en el orden de las pestañas; bebidas y adiciones van en lista.
const SIN_TENDEDERO = ["bebidas", "adiciones"];
const TENDEDERO = MENU.filter((c) => !SIN_TENDEDERO.includes(c.id)).flatMap((c) => c.productos.map((p) => ({ p, cat: c.id })));
const primeroDe = (cat: string) => TENDEDERO.findIndex((x) => x.cat === cat);
// Color del nombre grande detrás del tendedero: uno de la marca por categoría, al 50 % (como en "Los más pedidos").
const ADIC_PLANA = ADICIONES.flatMap((g) => g.items.map((n) => ({ nombre: n, precio: g.precio })));
// Revisión: cada adición de la carta debe estar en un grupo de la cuadrícula; si no, no se vería.
console.assert(
  ADIC_PLANA.every((a) => GRUPOS_ADICIONES.some((g) => g.items.includes(a.nombre))) && GRUPOS_ADICIONES.flatMap((g) => g.items).length === ADIC_PLANA.length,
  "GRUPOS_ADICIONES no coincide con ADICIONES",
);

/** Cuadrícula de adiciones por grupo: cada tarjeta muestra nombre y precio, y su botón + se vuelve ✓ al elegirla. */
function CuadriculaAdiciones({ elegidas, onCambio }: { elegidas: string[]; onCambio: (cambio: (actuales: string[]) => string[]) => void }) {
  return (
    <div className="@container space-y-5">
      {GRUPOS_ADICIONES.map((g) => (
        <div key={g.nombre}>
          <p className="font-maquina text-[0.8rem] tracking-[0.16em] text-chocolate-suave uppercase">{g.nombre}</p>
          <ul className="mt-2 grid grid-cols-2 gap-2 @md:grid-cols-3">
            {g.items.map((n) => {
              const activa = elegidas.includes(n);
              return (
                <li key={n}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={activa}
                    onClick={() => onCambio((s) => (s.includes(n) ? s.filter((x) => x !== n) : [...s, n]))}
                    className="flex min-h-14 w-full items-center justify-between gap-2 rounded-[1rem] border-2 border-chocolate/12 bg-crema px-3 py-2 text-left transition-colors aria-checked:border-accion aria-checked:bg-accion/10"
                  >
                    <span className="min-w-0">
                      <span className="block text-[0.98rem] leading-tight font-semibold">{n}</span>
                      <span className="block text-[0.9rem] text-chocolate-suave tabular-nums">+{cop(precioAdicion(n))}</span>
                    </span>
                    <span aria-hidden className={`grid size-8 shrink-0 place-items-center rounded-full transition-colors ${activa ? "bg-accion text-crema" : "bg-chocolate/8 text-chocolate"}`}>
                      {activa ? <Check className="size-4" /> : <Plus className="size-4" />}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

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
          transition={{ type: "spring", bounce: 0, duration: 0.35 }}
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
        <button key={v} type="button" role="radio" aria-checked={valor === v} onClick={() => onCambio(v)} className="relative min-h-10 rounded-full px-4 transition-colors duration-150 aria-checked:text-crema">
          {valor === v && <motion.span layoutId={`seg-${id}`} className="absolute inset-0 rounded-full bg-chocolate" transition={{ type: "spring", bounce: 0, duration: 0.35 }} />}
          <span className="relative">{texto}</span>
        </button>
      ))}
    </div>
  );
}

export function Carta() {
  const reduce = useReducir();
  const [tab, setTab] = useState(TABS[0].id);
  const [tam, setTam] = useState<Tamano>("personal");
  const [abierto, setAbierto] = useState(false);
  const [sel, setSel] = useState<Producto | null>(null);
  const [adicTab, setAdicTab] = useState<string[]>([]);
  const sumaTab = adicTab.reduce((s, n) => s + precioAdicion(n), 0);
  const categoria = MENU.find((c) => c.id === tab);
  const [activa, setActiva] = useState(0);
  const [irA, setIrA] = useState<{ index: number }>();
  const elegido = TENDEDERO[activa].p;
  const tabs = useRef<HTMLDivElement>(null);

  // El producto del medio decide la pestaña: al pasar de "Quekes" a "Fresas", la pestaña cambia sola.
  // Pero si el tendedero viaja porque se tocó una pestaña, los productos por los que pasa no cambian nada (antes la
  // pestaña y el nombre grande saltaban por Fresas, Sorpresas… hasta llegar; corregido el 2026-11-30).
  const destino = useRef<number | null>(null);
  const alCambiar = useCallback((i: number) => {
    if (destino.current !== null) {
      if (i !== destino.current) return;
      destino.current = null;
    }
    setActiva(i);
    setTab(TENDEDERO[i].cat);
  }, []);

  // La pestaña activa se centra en la barra (solo de lado; la página no se mueve).
  useEffect(() => {
    const barra = tabs.current;
    const b = document.getElementById(`tab-${tab}`);
    if (barra && b) barra.scrollTo({ left: b.offsetLeft - (barra.clientWidth - b.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, [tab, reduce]);

  const abrir = (p: Producto) => {
    setSel(p);
    setAbierto(true);
  };

  return (
    <section id="menu" aria-labelledby="carta-titulo" className="relative bg-[linear-gradient(to_bottom,transparent,color-mix(in_srgb,var(--crema)_55%,transparent)_10rem)] pb-24 [--alto-tendedero:490px] sm:[--alto-tendedero:min(62svh,560px)]">
      <div className="mx-auto max-w-xl px-4 pt-10 sm:pt-20">
        <h2 id="carta-titulo" className="titulo-seccion text-chocolate">
          <DiaTextReveal text="La carta" />
        </h2>
      </div>

      {/* Pestañas: el mostrador. El indicador de listones se desliza a la categoría activa. */}
      <nav aria-label="Categorías de la carta" className="sticky top-14 z-30 mt-5 bg-crema py-1 after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-4 after:bg-gradient-to-b after:from-crema after:to-transparent">
        <div ref={tabs} role="tablist" className="mx-auto flex max-w-xl gap-2.5 overflow-x-auto px-4 py-2.5 [scrollbar-width:none] max-sm:pr-10 max-sm:[mask-image:linear-gradient(to_right,#000_calc(100%-2.5rem),transparent)] sm:w-fit sm:max-w-none">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls="panel-carta"
              onClick={() => {
                setTab(t.id);
                if (!SIN_TENDEDERO.includes(t.id)) {
                  const i = primeroDe(t.id);
                  destino.current = i;
                  setActiva(i);
                  setIrA({ index: i });
                  setTimeout(() => { if (destino.current === i) destino.current = null; }, 2000); // por si nunca llega el aviso de llegada
                }
                // Si ya se había bajado dentro de la carta (p. ej. por la lista de Adiciones), se vuelve al comienzo de la pestaña:
                // si no, al pasar a una pestaña más corta la página quedaba en la sección siguiente (error corregido el 2026-11-30).
                const panel = document.getElementById("panel-carta");
                const tope = tabs.current?.parentElement?.getBoundingClientRect().bottom ?? 0;
                if (panel && panel.getBoundingClientRect().top < tope) window.scrollTo({ top: panel.getBoundingClientRect().top + window.scrollY - tope });
              }}
              className="neu-tab relative min-h-11 shrink-0 rounded-[16px] bg-crema px-4 font-semibold text-chocolate focus-visible:outline-offset-[-3px]"
            >
              {tab === t.id && (
                <motion.span
                  layoutId="mostrador"
                  className="neu-activa absolute inset-0 rounded-[16px]"
                  transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                />
              )}
              <span className="relative">{t.nombre}</span>
            </button>
          ))}
        </div>
      </nav>

      <div id="panel-carta" role="tabpanel" aria-labelledby={`tab-${tab}`} className={`mx-auto max-w-xl px-4 ${tab === "adiciones" ? "lg:max-w-6xl" : ""} `}>
        <div className="pt-4">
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
              // Computador: el video fijo en 2/3 a la izquierda y la lista en el tercio derecho (components/lluvia-quekes.tsx).
              <LluviaQuekes>
                <p className="text-[1rem] leading-snug text-chocolate-suave">
                  Las adiciones van en el <b className="text-chocolate">Ármalo tú mismo</b>: base con crema de la casa desde {cop(ARMALO.precio)} y le sumas las que quieras. Toca <b className="text-chocolate">+</b> para elegirlas.
                </p>
                <div className="mt-5">
                  <CuadriculaAdiciones elegidas={adicTab} onCambio={setAdicTab} />
                </div>
                {/* Resumen fijo: se ve mientras se baja por la lista y lleva al Ármalo con lo elegido. */}
                <div className="sticky bottom-24 z-10 mt-6 sm:bottom-6">
                  <button type="button" onClick={() => abrir(ARMALO)} className="flex min-h-14 w-full items-center justify-between gap-3 neu-boton rounded-full px-6 font-semibold">
                    <span className="inline-flex items-center gap-2 whitespace-nowrap">
                      <Plus className="size-5" aria-hidden />
                      {adicTab.length ? `Mi bowl · ${adicTab.length} ${adicTab.length === 1 ? "adición" : "adiciones"}` : "Arma tu bowl"}
                    </span>
                    <span className="font-bold whitespace-nowrap tabular-nums">{cop(ARMALO.precio + sumaTab)}</span>
                  </button>
                </div>
              </LluviaQuekes>
            )}
        </div>
      </div>

      {/* Las categorías con foto cuelgan de un tendedero; el botón abre la hoja del producto del medio. */}
      {!SIN_TENDEDERO.includes(tab) && (
        <>
          <TendederoVivo>
          <PolaroidLineCarousel
            slides={TENDEDERO.map(({ p, cat }) => {
              const grande = cat === "quekes" && tam === "compartir";
              return {
                image: imgUrl(grande && p.imgCompartir ? p.imgCompartir : p.img!),
                title: p.nombre,
                caption: p.desc,
                alt: p.nombre,
              };
            })}
            onChange={alCambiar}
            onAbrir={(i) => abrir(TENDEDERO[i].p)}
            irA={irA}
            autoplay={0}
            height="var(--alto-tendedero)"
            anchoCelular={0.58}
            background="transparent"
            ink="var(--chocolate)"
            cuerda={0.06}
            string="#b4844d"
            ariaLabel="La carta"
            labels={{ previous: "Anterior", next: "Siguiente", status: (i, n, t) => `Producto ${i} de ${n}${t ? `: ${t}` : ""}` }}
          />
          </TendederoVivo>
          {/* El tamaño (Quekes) y la nota (Sorpresas) van aquí abajo y no arriba del tendedero: arriba empujaban la cuerda
              y esta saltaba al cambiar de pestaña (corregido el 2026-11-30). */}
          {TENDEDERO[activa].cat === "quekes" && (
            <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 px-[clamp(16px,4vw,56px)]">
              <Segmento id="tam" label="Tamaño de los quekes" valor={tam} onCambio={setTam} opciones={[["personal", "Personal"], ["compartir", "Para compartir"]]} />
              <p className="text-[0.95rem] text-chocolate-suave">{TAMANOS[tam]}</p>
            </div>
          )}
          {TENDEDERO[activa].cat === "sorpresas" && (
            <p className="mb-4 px-[clamp(16px,4vw,56px)] text-[0.95rem] text-chocolate-suave">Incluyen jugo de naranja, bolsita, globo con helio y tarjeta. Agéndalos con anticipación.</p>
          )}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 px-[clamp(16px,4vw,56px)]">
            <p className="font-display text-[2rem] leading-none text-chocolate tabular-nums">
              {TENDEDERO[activa].cat === "quekes" ? (
                cop(tam === "compartir" ? elegido.precioCompartir! : elegido.precio)
              ) : (
                <>
                  {elegido.precioCompartir && <span className="mr-1.5 align-middle font-sans text-base text-chocolate-suave">desde</span>}
                  {cop(elegido.precio)}
                </>
              )}
            </p>
            <p className="inline-flex items-center gap-2 text-[1rem] font-semibold text-accion">
              <Hand className="size-5" aria-hidden /> Toca la foto para verla en grande y elegir
            </p>
          </div>
        </>
      )}

      <Drawer open={abierto} onOpenChange={setAbierto} showSwipeHandle>
        <DrawerContent className="mx-auto max-w-xl bg-crema text-chocolate">
          {sel && <HojaProducto key={sel.id} p={sel} tamInicial={tam} adicInicial={sel.id === "armalo" ? adicTab : undefined} onListo={() => setAbierto(false)} />}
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

export function HojaProducto({ p, tamInicial, adicInicial, onListo }: { p: Producto; tamInicial: Tamano; adicInicial?: string[]; onListo: () => void }) {
  const { agregar } = useCarrito();
  const reduce = useReducir();
  const conTamano = p.precioCompartir != null;
  const [tam, setTam] = useState<Tamano>(tamInicial);
  const [cant, setCant] = useState(1);
  const [nota, setNota] = useState("");
  const [opc, setOpc] = useState<Partial<Record<Grupo, string>>>({});
  const [adic, setAdic] = useState<string[]>(adicInicial ?? []);

  const base = conTamano && tam === "compartir" ? p.precioCompartir! : p.precio;
  const extra = useMemo(() => adic.reduce((s, n) => s + precioAdicion(n), 0), [adic]);
  const total = (base + extra) * cant;
  const faltan = p.opciones ? GRUPOS.filter(([g]) => !opc[g]).map(([, t]) => t.toLowerCase()) : [];
  const img = conTamano && tam === "compartir" && p.imgCompartir ? p.imgCompartir : p.img;

  const esQueke = MENU[0].productos.includes(p);
  const esSorpresa = MENU.find((c) => c.id === "sorpresas")!.productos.includes(p);
  const detalle = [
    ...(conTamano ? [TAMANOS[tam]] : []),
    ...(p.opciones ? [`salsa ${opc.salsa}, premium ${opc.premium} y clásica ${opc.clasica}`] : []),
    ...(adic.length ? [`con ${adic.join(", ")}`] : []),
    ...(nota.trim() ? [`nota: ${nota.trim()}`] : []),
  ].join(" · ");
  const alCarrito = () => {
    if (faltan.length) return;
    agregar({ clave: `${p.id}|${detalle}`, nombre: `${esQueke ? "Queke " : ""}${p.nombre}`, detalle: detalle || undefined, precio: base + extra, cant, ref: { de: "carta", id: p.id, tam: conTamano ? tam : "personal", adic } });
    onListo();
  };

  return (
    <>
      {/* La foto queda fija arriba (no se va al bajar por las opciones) y cambia con el tamaño. */}
      <div className="relative mx-auto mt-1 aspect-square w-[calc(100%-2rem)] max-w-[min(100%,42svh)] shrink-0">
        {/* Al cambiar de tamaño, la foto nueva se funde sobre la anterior (sin fundido con "reducir movimiento"). */}
        <AnimatePresence initial={false}>
          {img && (
            <motion.div key={img} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.25, ease: "easeOut" }}>
              <Image src={imgUrl(img)} alt={`${p.nombre}${conTamano ? ` · ${TAMANOS[tam]}` : ""}`} width={900} height={900} sizes="(max-width: 576px) 92vw, 540px" className="size-full rounded-[28px] object-cover" />
            </motion.div>
          )}
        </AnimatePresence>
        <DrawerClose aria-label="Cerrar" className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-crema/90 text-chocolate">
          <X className="size-5" aria-hidden />
        </DrawerClose>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4">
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
            <legend className="font-semibold">
              Tus adiciones {adic.length > 0 && <span className="font-normal text-chocolate-suave">· {adic.length} elegidas</span>}
            </legend>
            <div className="mt-3">
              <CuadriculaAdiciones elegidas={adic} onCambio={setAdic} />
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
          {esSorpresa ? (
            <a
              href={whatsapp(mensajeSorpresa(`${p.nombre} — ${cop(total)}${nota.trim() ? ` · nota: ${nota.trim()}` : ""}`))}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 flex-1 items-center justify-between gap-2 neu-boton rounded-full px-5 font-semibold"
            >
              <span className="inline-flex items-center gap-2">
                <IconoWhatsapp /> Agendar
              </span>
              <Precio valor={total} className="font-bold" />
            </a>
          ) : (
            <button
              type="button"
              onClick={alCarrito}
              aria-disabled={faltan.length > 0}
              className="flex min-h-12 flex-1 items-center justify-between gap-2 neu-boton rounded-full px-5 font-semibold aria-disabled:opacity-45"
            >
              <span className="inline-flex items-center gap-2">
                <ShoppingBag className="size-5" aria-hidden /> Agregar
              </span>
              <Precio valor={total} className="font-bold" />
            </button>
          )}
        </div>
      </div>
    </>
  );
}
