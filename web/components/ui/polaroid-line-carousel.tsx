"use client"

import * as React from "react"

/*
 * Polaroid Line Carousel — fotos instantáneas sujetas con pinzas a un tendedero que
 * cede en el medio. Arrastra el tendedero (o usa las flechas) y las fotos se deslizan por él,
 * balanceándose en las pinzas con la velocidad que les des y volviendo a su lugar con
 * un leve paso de más; incluso quietas, se mecen con la brisa. La del medio es la que
 * está a la vista.
 *
 * Arrastrar, hacer clic en una foto, ←/→ y autoplay. Un slide sin `image` recibe un
 * paisaje pintado, así que funciona sin ningún archivo.
 */

export type LandPalette = "dawn" | "alpine" | "dusk" | "mist"

export type Slide = {
  image?: string
  title?: string
  caption?: string
  alt?: string
  /** Paleta y semilla del paisaje pintado cuando `image` está vacío. */
  palette?: LandPalette
  seed?: number
}

export type PolaroidLineCarouselProps = {
  slides?: Slide[]
  /** Cualquier medida de CSS. Predeterminado: 100svh. */
  height?: number | string
  /** Ancho de una foto en px (se achica en espacios angostos). */
  cardWidth?: number
  /** Cuánto cede el tendedero en el medio, en px. */
  sag?: number
  /** A qué altura cuelga la cuerda, como parte del alto (0,2 = al 20 %). Agregado en QUEKES (2026-11-30). */
  cuerda?: number
  /** Cuánto se balancean las fotos; 0 las deja quietas. */
  swing?: number
  /** ms por foto; 0 desactiva el autoplay. Espera mientras alguien mueve el tendedero. */
  autoplay?: number
  /** Color del tendedero. */
  string?: string
  background?: string
  ink?: string
  /** Textos de los botones y del lector de pantalla. */
  labels?: Partial<PolaroidLineLabels>
  onChange?: (index: number) => void
  /** (Agregado para QUEKES) Cada objeto nuevo desliza el tendedero hasta esa foto, p. ej. al tocar una pestaña. */
  irA?: { index: number }
  /** (Agregado para QUEKES) Al tocar la foto que ya está en el medio, se abre ese producto. */
  onAbrir?: (index: number) => void
  /** (Agregado para QUEKES) En pantallas de menos de 640 px, ancho de la foto como fracción del ancho (p. ej. 0.58). */
  anchoCelular?: number
  className?: string
  style?: React.CSSProperties
  ariaLabel?: string
}

export type PolaroidLineLabels = {
  previous: string
  next: string
  /** El aviso del lector de pantalla: la foto a la vista (desde 1), el total y el título. */
  status: (index: number, total: number, title?: string) => string
}

const DEFAULT_LABELS: PolaroidLineLabels = {
  previous: "Anterior",
  next: "Siguiente",
  status: (index, total, title) => "Foto " + index + " de " + total + (title ? ": " + title : ""),
}

// #region lógica
export function wrap(i: number, n: number): number {
  return n ? ((i % n) + n) % n : 0
}

export function clamp(v: number, a: number, b: number): number {
  return Math.min(b, Math.max(a, v))
}

/** Altura de un tendedero que cede `sag` entre (0, y0) y (w, y0), en el punto x. */
export function stringY(x: number, w: number, y0: number, sag: number): number {
  const t = clamp(x / w, 0, 1)
  return y0 + 4 * sag * t * (1 - t)
}

/** Un paso de un resorte con amortiguamiento crítico hasta el objetivo. */
export function springStep(x: number, v: number, target: number, dt: number, k = 70): [number, number] {
  const c = 2 * Math.sqrt(k)
  const nv = v + (k * (target - x) - c * v) * dt
  return [x + nv * dt, nv]
}

