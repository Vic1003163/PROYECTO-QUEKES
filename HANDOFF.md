# HANDOFF — Web QUEKES (actualizado 2026-12-02)

Puerta de entrada del proyecto. Mapa de archivos: `MAPA.md` · Reglas: `CLAUDE.md` (leerlas antes de escribir cualquier prompt, texto o código) · Producto: `PRODUCT.md`.
Carpeta: `C:\PROYECTO R. QUEKES`. La página está en `web/`; `web-anterior/` es un respaldo y no se toca.

---

## 1. Objetivo
Una web propia para QUEKES (mini pancakes en bowl, Popayán) que reemplace a OlaClick y consiga **más pedidos por WhatsApp desde el celular**. Tiene carrito; más adelante, un panel del dueño con Supabase.

## 2. Cómo verla
| Para… | Cómo |
|---|---|
| Trabajar (computador) | Dentro de `web/`: `npm run dev` → http://localhost:3000 (o "web-quekes" en `.claude/launch.json`). |
| Verla en el celular | Mismo WiFi → http://192.168.1.3:3000. Si no abre, cambió la IP: agregarla a `allowedDevOrigins` en `web/next.config.ts` y reiniciar el servidor. |
| Medir como publicada | `npm run build` y luego "web-quekes-publicacion" (`npm run start -- -p 3001`) → http://localhost:3001. Detener el servidor de desarrollo antes de compilar. |
| Ver una versión vieja | Ctrl+F5, o incógnito en el celular. Si los estilos no cambian, reiniciar el servidor (ver §6). |

## 3. Estado actual de la página (probada a 390 y 1440 px)

| # | Sección | Cómo es hoy |
|---|---|---|
| — | Barras | Arriba: logo, menú, Instagram y "Pedir" (transparente sobre la portada, crema al bajar). Abajo, solo celular: "Pedir por WhatsApp" o "Ver pedido (n) · $total". |
| 01 | Portada | Fondo oscuro, video que avanza con el scroll (V1-M computador, V2 celular), bowl en el tercio derecho. Al final se funde en el oscuro del tramo líquido, sin línea de corte. |
| 02 | ¿Qué es un queke? | Dentro del **tramo líquido** (ver abajo). Texto abajo a la izquierda con sombra suave: título, contador 01/04 y las 4 partes (crema → quekes → fruta → helado y chocolate). Mientras, las 6 mascotas saludan (clip 1). |
| 03 | Los más pedidos | También dentro del tramo líquido, sobre el video al 70 %. Tendedero de polaroids (5 productos) con inclinación 3D; al tocar la polaroid se abre la ficha con tamaños y "Agregar". Textos en crema. |
| ⭐ | Tramo líquido | `components/tramo-liquido.tsx`. El video V6 queda fijo detrás de la 02 y la 03: clip 1 en la 02, clips 2 y 3 en la 03, y al final el Queke Cream armado con "Este es el Queke Cream, el más pedido.". Computador: pantalla completa. Celular: 4:3 arriba, con fundido solo arriba y abajo. Abajo se desvanece a transparente hacia La carta. |
| 04 | La carta | Pestañas (en computador caben completas). Un tendedero con todos los productos con foto; la cuerda queda a la misma altura en todas las pestañas. Debajo: descripción, selector de tamaño (Quekes) o nota (Sorpresas), precio. Bebidas en lista. Adiciones: la **lluvia de quekes** se reproduce completa una vez al verse (computador: video en 2/3 y lista en 1/3), luego la cuadrícula con + que lleva al Ármalo. |
| 05 | Sorpresas | Computador: título y "jugo · bolsita · globo · tarjeta" fijos en un tercio, tarjetas en dos tercios. Las tarjetas se pasan con el dedo, con las flechas o arrastrando con el mouse. Cada una "Agendar" por WhatsApp. |
| 06 | Ven al local (+ ubicación) | Video V3 con el scroll. Celular: pantalla completa. Computador: el video nítido en un marco vertical a la derecha y una copia desenfocada (`local-fondo.mp4`) de fondo. Tarjeta que cambia: Afuera → Adentro. Después, el **banner oficial del mostrador** de borde a borde (panorámico 4:1 en computador y celular; 2026-12-03). Al final, la ubicación: mapa en 2/3, dirección, referencia, horario y "Cómo llegar" en 1/3. |
| 08 | Reseñas | Texto a la izquierda, 4,9 grande a la derecha. Tarjeta [PENDIENTE] hasta que lleguen reseñas reales. |
| 09 | Preguntas | Computador: título y botón en un tercio, preguntas en dos tercios. "¿Cómo pido?" primero. |
| 10 | Pie | Mascota y "Panquekes que despiertan sonrisas." centrados (el único centro de la página), "Pedir por WhatsApp" y, abajo, contacto, horario y aviso de privacidad. |

