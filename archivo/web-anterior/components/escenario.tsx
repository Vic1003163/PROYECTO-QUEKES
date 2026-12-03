"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { ChevronDown, ChevronUp, MapPin, MessageCircle, Star } from "lucide-react";
import { Drawer, DrawerContent } from "@/components/ui/drawer";
import { HojaProducto } from "@/components/carta";
import { FormaFlotante } from "@/components/formas";
import { cop, imgUrl, MENU, NEGOCIO, type Producto } from "@/lib/menu";

/*
 * El escenario: toda la historia vive en una sola pantalla fija (sticky) y el scroll avanza
 * de escena en escena, en ambos sentidos. Cada escena se sostiene un momento y el paso a la
 * siguiente lleva una curva suave. El bowl nunca se corta: viaja de pose en pose.
 * Ritmo tomado de la plantilla Florilegium (sceneCoord + hold + suavizado exponencial).
 */

const TODOS = MENU.flatMap((c) => c.productos);
const P = (id: string) => TODOS.find((p) => p.id === id)!;
const ESTRELLAS = [P("cream"), P("krispy"), P("frutal"), P("coquetas")];
const LLEVA: Record<string, string> = {
  cream: "Helado, Oreo y salsa de chocolate",
  krispy: "Masmelo derretido y Choco Krispis",
  frutal: "Fresa, banano, mango y kiwi",
  coquetas: "Salsa, premium y clásica a tu gusto",
};

// 0 inicio · 1 qué es · 2 momento · 3-6 más pedidos · 7 local
const N = 8;
const S_SPEC = 3;
const S_LOCAL = 7;
const SCENE_SCROLL = 0.9; // alturas de pantalla de scroll por escena
const HOLD = 0.34;

const FONDOS = ["#fbb273", "#fef5e7", "#8cc2b4", "#3a2418", "#3a2418", "#3a2418", "#3a2418", "#fbb273"];
// Poses del bowl por escena: x (vw), y (svh), escala, giro (grados).
const POSES: [number, number, number, number][] = [
  [0, 4, 1, -4],
  [24, -24, 0.5, 8],
  [0, 12, 0.78, -6],
  [0, -12, 0.92, -4],
  [0, -12, 0.92, 4],
  [0, -12, 0.92, -4],
  [0, -12, 0.92, 4],
  [-27, -27, 0.4, -10],
];

const clamp01 = (x: number) => (x <= 0 ? 0 : x > 1 ? 1 : x);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const sceneCoord = (p: number) => {
  const t = clamp01(p) * (N - 1);
  const i = Math.min(Math.floor(t), N - 2);
  const h = HOLD / 2;
  return i + easeInOut(clamp01((t - i - h) / (1 - 2 * h)));
};
const IDX = Array.from({ length: N }, (_, i) => i);

/** Presencia de un bloque que vive en las escenas a..b: entra, se sostiene y sale. */
function usePresencia(c: MotionValue<number>, a: number, b = a) {
  const opacity = useTransform(c, [a - 0.5, a - 0.12, b + 0.12, b + 0.5], [0, 1, 1, 0]);
  const y = useTransform(c, [a - 0.5, a - 0.12, b + 0.12, b + 0.5], [36, 0, 0, -36]);
  const filter = useTransform(c, [a - 0.5, a - 0.15, b + 0.15, b + 0.5], ["blur(8px)", "blur(0px)", "blur(0px)", "blur(8px)"]);
  return { opacity, y, filter };
}

function Bloque({ c, a, b, activo, className, children }: { c: MotionValue<number>; a: number; b?: number; activo: boolean; className?: string; children: React.ReactNode }) {
  const st = usePresencia(c, a, b);
  return (
    <motion.div style={st} aria-hidden={!activo} inert={!activo} className={`absolute ${className ?? ""}`}>
      {children}
    </motion.div>
  );
}