/** Un paso del balanceo de una foto. lineVel es la velocidad de las fotos en el tendedero (px/s, + = hacia la derecha); la foto se queda atrás del movimiento, la gravedad la trae de vuelta y la fricción la amortigua. */
export function swingStep(a: number, w: number, lineVel: number, dt: number, gain: number): [number, number] {
  const nw = w + (-38 * a - 4.2 * w + lineVel * 0.0034 * gain) * dt
  return [clamp(a + nw * dt, -0.6, 0.6), nw]
}

/** Índice de la foto más cercana al medio para un desplazamiento del tendedero. */
export function nearestAt(off: number, spacing: number, n: number): number {
  return clamp(Math.round(off / spacing), 0, Math.max(0, n - 1))
}

export function pad2(n: number): string {
  return n < 10 ? "0" + n : String(n)
}

/** Cuánto está reducido o ampliado el elemento en la pantalla por un transform alrededor (1 sin transform). */
function screenScale(el: HTMLElement): number {
  return el.offsetWidth ? el.getBoundingClientRect().width / el.offsetWidth || 1 : 1
}
// #endregion lógica

/* ------------------------------------------------------- paisajes pintados */

const PALETTES = {
  dawn: { top: "#e7b7a5", bottom: "#f8e8d6", sun: "#fff4df", far: "#d2b2bb", near: "#3a2a3b", mist: "255,240,232" },
  alpine: { top: "#7ea5c8", bottom: "#e3ecf2", sun: "#ffffff", far: "#a9bfd0", near: "#1c3044", mist: "236,244,250" },
  dusk: { top: "#2a2450", bottom: "#ef8d60", sun: "#ffd9a6", far: "#93607c", near: "#18121f", mist: "255,196,160" },
  mist: { top: "#c4d0cb", bottom: "#eef1ec", sun: "#ffffff", far: "#aebcb5", near: "#2c3a33", mist: "246,248,245" },
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
function hexRgb(h: string): [number, number, number] {
  const v = parseInt(h.replace("#", ""), 16)
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255]
}
function mixRgb(a: string, b: string, t: number): string {
  const A = hexRgb(a)
  const B = hexRgb(b)
  return "rgb(" + A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",") + ")"
}