**Funciones:** carrito en el navegador (`localStorage`, clave `quekes-carrito`) que envía **un solo mensaje de WhatsApp** con todo y el total; las sorpresas se agendan aparte (necesitan fecha y dirección). Mensajes en `contenido/negocio.ts`.

## 4. Reglas vigentes de diseño
- **Estilo:** "galería Apple" con colores QUEKES. Lienzo crema con manchas desenfocadas (`.fondo-vivo`), tarjetas de 28 px sin sombra, naranja de botones `--accion: #BB4610`.
- **Pestañas de La carta (2026-12-01):** neumorfismo. Las inactivas son crema en relieve; la activa es naranja `#ee6a24`, hundida, con texto chocolate (4,65:1). En el celular, un fundido a la derecha avisa que hay más. Clases `.neu-tab` y `.neu-activa` en `globals.css`.
- **Botón principal "relieve naranja" (2026-12-01):** una sola clase, `.neu-boton` en `globals.css`: `#bb4610` con texto crema, relieve por dentro y se hunde al tocarlo. Sobre fondo oscuro (`data-fondo="oscuro"` en la portada, el pie y la barra de arriba sobre la portada) solo lleva sombra oscura por fuera. La tienen todos los botones naranjas: Pedir, WhatsApp, Agendar, Agregar, Ármalo, Cómo llegar y Reseñas. La portada ya no usa `ArrowFillButton` (`components/ui/arrow-fill-button.tsx` quedó sin usar).
- **Revisión "Apple" (2026-12-02), puntos 1–4 hechos:** (1) `.neu-boton` se hunde en 80 ms y vuelve en 200 ms; `barras.tsx` escucha `touchstart` para que el iPhone aplique `:active`. (2) En computador la ficha de "Los más pedidos" crece desde la polaroid tocada y vuelve a ella (resorte sin rebote, 0,4 s). (3) En celular la ficha es el `Drawer` de Base UI: se cierra arrastrándola hacia abajo. (4) En Sorpresas, el arrastre con mouse lleva el impulso (proyección de Apple, decaimiento 0,998); con el dedo ya lo hacía el navegador. Puntos 5–10 también hechos: resortes sin rebote (`bounce: 0, duration: 0.35`) en pestañas y tamaños; barra de pestañas sólida con un fundido corto debajo; `.titulo-seccion` con `letter-spacing: -0.02em`; barras sólidas con "reducir transparencia" y bordes con "más contraste"; el contador del pedido da un salto (`.salto`); duraciones de transición unificadas en 150, 300 y 600 ms con una sola curva `[0.22, 1, 0.36, 1]` (los resortes y el `Drawer` de la librería no cuentan).
- **Letras:** solo Bagel (títulos, `.titulo-seccion`), Fredoka (texto) y Caveat (polaroids). Sin etiquetas pequeñas encima de los títulos. Títulos con barrido `DiaTextReveal`; lo que los acompaña entra con `components/entrada.tsx`.
- **Composición (2026-11-30):** 5 reglas en toda la página: asimetría activa, puntos de fuerza (tercios), aire hacia donde mira el sujeto, 2/3 imagen y 1/3 texto, centrado solo a propósito (el pie).
- **Momentos "wow" vigentes:** portada, tramo líquido (02–03), lluvia de quekes y video del local. La fresa que caía se quitó.
- **"Reducir movimiento":** sin videos; todo quieto y junto.

## 5. Revisión completa del 2026-11-30 (8 herramientas) y lo que falta corregir

