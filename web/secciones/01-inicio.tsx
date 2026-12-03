"use client";
// Sección 1 · Portada (estilo cine): el video de la "lluvia de toppings" avanza con el scroll (sin audio),
// con fondo oscuro y una sola luz cálida sobre el bowl. Un brillo con grano sigue al mouse.
// Computador: V1-M (horizontal). Celular: V2 (vertical). Con "reducir movimiento": foto del bowl terminado.

import { useEffect, useRef, useState } from "react";
import { useReducir } from "@/lib/usar-reducir";
import { Star } from "lucide-react";
import { useVideoConScroll } from "@/lib/video-con-scroll";
import { IconoWhatsapp } from "@/components/iconos/icono-whatsapp";
import { DiaTextReveal } from "@/components/ui/dia-text-reveal";
import { TEXTOS } from "@/contenido/textos";
import { MENSAJE_GENERAL, whatsapp } from "@/contenido/negocio";

const T = TEXTOS.inicio;

export function Inicio() {
  const reduce = useReducir();
  const seccion = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [celular, setCelular] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-aspect-ratio: 1/1)");
    const ver = () => setCelular(mq.matches);
    ver();
    mq.addEventListener("change", ver);
    return () => mq.removeEventListener("change", ver);
  }, []);

  useVideoConScroll(seccion, video, reduce || celular === null ? null : celular ? "celular" : "computador");

  const sufijo = celular ? "celular" : "computador";

  return (
    <section ref={seccion} data-fondo="oscuro" aria-labelledby="inicio-titulo" className="relative bg-noche" style={{ height: reduce ? "100svh" : "260svh" }}>
      <div
        className="group/escena sticky top-0 h-svh overflow-hidden"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
          e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
        }}
      >
        {/* En computador el video se corre a la derecha: el bowl cae en el punto de fuerza del tercio derecho (regla 2). */}
        <div className="absolute inset-y-0 left-0 w-full sm:left-[30vw]">
          {/* Primer cuadro siempre visible (aunque el video tarde o falle), elegido sin esperar al código. */}
          <picture>
            <source media="(max-aspect-ratio: 1/1)" srcSet="/videos/cuadros/primero-celular.jpg" />
            <img src="/videos/cuadros/primero-computador.jpg" alt="" aria-hidden className="absolute inset-0 size-full object-cover object-bottom sm:object-center" />
          </picture>
          {celular !== null &&
            (reduce ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`/videos/cuadros/final-${sufijo}.jpg`} alt="Bowl de quekes con fresas, banano y chocolate" className="relative size-full object-cover object-bottom sm:object-center" />
            ) : (
              <video
                ref={video}
                key={sufijo}
                src={`/videos/inicio-${sufijo}.mp4`}
                poster={`/videos/cuadros/primero-${sufijo}.jpg`}
                muted
                playsInline
                preload="auto"
                aria-label="Video: los toppings caen sobre un bowl de quekes"
                className="relative size-full object-cover object-bottom sm:object-center"
              />
            ))}
        </div>

        {/* Una sola luz: todo se oscurece menos el bowl. */}
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_72%,transparent_30%,var(--noche)_100%)] sm:bg-[radial-gradient(ellipse_48%_70%_at_65%_58%,transparent_28%,var(--noche)_95%)]" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-noche via-noche/70 via-35% to-transparent to-60% sm:bg-gradient-to-r sm:from-noche sm:via-noche sm:via-25% sm:to-transparent sm:to-50%" />

        {/* Brillo y grano que siguen al mouse (solo con mouse y sin "reducir movimiento"). */}
        {!reduce && (
          <>
            <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-600 [@media(hover:hover)]:group-hover/escena:opacity-100" style={{ background: "radial-gradient(260px circle at var(--x) var(--y), rgba(238,106,36,0.16), transparent 70%)" }} />
            <div aria-hidden className="grano pointer-events-none absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-600 [@media(hover:hover)]:group-hover/escena:opacity-60" style={{ maskImage: "radial-gradient(220px circle at var(--x) var(--y), black, transparent 75%)" }} />
          </>
        )}

        <div className="relative flex h-full flex-col justify-start px-5 pt-20 sm:max-w-[52%] sm:justify-center sm:pt-0 sm:pl-[5vw]">
          <h1 id="inicio-titulo" className="font-display text-[clamp(3rem,7vw,6rem)] leading-[0.9] text-crema">
            <DiaTextReveal text={T.titular} textColor="var(--crema)" delay={0.3} />
          </h1>
          <p className="mt-3 font-display text-[clamp(1.3rem,2.3vw,2.2rem)] leading-tight text-naranja">{T.acento}</p>
          <p className="mt-4 max-w-md text-[1rem] leading-snug text-crema/80 sm:text-[1.1rem]">{T.subtitulo}</p>
          <a href="#resenas" className="mt-4 inline-flex w-fit items-center gap-1.5 text-[0.95rem] font-semibold text-crema/90 underline-offset-4 hover:underline">
            <Star className="size-4 fill-naranja text-naranja" aria-hidden /> {T.rating}
          </a>
          <div className="mt-6 flex flex-wrap items-center gap-4 max-sm:hidden">{/* En celular sobran: ya están "Pedir" arriba y la barra de abajo. */}
            <a href={whatsapp(MENSAJE_GENERAL)} target="_blank" rel="noopener noreferrer" className="neu-boton inline-flex min-h-12 items-center gap-2 rounded-full px-6 font-semibold">
              <IconoWhatsapp className="size-5" /> {T.pedir}
            </a>
            <a href="#menu" className="inline-flex min-h-11 items-center rounded-full border border-crema/40 px-5 font-semibold text-crema transition-colors hover:border-crema hover:bg-crema hover:text-noche">
              {T.verMenu}
            </a>
          </div>
        </div>

        <p aria-hidden className="absolute bottom-6 left-5 hidden font-maquina text-[0.8rem] tracking-[0.2em] text-crema/60 uppercase sm:left-[5vw] sm:block">
          ↓ {T.pista}
        </p>
      </div>
      {/* Fundido a la siguiente escena: el final de la portada se disuelve en el oscuro del video de las mascotas (sin línea de corte). */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[45svh] bg-gradient-to-b from-transparent to-noche" />
    </section>
  );
}