// Un paisaje de sierras en capas: el cielo, un sol bajo, cinco sierras perdiéndose en la
// niebla con bruma entre ellas, pinos en la más cercana y el grano de la película. Pintado una sola vez.
function paintLandscape(seed: number, palette: LandPalette, w = 1600, h = 1000): string {
  if (typeof document === "undefined") return ""
  const c = document.createElement("canvas")
  c.width = w
  c.height = h
  const g = c.getContext("2d")
  if (!g) return ""
  const P = PALETTES[palette] ?? PALETTES.dawn
  const r = mulberry32(seed * 104729 + 7)

  const sky = g.createLinearGradient(0, 0, 0, h * 0.72)
  sky.addColorStop(0, P.top)
  sky.addColorStop(1, P.bottom)
  g.fillStyle = sky
  g.fillRect(0, 0, w, h)
  const sx = w * (0.22 + r() * 0.56)
  const sy = h * (0.26 + r() * 0.16)
  const halo = g.createRadialGradient(sx, sy, 0, sx, sy, w * 0.45)
  halo.addColorStop(0, "rgba(" + hexRgb(P.sun).join(",") + ",.85)")
  halo.addColorStop(0.08, "rgba(" + hexRgb(P.sun).join(",") + ",.55)")
  halo.addColorStop(1, "rgba(" + hexRgb(P.sun).join(",") + ",0)")
  g.fillStyle = halo
  g.fillRect(0, 0, w, h)
  g.fillStyle = P.sun
  g.beginPath()
  g.arc(sx, sy, h * 0.045, 0, Math.PI * 2)
  g.fill()

  const layers = 5
  for (let L = 0; L < layers; L++) {
    const k = L / (layers - 1)
    const base = h * (0.42 + k * 0.4)
    const amp = h * (0.07 + k * 0.1)
    const ph = [r(), r(), r(), r()].map((v) => v * Math.PI * 2)
    const fr = [1.3 + r(), 3.1 + r() * 2, 7 + r() * 4, 17 + r() * 8]
    const ridge = (x: number) => {
      const u = x / w
      return (
        base -
        amp *
          (0.55 * Math.sin(u * fr[0] + ph[0]) +
            0.28 * Math.sin(u * fr[1] + ph[1]) +
            0.12 * Math.abs(Math.sin(u * fr[2] + ph[2])) +
            0.05 * Math.sin(u * fr[3] + ph[3]))
      )
    }
    const mist = g.createLinearGradient(0, base - amp * 1.4, 0, base + amp * 0.4)
    mist.addColorStop(0, "rgba(" + P.mist + ",0)")
    mist.addColorStop(1, "rgba(" + P.mist + "," + (0.55 - k * 0.35).toFixed(2) + ")")
    g.fillStyle = mist
    g.fillRect(0, base - amp * 1.4, w, amp * 1.8)
    const body = g.createLinearGradient(0, base - amp, 0, h)
    body.addColorStop(0, mixRgb(P.far, P.near, Math.pow(k, 1.3)))
    body.addColorStop(1, mixRgb(P.far, P.near, Math.min(1, Math.pow(k, 1.3) + 0.18)))
    g.fillStyle = body
    g.beginPath()
    g.moveTo(0, h)
    for (let x = 0; x <= w; x += 6) g.lineTo(x, ridge(x))
    g.lineTo(w, h)
    g.closePath()
    g.fill()
    if (L >= layers - 2) {
      g.fillStyle = mixRgb(P.far, P.near, Math.min(1, Math.pow(k, 1.3) + 0.08))
      for (let x = 0; x < w; x += 7 + r() * 9) {
        if (r() < 0.35) continue
        const y = ridge(x) + 2
        const th = h * (0.025 + r() * 0.035) * (0.6 + k)
        const tw = th * 0.32
        g.beginPath()
        g.moveTo(x, y - th)
        g.lineTo(x + tw, y)
        g.lineTo(x - tw, y)
        g.closePath()
        g.fill()
      }
    }
  }

  const vig = g.createRadialGradient(w / 2, h * 0.45, h * 0.3, w / 2, h / 2, w * 0.78)
  vig.addColorStop(0, "rgba(0,0,0,0)")
  vig.addColorStop(1, "rgba(0,0,0,.32)")
  g.fillStyle = vig
  g.fillRect(0, 0, w, h)
  const grain = g.getImageData(0, 0, w, h)
  const d = grain.data
  for (let i = 0; i < d.length; i += 4) {
    const v = (r() - 0.5) * 14
    d[i] += v
    d[i + 1] += v
    d[i + 2] += v
  }
  g.putImageData(grain, 0, 0)
  return c.toDataURL("image/jpeg", 0.88)
}

const DEFAULT_SLIDES: Slide[] = [
  { title: "Primera luz", caption: "La niebla saliendo de las sierras del este.", palette: "dawn", seed: 3 },
  { title: "Paso alto", caption: "Aire frío, limpio hasta la sierra más lejana.", palette: "alpine", seed: 8 },
  { title: "Hora de la brasa", caption: "Lo que queda del sol en el fondo del valle.", palette: "dusk", seed: 14 },
  { title: "Valle quieto", caption: "Una niebla de la mañana que nunca sube.", palette: "mist", seed: 21 },
  { title: "Sierra rosa", caption: "Cinco sierras, un suspiro largo.", palette: "dawn", seed: 34 },
  { title: "Hora azul", caption: "Los pinos oscureciéndose contra la nieve.", palette: "alpine", seed: 55 },
]