**Resultado:** compila sin errores; Lighthouse 97–100 (celular: Accesibilidad 97, Buenas prácticas 100, SEO 100; computador: todo 100); en celular lento simulado el contenido principal aparece en 1,0 s y nada se mueve solo (CLS 0,00). Recorrido, ficha, carrito y mensaje de WhatsApp funcionan.

**Urgentes — HECHOS el 2026-12-01** (probados en computador; falta celular y Lighthouse):
1. ✅ Error #418: `lib/usar-reducir.ts` (`useReducir`, con `useSyncExternalStore`) reemplaza a `useReducedMotion` en 9 archivos. Probado con "reducir movimiento" en Playwright: 0 errores.
2. ✅ Ficha: se dibuja con portal en `<body>`; mientras está abierta, todo lo demás queda `inert`, el foco va a "Cerrar ficha" y vuelve al cerrar (`03-mas-pedidos.tsx`).
3. ✅ Contador "01" de la 02 en `#ee6a24` (≈5,8:1).
4. ✅ Videos: solo la portada usa `preload="auto"`. `video-con-scroll.ts` arranca el video y su ciclo con `IntersectionObserver` a ~2 pantallas y lo detiene fuera de ellas (resuelve también el 7). Lluvia: empieza a bajar a 1 pantalla; el fondo del local, con el primer movimiento del video nítido.
5. ✅ Carrito: cada item guarda `ref` (producto, tamaño y adiciones u opción). Al abrir, `actualizar()` pone el precio de hoy y quita lo que ya no existe o no tiene `ref`. Por eso los carritos guardados antes del 2026-12-01 se vacían una vez. `precioAdicion` pasó a `contenido/menu.ts`.

**Importantes:**
6. ESLint `set-state-in-effect` en `components/barras.tsx:22`.
7. ✅ (Hecho con el 4.)
8. ✅ Bolsita del Desayuno Sorpresa agregada en `contenido/galeria.ts` (2026-12-02).
9. `tramo-liquido.tsx`: `corte` no se vuelve a medir cuando cambia el alto de la ventana (barra del navegador del iPhone).
10. Código sin usar: `fresa-que-cae.tsx`, `nieve.tsx`, `ui/button.tsx`, `ui/arrow-fill-button.tsx` (la portada ya no lo usa desde el 2026-12-01), `@keyframes flotar`, `queEs.partes[].recortes`, dependencias `three` y `@types/three`.
11. Archivos sin usar en `web/public/` (~5,5 MB): `cream-3d.mp4`, `final-3d.jpg`, `primero-3d.jpg`, `final-local.jpg`, `p1`–`p6`, `t1-cream-arriba.webp`, `fachada-ubicacion.webp`, `08-interior-mostrador.webp` (×2) y los SVG de ejemplo de Next.
12. `shadcn` (herramienta de terminal, 4 avisos moderados) está en `dependencies`: pasarlo a `devDependencies`.

**Menores:** 13 `valor` del carrito sin `useMemo`; 14 temporizadores sin limpieza (pestañas de la carta, arrastre de Sorpresas: agregar `onLostPointerCapture`); 15 "4,9 en Google" (23 px) cerca del mínimo de 24 px ("Agenda tu sorpresa →" ya es botón); 16 sin enlace para saltar al contenido y pestañas sin flechas de teclado; 17 en el mensaje de WhatsApp las bebidas también salen con 🥞.

## 5b. Comparación con la carta real de OlaClick (2026-12-02)

Leída con Firecrawl (`quekes.ola.click/products`) y con el navegador integrado (`/info`, que Firecrawl no abre). **Todos los precios coinciden** (39 productos y adiciones), igual que la dirección, el 4,9, el WhatsApp y el Instagram.

**Aplicado el 2026-12-02 con el sí del usuario:** A (San Valentín en la pestaña Fresas, foto de OlaClick por su uuid; copia en `referencias/olaclick/san-valentin.webp`), B, C (**3 quekes** también en la de 2), D, E, horario y domicilio (`negocio.ts`). En el tendedero la descripción se corta a 3 líneas (`globals.css`, `.pl-cap > .pl-sub`), porque una larga tapaba la polaroid; la completa sale en la ficha.

