"use client";
// El scroll de una sección decide en qué segundo va su video (portada, mascotas y "Ven al local").

import { useEffect, type RefObject } from "react";

/** `clave` null = apagado (p. ej. con "reducir movimiento"); cuando cambia, se vuelve a enganchar al video nuevo. */
/** El video avanza desde que la sección llega arriba hasta que su final llega abajo (secciones fijas con sticky). */
/** `curva` = cambia el ritmo: recibe el avance del scroll (0 a 1) y devuelve el avance del video (0 a 1). */
type Opciones = { curva?: (p: number) => number };
export function useVideoConScroll(seccionRef: RefObject<HTMLElement | null>, videoRef: RefObject<HTMLVideoElement | null>, clave: string | null, { curva }: Opciones = {}) {
  useEffect(() => {
    const v = videoRef.current;
    if (clave === null || !v) return;
    let raf = 0;
    let armado = false;
    let actual = 0;
    // Se mide la sección solo al empezar y cuando cambia de tamaño; en cada cuadro basta con scrollY,
    // porque medirla en cada cuadro obligaba a recalcular la página y daba tirones en el celular.
    let arriba = 0;
    let alto = 0;
    const medir = () => {
      const el = seccionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      arriba = r.top + window.scrollY;
      alto = r.height;
    };
    medir();
    const ro = new ResizeObserver(medir);
    if (seccionRef.current) ro.observe(seccionRef.current);
    ro.observe(document.body); // si cambia algo arriba de la sección, su posición también cambia
    const paso = () => {
      raf = requestAnimationFrame(paso);
      if (!alto || !v.duration) return;
      const top = arriba - window.scrollY;
      if (top + alto < 0 || top > window.innerHeight) return;
      const avance = -top / Math.max(1, alto - window.innerHeight);
      const lineal = Math.min(1, Math.max(0, avance));
      const p = curva ? curva(lineal) : lineal;
      actual += (p * (v.duration - 0.05) - actual) * 0.12; // suavizado para que no salte
      if (!v.seeking && Math.abs(v.currentTime - actual) > 0.008) v.currentTime = actual;
    };
    // El video empieza a bajar y el ciclo corre solo cuando la sección está a menos de ~2 pantallas (ahorra datos y batería).
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (!e.isIntersecting) return;
      if (!armado) {
        armado = true;
        v.preload = "auto";
        // Celulares (sobre todo iPhone) no cargan cuadros hasta que el video "arranca": se reproduce y pausa en silencio.
        v.play().then(() => v.pause()).catch(() => v.load());
      }
      raf = requestAnimationFrame(paso);
    }, { rootMargin: "200% 0px" });
    if (seccionRef.current) io.observe(seccionRef.current);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [clave, seccionRef, videoRef, curva]);
}
