"use client";
// Sección 6 · Ven al local: el fondo se queda fijo atrás mientras el título sube por encima.
// El fondo es el video V3 que avanza con el scroll, de la terraza hasta adentro del local, y una sola tarjeta
// (Afuera → Adentro) cambia al ritmo del video para no taparlo.
// - Celular: el video vertical llena la pantalla.
// - Computador (2026-11-30): el mismo video, nítido, en un marco vertical en el tercio derecho, y detrás una copia
//   pequeña y desenfocada (local-fondo.mp4) que llena la pantalla y sigue el mismo segundo. Título y tarjeta a la izquierda.
// Con "reducir movimiento": la foto de la fachada y las dos tarjetas. Usa sticky, que sí funciona en iPhone.
// La ubicación (dirección, horario y mapa) va dentro de esta misma sección, al final (07-ubicacion.tsx).

import { useReducir } from "@/lib/usar-reducir";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { DiaTextReveal } from "@/components/ui/dia-text-reveal";
import { useVideoConScroll } from "@/lib/video-con-scroll";
import { TEXTOS } from "@/contenido/textos";
import { Ubicacion } from "@/secciones/07-ubicacion";
import { Entrada } from "@/components/efectos/entrada";

const T = TEXTOS.local;
// Orden según lo que muestra el video: Afuera (terraza) → Adentro.
const ORDEN = ["Afuera", "Adentro"].map((t) => T.tarjetas.find((x) => x.titulo === t)!);

export function Local() {
  const reduce = useReducir();
  const seccion = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const fondo = useRef<HTMLVideoElement>(null);
  const [celular, setCelular] = useState<boolean | null>(null); // null = aún no se sabe (antes de cargar en el navegador)

  useEffect(() => {
    const mq = window.matchMedia("(max-aspect-ratio: 1/1)");
    const ver = () => setCelular(mq.matches);
    ver();
    mq.addEventListener("change", ver);
    return () => mq.removeEventListener("change", ver);
  }, []);

  const conVideo = !reduce && celular !== null;
  // La clave cambia con el diseño para que el scroll se enganche al video que está en pantalla.
  useVideoConScroll(seccion, video, conVideo ? (celular ? "local-celular" : "local-pc") : null);

  // Computador: el fondo desenfocado va al mismo segundo que el video nítido.
  useEffect(() => {
    const v = video.current;
    const f = fondo.current;
    if (!conVideo || celular || !v || !f) return;
    let armado = false;
    const seguir = () => {
      // El fondo empieza a bajar con el primer movimiento del video nítido (que ya carga solo cuando se acerca).
      if (!armado) {
        armado = true;
        f.preload = "auto";
        f.play().then(() => f.pause()).catch(() => f.load());
      }
      if (!f.seeking) f.currentTime = v.currentTime;
    };
    v.addEventListener("seeked", seguir);
    return () => v.removeEventListener("seeked", seguir);
  }, [conVideo, celular]);

  const [paso, setPaso] = useState(0);
  const { scrollYProgress } = useScroll({ target: seccion, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => setPaso(Math.min(ORDEN.length - 1, Math.floor(p * ORDEN.length))));
  const tarjeta = ORDEN[paso];

  const elVideo = (
    <video
      ref={video}
      src="/videos/local-celular.mp4"
      poster="/videos/cuadros/primero-local.jpg"
      muted
      playsInline
      preload="none"
      aria-label="Video: se entra al local de QUEKES desde la terraza hasta el mostrador"
      className="size-full object-cover"
    />
  );

  return (
    <section id="local" aria-labelledby="local-titulo">
      <div ref={seccion} className="relative bg-chocolate" style={conVideo ? { height: "240svh" } : undefined}>
        <div className="sticky top-0 h-svh overflow-hidden">
          <div className="relative size-full">
            {!conVideo ? (
              <Image src="/fotos/09-fachada-sombrillas.webp" alt="Fachada de QUEKES: casona blanca con sombrillas naranjas" fill sizes="100vw" className="object-cover" />
            ) : celular ? (
              elVideo
            ) : (
              <>
                <video ref={fondo} src="/videos/local-fondo.mp4" muted playsInline preload="none" aria-hidden className="absolute inset-0 size-full scale-110 object-cover" />
                {/* El marco cae en el punto de fuerza del tercio derecho (regla 2). */}
                <div className="absolute top-1/2 left-[70%] z-[1] aspect-[9/16] h-[82svh] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[28px]">{elVideo}</div>
              </>
            )}
            <div aria-hidden className={`absolute inset-0 ${conVideo && !celular ? "bg-gradient-to-r from-chocolate/85 via-chocolate/40 via-40% to-transparent to-60%" : "bg-gradient-to-t from-chocolate/85 via-chocolate/20 to-transparent"}`} />
          </div>
          {conVideo && (
            <div className={celular ? "absolute inset-x-5 bottom-28" : "absolute bottom-[14svh] left-[5vw] z-[2] w-[min(26rem,34vw)]"}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={tarjeta.titulo}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-[28px] bg-crema/90 px-6 py-5 text-chocolate backdrop-blur-sm"
                >
                  <p className="font-maquina text-[0.8rem] tracking-[0.2em] text-chocolate-suave uppercase">{tarjeta.titulo}</p>
                  <p className="mt-1.5 text-[1.15rem] leading-snug font-semibold">{tarjeta.texto}</p>
                </motion.div>
              </AnimatePresence>
              {/* Puntos: en cuál vas. */}
              <div aria-hidden className={`mt-3 flex gap-1.5 ${celular ? "justify-center" : ""}`}>
                {ORDEN.map((t, i) => (
                  <span key={t.titulo} className={`h-1.5 rounded-full transition-all duration-300 ${i === paso ? "w-6 bg-crema" : "w-1.5 bg-crema/45"}`} />
                ))}
              </div>
            </div>
          )}
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[28svh] bg-gradient-to-b from-crema to-transparent" />
        <div className="relative z-[2] -mt-[100svh] px-5 pt-[40svh] pb-24 sm:pt-[38svh] sm:pl-[5vw]">
          <div className="max-sm:mx-auto max-sm:max-w-6xl">
            <h2 id="local-titulo" className="titulo-seccion max-w-2xl text-crema sm:max-w-[min(42rem,58vw)]">
              <DiaTextReveal text={T.titular} textColor="var(--crema)" />
            </h2>
            <ul className={`mt-[30svh] grid gap-4 sm:grid-cols-2 lg:max-w-3xl ${conVideo ? "hidden" : ""}`}>
              {T.tarjetas.map((t) => (
                <li key={t.titulo} className="rounded-[28px] bg-crema/95 p-7 text-chocolate backdrop-blur-sm">
                  <p className="font-maquina text-[0.8rem] tracking-[0.2em] text-chocolate-suave uppercase">{t.titulo}</p>
                  <p className="mt-2 text-[1.2rem] leading-snug font-semibold">{t.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[22svh] bg-gradient-to-b from-transparent to-crema" />
      </div>
      {/* Banner oficial de la marca (OlaClick, mejorado ×2 con Real-ESRGAN, 2026-12-02), de borde a borde. Panorámico 4:1 también en el celular (2026-12-03: recortado perdía calidad). */}
      <Entrada sube={8} className="relative aspect-[4/1] w-full overflow-hidden">
        <Image
          src="/fotos/banner-mostrador.webp"
          alt="Una persona de QUEKES, con gorra y delantal naranja, sonríe detrás del mostrador con los bowls de toppings y los frascos de Nutella"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </Entrada>
      <Ubicacion />
    </section>
  );
}
