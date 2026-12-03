"use client";
// Parte final de "Ven al local" (2026-11-30, antes era la sección 7): el mapa en dos tercios y, en el tercio derecho,
// dirección, referencia, horario y "Cómo llegar". La fachada ya sale arriba en el local, por eso aquí no se repite.
// shortcut: mapa de Google embebido en vez del mapa ilustrado animado; cambiar cuando haya tiempo para ese efecto.

import { useState } from "react";
import { MapPin } from "lucide-react";
import { Entrada, retrasoLista } from "@/components/efectos/entrada";
import { TEXTOS } from "@/contenido/textos";
import { NEGOCIO } from "@/contenido/negocio";

const T = TEXTOS.ubicacion;
const etiqueta = "font-maquina text-[0.8rem] tracking-[0.2em] uppercase text-chocolate-suave";

export function Ubicacion() {
  const [mapaListo, setMapaListo] = useState(false);
  return (
    <div id="ubicacion" className="scroll-mt-14 bg-muted/60 pt-4 pb-20 text-chocolate sm:pb-28">
      <div className="mx-auto max-w-6xl px-5">
        <h3 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] leading-none">{T.titular}</h3>
        <div className="mt-8 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <Entrada sube={8} className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-crema lg:aspect-auto lg:min-h-[28rem]">
            {/* Respaldo: se ve mientras el mapa carga o si Google no responde; el mapa lo tapa al cargar. */}
            <a href={NEGOCIO.comoLlegar} target="_blank" rel="noopener noreferrer" className="absolute inset-0 grid place-content-center justify-items-center gap-2 p-6 text-center font-semibold text-chocolate-suave">
              <MapPin className="size-8 text-accion" aria-hidden />
              <span className="text-accion underline">Abrir en Google Maps</span>
            </a>
            <iframe
              title={`Mapa: ${NEGOCIO.direccion}`}
              src={NEGOCIO.mapaEmbebido}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              onLoad={() => setMapaListo(true)}
              className={`absolute inset-0 size-full transition-opacity duration-600 ${mapaListo ? "opacity-100" : "pointer-events-none opacity-0"}`}
            />
          </Entrada>
          <Entrada retraso={retrasoLista(0)} className="flex flex-col gap-6">
            <dl className="space-y-4 rounded-[28px] bg-crema p-7 text-[1.1rem]">
              <div>
                <dt className={etiqueta}>Dirección</dt>
                <dd className="font-semibold">{NEGOCIO.direccion}</dd>
              </div>
              <div>
                <dt className={etiqueta}>Cómo encontrarnos</dt>
                <dd>{T.referencia}</dd>
              </div>
              <div>
                <dt className={etiqueta}>Horario</dt>
                <dd>{NEGOCIO.horario}</dd>
              </div>
            </dl>
            <a
              href={NEGOCIO.comoLlegar}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 w-fit items-center gap-2 neu-boton rounded-full px-7 text-[1.1rem] font-semibold"
            >
              <MapPin className="size-5" aria-hidden /> {T.comoLlegar}
            </a>
          </Entrada>
        </div>
      </div>
    </div>
  );
}