| # | Diferencia | OlaClick | Web | Propuesta |
|---|---|---|---|---|
| A | Producto nuevo | "Especial San Valentín", $18.500: vaso de 12 oz con crema de la casa, fresa, mango, queso, 3 quekes de red velvet, helado, crema de avellanas, frambuesas cubiertas y gomita de corazón | No está | **Preguntar** (es de temporada; si se agrega, bajar su foto de OlaClick) |
| B | Fresas Coquetas | Incluyen "un corazón coqueto" | No lo dice | Agregarlo |
| C | Fresas Coquetas para 2 | Dice 3 quekes (puede ser texto copiado de la personal) | Dice 4 quekes (`menu.ts`, `galeria.ts`) | **Preguntar** cuántos trae |
| D | Desayuno Sorpresa en "Los más pedidos" | Incluye bolsita | `galeria.ts` no la dice | Agregarla |
| E | Bebidas | Solo el nombre (o "600 ml") | Dice "Caliente", "Natural", "Fría" | Quitarlo (no está confirmado) |

**Datos del negocio encontrados en OlaClick `/info`** (las reglas piden que el usuario los confirme antes de ponerlos):
- **Horario:** lunes a sábado de 8:15 a 11:00 a. m. y de 2:30 a 7:00 p. m.; domingo de 2:30 a 7:00 p. m.
- **Domicilio:** sí, y también para llevar. Cubren unos 150 barrios de Popayán y aceptan pedidos fuera de la zona. **No dice el costo.** Propuesta: "Domicilio en casi todo Popayán; si estás fuera, escríbenos" (sin la lista de barrios).
- Al revisar decía "solo recibimos pedidos agendados" (estaba cerrado). La sección San Valentín sigue publicada en diciembre: avisarle al cliente.
- Una reseña visible: "Delicioso y rápido." (Angélica Durán). Se usa solo con permiso.
- **No aparecen:** formas de pago, costo del domicilio, anticipación de las sorpresas, referencia para llegar ni aviso de privacidad.

**No probado:** iPhone real (todo fue simulado) ni pruebas automáticas (el proyecto no tiene).

## 6. Intentos fallidos y lecciones (no repetir)
- **Prompts:** no inventar cosas que no salen en las fotos; los quekes son abombados (tipo poffertjes); no usar fotos de OlaClick en imágenes derivadas; no agregar referencias extra en `magi-2` (deja de respetar primer y último cuadro). Modelos descartados: gpt-image-2, Kling y Seedance.
- **`magi-2`:** sube ~10/255 el contraste del primer cuadro y a veces salta en el último → cortar y unir con fundidos de 0,2 s. Los cuadros deben ser URL públicas (`POST /v1/uploads/images?retention_days=3`, gratis).
- **`globals.css`:** el servidor de desarrollo a veces deja de ver sus cambios (pasó el 2026-11-28 y el 2026-11-30). Solución: reiniciar el servidor.
- **No compilar con el servidor de desarrollo encendido:** comparten `.next`.
- **`new Date()` en el pie** rompe el prerender; el año va fijo.
- **Medir la página en cada cuadro** (`getBoundingClientRect`) da tirones en el celular: medir una vez y usar `scrollY`, o `IntersectionObserver`.
- **Pruebas de fluidez:** el navegador de pruebas en segundo plano frena las animaciones; medir con la versión publicada y Chrome DevTools (celular 390×844, CPU 4×).
- **Funciones de un componente de cliente** no se pueden llamar desde uno del servidor (dio error 500).
- **OlaClick:** Firecrawl lee la carta (`/products`) pero no abre el panel de información; `/info` se lee con el navegador integrado (enlace "Tipos de servicio y horarios").
- **Pruebas con eventos de puntero simulados:** dejan errores `setPointerCapture` en la consola (no hay un puntero real). No son fallas de la web.
- **Tendederos:** el nombre grande de fondo se quitó (repetía el nombre, cortaba letras con cola y dejaba espacio vacío). Nada arriba del tendedero que cambie de alto según la pestaña: hace saltar la cuerda.
- **Lluvia de quekes con el scroll** no funciona dentro de una pestaña (al abrirla ya iba por la mitad): se reproduce sola al verse.
- **El aviso "1 Issue" de Next en desarrollo** por `data-video="0"` en los videos no viene del código (lo agrega el navegador o una extensión).