// Cada slide como la dirección de una imagen; los que no tienen imagen se pintan en el primer cuadro después de montar.
function useSlideImages(slides: Slide[]): string[] {
  const key = slides.map((s) => s.image || (s.palette || "dawn") + ":" + (s.seed ?? 1)).join("|")
  const [painted, setPainted] = React.useState<{ key: string; srcs: string[] }>({ key: "", srcs: [] })
  React.useEffect(() => {
    if (slides.every((s) => s.image)) return
    const id = requestAnimationFrame(() =>
      setPainted({ key, srcs: slides.map((s, i) => (s.image ? "" : paintLandscape(s.seed ?? i + 1, s.palette || "dawn"))) }),
    )
    return () => cancelAnimationFrame(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  return slides.map((s, i) => s.image || (painted.key === key ? painted.srcs[i] : "") || "")
}

const PL_CSS = [
  "@layer base{.pl-root{position:relative;background:var(--pl-bg)}}",
  ".pl-root{width:100%;overflow:hidden;isolation:isolate;color:var(--pl-ink);container-type:size;user-select:none;-webkit-user-select:none;touch-action:pan-y;outline:none;cursor:grab;-webkit-tap-highlight-color:transparent;font:400 16px/1.4 ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;letter-spacing:normal;text-align:left}",
  ".pl-root,.pl-root *,.pl-root *::before,.pl-root *::after{box-sizing:border-box}",
  ".pl-root[data-drag='1']{cursor:grabbing}",
  ".pl-root:focus-visible{box-shadow:inset 0 0 0 2px var(--pl-ink)}",
  ".pl-string{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible}",
  ".pl-card{position:absolute;left:0;top:0;width:var(--pl-cw);transform-origin:50% 0;will-change:transform;cursor:inherit;visibility:hidden}",
  ".pl-root[data-abre='1'] .pl-card[data-on='1']{cursor:zoom-in}",
  ".pl-print{margin-top:10px;background:#fbfaf7;padding:10px 10px 0;box-shadow:0 1px 2px rgba(0,0,0,.12),0 18px 30px -16px rgba(0,0,0,.4);transition:transform .5s cubic-bezier(.2,.7,.2,1),filter .5s ease}",
  ".pl-card[data-on='0'] .pl-print{transform:scale(.9);filter:saturate(.7) brightness(.96)}",
  ".pl-shot{position:relative;aspect-ratio:1;overflow:hidden;background:#d9d5cc}",
  ".pl-shot img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;display:block;pointer-events:none}",
  ".pl-note{height:46px;display:flex;align-items:center;justify-content:center;padding:0 6px;font:italic 400 15px/1.1 ui-serif,Georgia,'Times New Roman',serif;color:#3b3833;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".pl-peg{position:absolute;left:50%;top:0;width:10px;height:26px;margin-left:-5px;border-radius:2px;background:linear-gradient(90deg,#c9a67a,#e3c9a1 45%,#b8915f);box-shadow:0 2px 3px rgba(0,0,0,.25)}",
  ".pl-peg::after{content:'';position:absolute;left:4px;top:8px;width:2px;height:7px;background:rgba(80,60,30,.45);border-radius:1px}",
  ".pl-bar{position:absolute;left:clamp(16px,4cqw,56px);right:clamp(16px,4cqw,56px);bottom:clamp(20px,4cqh,40px);display:flex;align-items:center;gap:clamp(12px,2cqw,24px);cursor:default}",
  ".pl-cap{flex:1;min-width:0;overflow:hidden;padding-bottom:.15em}",
  ".pl-cap>*{display:block;animation:pl-in .55s cubic-bezier(.2,.8,.2,1) both}",
  ".pl-title{font:500 clamp(18px,2.2cqw,26px)/1.15 ui-serif,Georgia,'Times New Roman',serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".pl-sub{margin-top:4px;font:400 13px/1.4 ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;color:var(--pl-muted)}",
  ".pl-count{font:500 12px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.14em;color:var(--pl-muted);white-space:nowrap}",
  ".pl-count b{color:var(--pl-ink);font-weight:500}",
  ".pl-btn{appearance:none;flex:none;width:40px;height:40px;margin:0;padding:0;border-radius:50%;border:1px solid var(--pl-line);background:transparent;color:inherit;display:grid;place-items:center;cursor:pointer;transition:background .2s ease,color .2s ease}",
  // Agregado para QUEKES: el hover solo con mouse (en el celular se quedaba pegado) y respuesta al tocar.
  "@media (hover:hover) and (pointer:fine){.pl-btn:hover{background:var(--pl-ink);color:var(--pl-bg)}}",
  ".pl-btn:active{background:var(--pl-ink);color:var(--pl-bg);transform:scale(.94)}",
  // Agregado para QUEKES: mantener el dedo en una foto mientras se arrastra no abre "Guardar imagen".
  ".pl-root{-webkit-touch-callout:none}",
  ".pl-btn:focus-visible{outline:2px solid var(--pl-ink);outline-offset:2px}",
  ".pl-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}",
  "@keyframes pl-in{from{transform:translateY(100%);opacity:0}to{transform:none;opacity:1}}",
  "@media (prefers-reduced-motion:reduce){.pl-cap>*{animation:none}.pl-print{transition:none}}",
].join("\n")

// React 19 sube una <style> con href y precedence al <head>, una sola vez para todos los tendederos. React 18 no
// conoce eso: ahí va dentro del tendedero, oculta y con el CSS crudo, porque como hijo de texto el SSR del 18 escaparía
// las comillas y rompería los selectores.
const HOISTS_STYLES = Number(React.version.split(".")[0]) >= 19

function PolaroidLineStyles() {
  if (HOISTS_STYLES) {
    const hoist = { href: "polaroid-line-carousel", precedence: "default" } as React.StyleHTMLAttributes<HTMLStyleElement>
    return <style {...hoist}>{PL_CSS}</style>
  }
  return <style hidden dangerouslySetInnerHTML={{ __html: PL_CSS }} />
}

export default function PolaroidLineCarousel({
  slides = DEFAULT_SLIDES,
  height = "100svh",
  cardWidth = 300,
  sag = 46,
  cuerda = 0.2,
  swing = 1,
  autoplay = 4500,
  string = "#8a7f72",
  background = "var(--color-background, #efece6)",
  ink = "var(--color-foreground, #161513)",
  labels,
  onChange,
  irA,
  onAbrir,
  anchoCelular,
  className,
  style,
  ariaLabel = "Carrusel de fotos",
}: PolaroidLineCarouselProps) {
  const n = slides.length
  const L = { ...DEFAULT_LABELS, ...labels }
  const srcs = useSlideImages(slides)
  const [active, setActive] = React.useState(0)
  const [dragging, setDragging] = React.useState(false)
  // w = 0 hasta medir: las fotos quedan ocultas hasta entonces, en vez de aparecer en un tamaño incorrecto
  const [size, setSize] = React.useState({ w: 0, h: 0, cw: cardWidth })
  const rootRef = React.useRef<HTMLDivElement>(null)
  const pathRef = React.useRef<SVGPathElement>(null)
  const cards = React.useRef<(HTMLDivElement | null)[]>([])
  const sim = React.useRef({ off: 0, vel: 0, target: 0, a: [] as number[], w: [] as number[] })
  const drag = React.useRef<null | { x: number; off: number; lx: number; lt: number; v: number; k: number; moved: boolean }>(null)
  const lastTouch = React.useRef(0)
  const activeRef = React.useRef(0)
  const opts = React.useRef({ sag, swing, cuerda })
  React.useEffect(() => {
    opts.current = { sag, swing, cuerda }
  }, [sag, swing, cuerda])

  const spacing = size.cw * 1.08
  const goTo = React.useCallback(
    (i: number) => {
      sim.current.target = clamp(i, 0, n - 1) * spacing
    },
    [n, spacing],
  )

  // el tamaño del propio tendedero, sin la escala de un transform alrededor (clientWidth, no getBoundingClientRect)
  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const measure = () => {
      const w = root.clientWidth
      const h = root.clientHeight
      const cw = Math.round(
        anchoCelular && w < 640 ? Math.min(w * anchoCelular, h * 0.5) : Math.max(150, Math.min(cardWidth, w * 0.42, h * 0.42)),
      )
      setSize((s) => (s.w === w && s.h === h && s.cw === cw ? s : { w, h, cw }))
    }
    const ro = new ResizeObserver(measure)
    ro.observe(root)
    return () => ro.disconnect()
  }, [cardWidth, anchoCelular])

  // el objetivo sigue en la foto a la vista cuando cambia el espaciado
  React.useEffect(() => {
    sim.current.target = activeRef.current * spacing
    sim.current.off = activeRef.current * spacing
  }, [spacing])

  React.useEffect(() => {
    onChange?.(active)
  }, [active, onChange])

  // (Agregado para QUEKES) solo cuando llega un pedido nuevo, no cuando cambia el espaciado
  const irAVisto = React.useRef<typeof irA>(undefined)
  React.useEffect(() => {
    if (!irA || irA === irAVisto.current || !size.w) return
    irAVisto.current = irA
    lastTouch.current = performance.now()
    goTo(irA.index)
  }, [irA, goTo, size.w])

  // la simulación, escrita directo en el DOM en cada cuadro
  React.useEffect(() => {
    const root = rootRef.current
    if (!root || !size.w) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let visible = true
    let raf = 0
    let prev = performance.now()
    const S = sim.current
    const frame = (now: number) => {
      raf = 0
      if (!visible) return
      const dt = Math.min(0.033, (now - prev) / 1000)
      prev = now
      const { w, h, cw } = size
      const y0 = Math.max(24, h * opts.current.cuerda)
      const d = drag.current
      let lineVel: number
      if (d && d.moved) {
        lineVel = d.v * 1000
      } else {
        const before = S.off
        ;[S.off, S.vel] = springStep(S.off, S.vel, S.target, dt)
        lineVel = -(S.off - before) / Math.max(dt, 1e-3)
      }
      const o = opts.current
      const g = reduce ? 0 : o.swing
      const near = nearestAt(S.off, spacing, n)
      for (let i = 0; i < n; i++) {
        const el = cards.current[i]
        if (!el) continue
        const x = w / 2 + i * spacing - S.off
        if (x < -cw * 1.5 || x > w + cw * 1.5) {
          el.style.visibility = "hidden"
          continue
        }
        el.style.visibility = "visible"
        let a = S.a[i] || 0
        let av = S.w[i] || 0
        ;[a, av] = swingStep(a, av, lineVel, dt, g)
        if (g) a += Math.sin(now / 1300 + i * 1.7) * 0.0009 * g
        S.a[i] = a
        S.w[i] = av
        const y = stringY(x, w, y0, o.sag) - 6
        el.style.transform = "translate(" + (x - cw / 2).toFixed(1) + "px," + y.toFixed(1) + "px) rotate(" + a.toFixed(4) + "rad)"
        el.style.zIndex = String(i === near ? n + 1 : n - Math.abs(i - near))
      }
      pathRef.current?.setAttribute("d", "M0 " + y0 + " Q" + w / 2 + " " + (y0 + 2 * o.sag) + " " + w + " " + y0)
      if (near !== activeRef.current) {
        activeRef.current = near
        setActive(near)
      }
      raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf) {
        prev = performance.now()
        raf = requestAnimationFrame(frame)
      }
    })
    io.observe(root)
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [size, spacing, n])

  // autoplay, de vuelta a la primera foto después de la última
  React.useEffect(() => {
    if (!autoplay || n < 2) return
    const t = window.setInterval(() => {
      if (document.hidden || drag.current || performance.now() - lastTouch.current < autoplay) return
      goTo(activeRef.current >= n - 1 ? 0 : activeRef.current + 1)
    }, autoplay)
    return () => window.clearInterval(t)
  }, [autoplay, n, goTo])

  // el puntero se mueve en px de la pantalla; el tendedero, en los de su propio layout: k descuenta la escala de un transform alrededor
  const onDown = (e: React.PointerEvent) => {
    if (e.button > 0 || (e.target as HTMLElement).closest(".pl-bar")) return
    lastTouch.current = performance.now()
    const k = rootRef.current ? screenScale(rootRef.current) : 1
    drag.current = { x: e.clientX, off: sim.current.off, lx: e.clientX, lt: e.timeStamp, v: 0, k, moved: false }
  }
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d) return
    const dx = (e.clientX - d.x) / d.k
    if (!d.moved && Math.abs(dx) * d.k > 5) {
      d.moved = true
      setDragging(true)
      try {
        rootRef.current?.setPointerCapture(e.pointerId)
      } catch {
        // el puntero ya se fue: el arrastre sigue sin la captura
      }
    }
    if (!d.moved) return
    const dt = Math.max(1, e.timeStamp - d.lt)
    d.v = 0.7 * ((e.clientX - d.lx) / d.k / dt) + 0.3 * d.v
    d.lx = e.clientX
    d.lt = e.timeStamp
    const max = (n - 1) * spacing
    let off = d.off - dx
    if (off < 0) off *= 0.35
    if (off > max) off = max + (off - max) * 0.35
    sim.current.off = off
  }
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current
    drag.current = null
    lastTouch.current = performance.now()
    if (!d) return
    if (d.moved) {
      setDragging(false)
      sim.current.vel = -d.v * 1000
      goTo(nearestAt(sim.current.off - d.v * 180, spacing, n))
      return
    }
    const card = (e.target as HTMLElement).closest("[data-i]")
    if (!card) return
    const i = Number(card.getAttribute("data-i"))
    // (Agregado para QUEKES) la del medio se abre; las de los lados primero se traen al medio
    if (onAbrir && i === activeRef.current) onAbrir(i)
    else goTo(i)
  }
  const step = (dir: number) => {
    lastTouch.current = performance.now()
    goTo(clamp(activeRef.current + dir, 0, n - 1))
  }
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && onAbrir) onAbrir(activeRef.current)
    else if (e.key === "ArrowRight") step(1)
    else if (e.key === "ArrowLeft") step(-1)
    else return
    e.preventDefault()
  }

  const s = slides[active] || {}

  return (
    <div
      ref={rootRef}
      className={["pl-root", className].filter(Boolean).join(" ")}
      style={{
        height,
        ["--pl-bg" as string]: background,
        ["--pl-ink" as string]: ink,
        ["--pl-muted" as string]: "color-mix(in srgb, var(--pl-ink) 55%, transparent)",
        ["--pl-line" as string]: "color-mix(in srgb, var(--pl-ink) 18%, transparent)",
        ["--pl-cw" as string]: size.cw + "px",
        ...style,
      }}
      data-drag={dragging ? "1" : "0"}
      data-abre={onAbrir ? "1" : undefined}
      role="region"
      aria-roledescription="carrusel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={onKey}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      <PolaroidLineStyles />
      <svg className="pl-string" aria-hidden="true">
        <path ref={pathRef} fill="none" stroke={string} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      {slides.map((sl, i) => (
        <div
          key={i}
          className="pl-card"
          data-i={i}
          data-on={i === active ? "1" : "0"}
          ref={(el) => void (cards.current[i] = el)}
          aria-hidden={i === active ? undefined : true}
        >
          <div className="pl-print">
            <div className="pl-shot">{srcs[i] ? <img src={srcs[i]} alt={sl.alt || sl.title || ""} draggable={false} /> : null}</div>
            <div className="pl-note">{sl.title || ""}</div>
          </div>
          <div className="pl-peg" />
        </div>
      ))}
      <div className="pl-bar">
        <div className="pl-cap" key={active} aria-hidden="true">
          {s.title ? <span className="pl-title">{s.title}</span> : null}
          {s.caption ? <span className="pl-sub">{s.caption}</span> : null}
        </div>
        <span className="pl-count" aria-hidden="true">
          <b>{pad2(active + 1)}</b> / {pad2(n)}
        </span>
        <button type="button" className="pl-btn" aria-label={L.previous} onClick={() => step(-1)}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>
        <button type="button" className="pl-btn" aria-label={L.next} onClick={() => step(1)}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>
      </div>
      <div className="pl-sr" aria-live="polite">
        {L.status(active + 1, n, s.title)}
      </div>
    </div>
  )
}
