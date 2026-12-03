// Sección 9 · Preguntas frecuentes. Las respuestas que el cliente no ha confirmado salen como [PENDIENTE].
// Computador (2026-11-30, regla 2/3): título y botón fijos en el tercio izquierdo, preguntas en los otros dos.

import { Entrada } from "@/components/efectos/entrada";
import { DiaTextReveal } from "@/components/ui/dia-text-reveal";
import { TEXTOS } from "@/contenido/textos";
import { MENSAJE_GENERAL, whatsapp } from "@/contenido/negocio";
import { IconoWhatsapp } from "@/components/iconos/icono-whatsapp";

const T = TEXTOS.preguntas;

export function Preguntas() {
  return (
    <section
      id="preguntas"
      aria-labelledby="preguntas-titulo"
      className="bg-muted/60 pt-20 pb-28 text-chocolate sm:pt-28"
    >
      <div className="mx-auto max-w-3xl px-5 lg:grid lg:max-w-6xl lg:grid-cols-[1fr_2fr] lg:items-start lg:gap-12">
        <div className="lg:sticky lg:top-24">
          <h2 id="preguntas-titulo" className="titulo-seccion">
            <DiaTextReveal text={T.titular} />
          </h2>
          <a href={whatsapp(MENSAJE_GENERAL)} target="_blank" rel="noopener noreferrer" className="mt-6 hidden min-h-13 items-center gap-2 neu-boton rounded-full px-6 text-[1.05rem] font-semibold lg:inline-flex">
            <IconoWhatsapp className="size-5" /> {TEXTOS.barra}
          </a>
        </div>
        <Entrada>
          <div className="mt-8 divide-y-2 divide-chocolate/8 rounded-[28px] bg-crema px-6 sm:px-8">
            {T.lista.map((q) => (
              <details key={q.p} className="group py-2">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-[1.15rem] font-semibold [&::-webkit-details-marker]:hidden">
                  {q.p}
                  <span
                    aria-hidden
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-accion/10 text-2xl leading-none text-accion transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-5 text-[1.08rem] leading-relaxed text-chocolate-suave">
                  {q.r}
                </p>
              </details>
            ))}
          </div>
          {/* Después de resolver las dudas, el siguiente paso a la mano. */}
          <a href={whatsapp(MENSAJE_GENERAL)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-13 items-center gap-2 neu-boton rounded-full px-6 text-[1.05rem] font-semibold lg:hidden">
            <IconoWhatsapp className="size-5" /> {TEXTOS.barra}
          </a>
        </Entrada>
      </div>
    </section>
  );
}