## 7. Ya decidido (no volver a preguntar)
- Orden: portada, qué es un queke, más pedidos, carta, sorpresas, local (con la ubicación dentro), reseñas, preguntas, pie. Sin pantalla de carga. La carta se queda con el tendedero.
- Adiciones solo en el Ármalo. La fresa de la 03 → 04 se quitó.
- Generación en APIMart: solo después de decir el costo exacto y recibir el sí; revisión en tabla ✓/✗. Imágenes `seedream-5-5`, videos solo `magi-2`.
- La mascota **se puede recolorear** sin cambiar su forma, cara ni brazos (autorizado el 2026-11-30; falta anotarlo en `CLAUDE.md` con permiso del usuario).
- En el celular se usa el mismo video V6 recortado a 4:3; la versión vertical (≈ 1,34 USD) es opcional.
- Pestañas de La carta en neumorfismo con la activa en `#ee6a24` y texto chocolate (2026-12-01). Botón principal "relieve naranja" en `#bb4610` con texto crema, en todos los botones naranjas (2026-12-01). Los enlaces de texto y los botones secundarios con borde no llevan relieve.
- Revisión con los criterios de Apple: hechas las 10 mejoras (2026-12-02, detalle en §4).

## 8. Imágenes, videos y gasto
- Originales en `imagenes-ia/entregas/`; prompts en `imagenes-ia/PROMPTS-APIMART.md`; descartes en `imagenes-ia/pendientes/`.
- **En la web:** portada V1-M/V2, tramo líquido V6 (`mascotas-liquido.mp4`, 6 MB, todos los cuadros completos), lluvia V4 (`lluvia-quekes.mp4`), local V3 (`local-celular.mp4` + `local-fondo.mp4`), fotos de la carta C1–C16 y del local L1–L3.
- **V6 (mascotas que se vuelven líquido):** M0, R1-personajes, K1–K4 y 3 clips de `magi-2`; gasto **1,516 USD**. Referencias usadas: mascota del mural, M0, R1, K1–K4, `referencias/flujo-water-splash.png` y P1.
- **En pausa:** "Arma tu bowl" interactivo y VF (`pendientes/VF.mp4`, revisado, sin aprobar).
- **Mejorar fotos sin redibujarlas (2026-12-02):** Real-ESRGAN está en `herramientas/real-esrgan/` (gratis, local). Receta que no cambia materiales: escalar ×4 con `realesrgan-x4plus`, bajar a ×2 y mezclar **35 %** con un reescalado Lanczos + nitidez suave. El ×4 puro **no sirve**: convierte los toppings en manchas y deforma las letras de los frascos. Así se hizo el banner del mostrador (1440×360 → 2880×720). Pendiente: las 15 fotos de OlaClick (San Valentín, Fresas con Crema, Cajita, Crepes, Ármalo ×2 y 10 bebidas, todas 800×800), cuando el usuario lo pida.
- Precios medidos: `seedream-5-5` 2K = 0,0344 USD (1 ref.) / 0,0408 USD (2 ref.); `magi-2` 1080p = 0,08 USD/s; 1 crédito = 0,10 USD.

## 9. Próximos pasos
1. ✅ §5b aplicado (2026-12-02). Cuando pase la temporada, preguntar si se quita el Especial San Valentín (`menu.ts`, id `san-valentin`).
2. **Datos que siguen [PENDIENTE]** en `web/contenido/negocio.ts` y `textos.ts` (horario y domicilio ya están): formas de pago, costo del domicilio, anticipación de las sorpresas, referencia para llegar, 3–4 reseñas reales con permiso, aviso de privacidad (Ley 1581), historia y fotos reales de la bolsita, el globo y la tarjeta.
3. Repetir el recorrido a 390 px, correr Lighthouse en la versión publicada y probar en un iPhone real: el botón con relieve que se hunde, la hoja de la ficha que se arrastra, la carga de los videos y el corte del tramo líquido (§5 punto 9).
4. Decidir los importantes de §5: limpieza de código y archivos (10, 11), `shadcn` (12) y el error de ESLint en `barras.tsx` (6).
5. Publicar en Vercel (cuenta del usuario) y preparar Google (`documentos/seo/SEO-QUEKES.md`).
6. Panel del dueño con Supabase. Actualizar `MAPA.md` y este archivo al terminar cada parte.
