// Sección 8 · Reseñas: calificación de Google y las reseñas reales del cliente.
// Mientras el cliente no las mande, se ve una sola tarjeta marcada [PENDIENTE] (no se inventan).
// Computador (2026-11-30): el texto en el tercio izquierdo y el 4,9 grande en el punto de fuerza derecho.

import { Star } from "lucide-react";
import { IconoInstagram } from "@/components/iconos/icono-instagram";
import { Entrada } from "@/components/efectos/entrada";
import { DiaTextReveal } from "@/components/ui/dia-text-reveal";
import { TEXTOS } from "@/contenido/textos";
import { NEGOCIO, PENDIENTE } from "@/contenido/negocio";

const T = TEXTOS.resenas;
const REALES = T.lista.filter((r) => r !== PENDIENTE);

function Estrellas({ className }: { className: string }) {
  return (
    <span className="flex gap-0.5" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className={`${className} fill-naranja text-naranja`} />
      ))}
    </span>
  );
}

export function Resenas() {
  return (
    <section
      id="resenas"
      aria-labelledby="resenas-titulo"
      className="scroll-mt-16 bg-crema/55 py-20 text-chocolate sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl px-5 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-x-12">
        <div className="lg:col-start-1 lg:row-start-1">
        <h2 id="resenas-titulo" className="titulo-seccion max-w-3xl">
          <DiaTextReveal text={T.titular} />
        </h2>
        </div>
        {/* La calificación en grande, como dato principal. */}
        <Entrada className="lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:justify-self-center">
          <p className="mt-8 flex items-end gap-4 lg:mt-0">
            <span className="font-display text-[clamp(4.5rem,16vw,13rem)] leading-[0.8]">
              {NEGOCIO.rating}
            </span>
            <span className="pb-2">
              <Estrellas className="size-6" />
              <span className="block font-semibold text-chocolate-suave">
                en Google
              </span>
            </span>
          </p>
        </Entrada>
        <Entrada retraso={0.5} className="lg:col-start-1">
          {REALES.length > 0 ? (
            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {REALES.map((r, i) => (
                <li key={i} className="rounded-[28px] bg-crema p-7">
                  <Estrellas className="size-4" />
                  <p className="mt-3 text-[1.05rem] leading-relaxed">{r}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-10 max-w-xl rounded-[28px] bg-crema p-7 text-[1.05rem] leading-relaxed text-chocolate-suave">
              Tal cual las escribieron en Google. {PENDIENTE}
            </p>
          )}
        </Entrada>
        <Entrada retraso={0.56} className="lg:col-start-1">
          <div className="mt-8 flex flex-wrap gap-3 font-semibold">
            <a
              href={NEGOCIO.resenas}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 neu-boton rounded-full px-5"
            >
              <Star className="size-5 fill-current" aria-hidden /> {T.verTodas}
            </a>
            <a
              href={NEGOCIO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-chocolate/20 px-5 transition-colors hover:border-chocolate hover:bg-chocolate hover:text-crema"
            >
              <IconoInstagram className="size-5" /> Instagram{" "}
              {NEGOCIO.instagramVisible}
            </a>
          </div>
        </Entrada>
      </div>
    </section>
  );
}