/** Foto de un producto dentro del bowl viajero; aparece solo en su escena. */
function FotoEstrella({ c, i, uuid }: { c: MotionValue<number>; i: number; uuid: string }) {
  const s = S_SPEC + i;
  const opacity = useTransform(c, i === 0 ? [S_SPEC + 0.5, S_SPEC + 0.75] : [s - 0.75, s - 0.5, s + 0.5, s + 0.75], i === 0 ? [1, 0] : [0, 1, 1, 0]);
  return (
    <motion.div className="absolute inset-0" style={{ opacity }}>
      <Image src={imgUrl(uuid)} alt="" fill sizes="(max-width: 600px) 64vw, 360px" className="object-cover" />
    </motion.div>
  );
}

export function Escenario() {
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const c = useMotionValue(0);
  const [escena, setEscena] = useState(0);
  const [intro, setIntro] = useState<"pendiente" | "corriendo" | "lista">("pendiente");
  const [conteo, setConteo] = useState(0);
  const [hoja, setHoja] = useState<Producto | null>(null);
  const [hojaAbierta, setHojaAbierta] = useState(false);

  // Bucle: scroll → coordenada de escena, suavizado (inercia) sin secuestrar el scroll.
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let actual = c.get();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const el = root.current;
      if (!el) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const r = el.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      const objetivo = sceneCoord(travel > 0 ? -r.top / travel : 0);
      const k = reduce ? 1 : 1 - Math.exp(-dt * 8);
      actual += (objetivo - actual) * k;
      if (Math.abs(objetivo - actual) < 1e-4) actual = objetivo;
      if (actual !== c.get()) c.set(actual);
      const e = Math.round(actual);
      setEscena((prev) => (prev === e ? prev : e));
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [c, reduce]);

  // Precarga: el wordmark crece y el contador sube 000 → 100. Una vez por sesión; se salta con reducir movimiento.
  useEffect(() => {
    let visto = false;
    try {
      visto = sessionStorage.getItem("quekes-intro") === "1";
    } catch {}
    const saltar = reduce || visto || window.scrollY > 40;
    let t0 = 0;
    let raf = 0;
    const tick = (t: number) => {
      if (saltar) return setIntro("lista");
      if (!t0) {
        t0 = t;
        setIntro("corriendo");
      }
      const v = Math.min(100, Math.round(((t - t0) / 1600) * 100));
      setConteo(v);
      if (v < 100) raf = requestAnimationFrame(tick);
      else window.setTimeout(() => setIntro("lista"), 250);
    };
    raf = requestAnimationFrame(tick);
    try {
      sessionStorage.setItem("quekes-intro", "1");
    } catch {}
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  const ir = (i: number) => {
    const el = root.current;
    if (!el) return;
    const destino = Math.max(0, Math.min(N - 1, i));
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    // Apunta al centro de la pausa de la escena para que llegue quieta.
    window.scrollTo({ top: top + (destino / (N - 1)) * travel, behavior: reduce ? "auto" : "smooth" });
  };

  const fondo = useTransform(c, IDX, FONDOS);
  const bx = useTransform(c, IDX, POSES.map((p) => `${p[0]}vw`));
  const by = useTransform(c, IDX, POSES.map((p) => `${p[1]}svh`));
  const bs = useTransform(c, IDX, POSES.map((p) => p[2]));
  const br = useTransform(c, IDX, POSES.map((p) => p[3]));
  const wordmark = useTransform(c, [0, 0.6], [1, 0]);
  const wordmarkY = useTransform(c, [0, 0.6], ["0svh", "-14svh"]);
  const enEstrellas = escena >= S_SPEC && escena < S_LOCAL;
  const estrella = ESTRELLAS[Math.min(3, Math.max(0, escena - S_SPEC))];

  return (
    <div ref={root} style={{ height: `calc(100svh * ${(1 + (N - 1) * SCENE_SCROLL).toFixed(2)})` }} className="relative">
      <motion.div style={{ backgroundColor: fondo }} className="sticky top-0 h-svh overflow-hidden">
        <h1 className="sr-only">QUEKES: mini pancakes en bowl, hechos al momento en Popayán</h1>

        {/* Formas del mural: viven en todo el escenario y derivan solas. */}
        <FormaFlotante forma="flor" className="top-[14%] -left-5 size-16 text-menta" duracion={8} />
        <FormaFlotante forma="asterisco" className="top-[22%] right-4 size-9 text-coral" duracion={6} retraso={0.6} />
        <FormaFlotante forma="mancha" className="top-[52%] -left-12 size-24 text-crema/60" duracion={9} retraso={1.2} />
        <FormaFlotante forma="zigzag" className="top-[40%] left-3 h-5 w-14 text-coral" duracion={6.5} retraso={1.8} />

        {/* Wordmark del cliente detrás del bowl en el inicio (su fondo durazno coincide con el escenario). */}
        <motion.div style={{ opacity: wordmark, y: wordmarkY }} className="pointer-events-none absolute inset-x-0 top-[9svh] flex justify-center" aria-hidden>
          <div className="relative aspect-square w-[88vw] max-w-[440px] overflow-hidden">
            <Image src="/marca/wordmark.webp" alt="" fill preload sizes="(max-width: 500px) 88vw, 440px" className="scale-[1.16] object-contain" />
          </div>
        </motion.div>

        {/* Escena 2: palabras gigantes detrás del bowl. */}
        <Bloque c={c} a={2} activo={escena === 2} className="inset-x-0 top-[9svh] px-4">
          <p className="font-display text-[clamp(3.6rem,17vw,8rem)] leading-[0.9] tracking-[-0.02em] text-chocolate">
            Hechos
            <br />
            <span className="pl-[18vw]">al momento,</span>
          </p>
        </Bloque>

        {/* El bowl viajero: un solo objeto de principio a fin. */}
        <motion.div
          style={{ x: bx, y: by, scale: bs, rotate: br }}
          className="pointer-events-none absolute top-1/2 left-1/2 z-10 -mt-[min(32vw,180px)] -ml-[min(32vw,180px)] size-[min(64vw,360px)]"
        >
          {/* shortcut: placa con foto cuadrada de OlaClick; con el PNG recortado o el video del bowl se quita el marco. */}
          <div className="relative size-full overflow-hidden rounded-[2.4rem] border-[6px] border-crema shadow-[0_28px_50px_-18px_rgba(60,22,4,0.6)]">
            <Image src={imgUrl(ESTRELLAS[0].img!)} alt="" fill preload sizes="(max-width: 600px) 64vw, 360px" className="object-cover" />
            {ESTRELLAS.map((p, i) => (
              <FotoEstrella key={p.id} c={c} i={i} uuid={p.img!} />
            ))}
          </div>
        </motion.div>

        {/* Escena 0: inicio. */}
        <Bloque c={c} a={0} activo={escena === 0} className="inset-x-0 bottom-0 z-20 mx-auto max-w-xl px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <p className="font-mano text-[2rem] leading-none text-chocolate">Panquekes que despiertan sonrisas.</p>
          <p className="mt-2 max-w-[32ch] text-[1.05rem] leading-snug font-medium text-chocolate-suave">Mini pancakes esponjosos en bowl, con crema de la casa, fruta y chocolate. Hechos en Popayán.</p>
          <div className="mt-4 flex gap-2">
            <a href="#menu" className="inline-flex min-h-12 items-center rounded-full bg-chocolate px-5 font-semibold text-crema active:scale-95">
              Ver la carta
            </a>
            <button type="button" onClick={() => ir(S_SPEC)} className="inline-flex min-h-12 items-center rounded-full bg-crema/80 px-5 font-semibold text-chocolate active:scale-95">
              Los más pedidos
            </button>
          </div>
        </Bloque>

        {/* Escena 1: qué es un queke. */}
        <Bloque c={c} a={1} activo={escena === 1} className="inset-x-0 bottom-0 z-20 mx-auto max-w-xl px-5 pb-12">
          <p className="font-display text-[clamp(2.3rem,10.5vw,3.8rem)] leading-[1.02] text-chocolate">Un queke es un mini pancake esponjoso.</p>
          <ul className="mt-5 flex flex-wrap gap-2 text-[0.95rem] font-semibold">
            {["Hecho al momento", "En bowl", "Con crema de la casa", "Personal o para compartir"].map((t, i) => (
              <li key={t} className={`rounded-full px-3.5 py-1.5 ${i === 0 ? "bg-accion text-crema" : "border-2 border-chocolate/15 text-chocolate"}`}>
                {t}
              </li>
            ))}
          </ul>
        </Bloque>

        {/* Escena 2: cierre de la frase. */}
        <Bloque c={c} a={2} activo={escena === 2} className="inset-x-0 bottom-0 z-20 px-4 pb-10 text-right">
          <p className="font-display text-[clamp(3.6rem,17vw,8rem)] leading-[0.9] tracking-[-0.02em] text-chocolate">en bowl.</p>
        </Bloque>

        {/* Escenas 3-6: los más pedidos, como especímenes sobre chocolate. */}
        {ESTRELLAS.map((p, i) => (
          <Bloque key={p.id} c={c} a={S_SPEC + i} activo={escena === S_SPEC + i} className="inset-x-0 bottom-0 z-20 mx-auto max-w-xl px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-crema">
            <p className="font-semibold tabular-nums text-crema/75">
              0{i + 1} / 04 · {p.quekes ? "Fresas" : "Quekes"}
            </p>
            <h2 className="mt-1 font-display text-[clamp(2.9rem,14vw,5rem)] leading-[0.9]">{p.quekes ? p.nombre : `Queke ${p.nombre}`}</h2>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[0.98rem]">
              <dt className="text-crema/70">Lleva</dt>
              <dd className="font-medium">{LLEVA[p.id]}</dd>
              <dt className="text-crema/70">Tamaño</dt>
              <dd className="font-medium">{p.precioCompartir ? "7 quekes · o 12 para compartir" : `${p.quekes} quekes en vaso`}</dd>
              <dt className="text-crema/70">Precio</dt>
              <dd className="font-bold text-durazno">{p.precioCompartir ? `${cop(p.precio)} · ${cop(p.precioCompartir)}` : cop(p.precio)}</dd>
            </dl>
            <div className="mt-4 flex flex-col gap-3">
              <div className="flex gap-1.5">
                {ESTRELLAS.map((q, k) => (
                  <button key={q.id} type="button" aria-label={`Ver ${q.nombre}`} aria-current={k === i ? "true" : undefined} onClick={() => ir(S_SPEC + k)} className="relative size-11 overflow-hidden rounded-xl ring-2 ring-transparent aria-[current=true]:ring-durazno">
                    <Image src={imgUrl(q.img!)} alt="" fill sizes="44px" className="object-cover" />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setHoja(p);
                  setHojaAbierta(true);
                }}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-durazno px-5 font-semibold text-chocolate active:scale-95"
              >
                <MessageCircle className="size-5" aria-hidden /> Ver detalle y pedir
              </button>
            </div>
          </Bloque>
        ))}

        {/* Escena 7: el local. */}
        <Bloque c={c} a={S_LOCAL} activo={escena === S_LOCAL} className="inset-x-0 bottom-0 z-20 mx-auto max-w-xl px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.8rem] shadow-[0_20px_40px_-18px_rgba(60,22,4,0.55)]">
            <Image src="/marca/08-interior-mostrador.webp" alt="El local de QUEKES por dentro: mostrador naranja, butacos de madera y mural" fill sizes="(max-width: 600px) 92vw, 540px" className="object-cover" />
          </div>
          <h2 className="mt-4 font-display text-[clamp(2.6rem,12vw,4rem)] leading-none text-chocolate">Ven al local</h2>
          <p className="mt-1 font-medium text-chocolate-suave">{NEGOCIO.direccion}</p>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("QUEKES " + NEGOCIO.direccion)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-12 items-center gap-2 rounded-full bg-chocolate px-5 font-semibold text-crema active:scale-95"
          >
            <MapPin className="size-5" aria-hidden /> Cómo llegar
          </a>
        </Bloque>

        {/* Barra superior: estado, calificación y navegación ↑ ↓ entre escenas. */}
        <header className="absolute inset-x-0 top-0 z-30 mx-auto flex max-w-xl items-center justify-between gap-2 px-4 pt-4 text-sm font-semibold text-chocolate">
          <span className="inline-flex items-center gap-2 rounded-full bg-crema/85 px-3 py-1.5">
            <span className="size-2 rounded-full bg-accion" aria-hidden />
            Pedidos para luego
          </span>
          <a href={NEGOCIO.resenas} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-crema/85 px-3 py-1.5">
            <Star className="size-4 fill-accion text-accion" aria-hidden />
            {NEGOCIO.rating}
          </a>
        </header>
        <nav aria-label="Escenas" className="absolute top-1/2 right-2.5 z-30 flex -translate-y-1/2 flex-col items-center gap-1.5">
          <button type="button" aria-label="Escena anterior" disabled={escena <= 0} onClick={() => ir(escena - 1)} className="grid size-9 place-items-center rounded-full bg-crema/85 text-chocolate disabled:opacity-40">
            <ChevronUp className="size-4" aria-hidden />
          </button>
          {IDX.map((i) => (
            <button key={i} type="button" aria-label={`Ir a la escena ${i + 1}`} aria-current={escena === i ? "step" : undefined} onClick={() => ir(i)} className="grid size-5 place-items-center">
              <span className={`block rounded-full transition-all duration-300 ${escena === i ? "h-4 w-1.5 bg-accion" : "size-1.5 bg-chocolate/35"} ${enEstrellas && escena !== i ? "bg-crema/45" : ""}`} />
            </button>
          ))}
          <button type="button" aria-label="Escena siguiente" disabled={escena >= N - 1} onClick={() => ir(escena + 1)} className="grid size-9 place-items-center rounded-full bg-crema/85 text-chocolate disabled:opacity-40">
            <ChevronDown className="size-4" aria-hidden />
          </button>
        </nav>

        <p className="sr-only" aria-live="polite">
          {enEstrellas ? `Más pedido: ${estrella.nombre}, ${cop(estrella.precio)}` : ""}
        </p>
      </motion.div>

      {/* Precarga. */}
      {intro === "corriendo" && (
        <motion.div initial={{ opacity: 1 }} animate={{ opacity: conteo >= 100 ? 0 : 1 }} transition={{ duration: 0.25 }} className="fixed inset-0 z-50 grid place-items-center bg-durazno">
          <motion.div initial={{ scale: 0.55, rotate: -8 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 90, damping: 12 }} className="relative aspect-square w-[62vw] max-w-[300px] overflow-hidden">
            <Image src="/marca/wordmark.webp" alt="QUEKES" fill preload sizes="300px" className="scale-[1.16] object-contain" />
          </motion.div>
          <div className="absolute inset-x-0 bottom-10 flex items-center justify-between px-6 font-semibold text-chocolate">
            <span className="tabular-nums">{String(conteo).padStart(3, "0")}</span>
            <button type="button" onClick={() => setIntro("lista")} className="min-h-11 rounded-full px-3 underline underline-offset-4">
              Saltar intro
            </button>
          </div>
        </motion.div>
      )}

      <Drawer open={hojaAbierta} onOpenChange={setHojaAbierta} showSwipeHandle>
        <DrawerContent className="mx-auto max-w-xl bg-crema text-chocolate">{hoja && <HojaProducto key={hoja.id} p={hoja} tamInicial="personal" />}</DrawerContent>
      </Drawer>
    </div>
  );
}
