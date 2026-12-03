# MAPA del proyecto QUEKES: "si quiero cambiar X, abro Y" (actualizado 2026-12-02)

Todas las rutas parten de esta carpeta (la raíz del proyecto).

## Si quiero…

### Proyecto y documentos
| Si quiero… | Abro… |
|---|---|
| Retomar el proyecto en una sesión nueva | `HANDOFF.md` |
| Ver qué falta corregir y qué datos faltan del cliente | `HANDOFF.md` → §5 y §9 |
| Comparar la web con la carta real | https://quekes.ola.click/products (carta) · https://quekes.ola.click/info (horario y zonas de domicilio) |
| Cambiar las reglas que sigue Claude (qué no se toca, qué no se inventa) | `CLAUDE.md` |
| Ver para quién es la página y qué la hace distinta | `PRODUCT.md` |
| Consultar colores, logo, tipografía o mural | `documentos/marca/MARCA-QUEKES.md` |
| Consultar productos, precios, el análisis de OlaClick o la competencia | `documentos/negocio/ANALISIS-QUEKES.md` |
| Ver los textos de la landing sección por sección | `documentos/textos/TEXTOS-QUEKES.md` |
| Cambiar lo que muestra Google (título, palabras clave, ficha) | `documentos/seo/SEO-QUEKES.md` |
| Copiar un prompt de imagen o video para APIMart | `imagenes-ia/PROMPTS-APIMART.md` |
| Guardar o buscar lo generado en APIMart | `imagenes-ia/entregas/` (aprobados) · `imagenes-ia/pendientes/` (pruebas y descartes) |
| Buscar la foto real de un producto | `referencias/olaclick/` (por nombre: `tradicional-personal`, `cream-grande`, `ad-helado`…) |
| Buscar fotos del local, el logo o la mascota | `referencias/marca/` |

### Datos y textos de la web
| Si quiero… | Abro… |
|---|---|
| Cambiar WhatsApp, dirección, Instagram, horario, domicilio o un dato [PENDIENTE] | `web/contenido/negocio.ts` |
| Cambiar el texto de los mensajes de WhatsApp | `web/contenido/negocio.ts` → `mensajePedido` y `mensajeSorpresa` |
| Cambiar un titular o texto de cualquier sección | `web/contenido/textos.ts` |
| Cambiar productos, precios o fotos de "Los más pedidos" | `web/contenido/galeria.ts` |
| Cambiar la carta completa (productos, precios, adiciones) | `web/contenido/menu.ts` (grupos del Ármalo: `GRUPOS_ADICIONES`; precios: `ADICIONES`) |
| Cambiar el banner del mostrador (franja en "Ven al local") | `web/public/fotos/banner-mostrador.webp` (original en `referencias/olaclick/banner-mostrador.webp`); se coloca en `web/secciones/06-local.tsx` |
| Mejorar la calidad de una foto (escalar sin redibujar) | `herramientas/real-esrgan/` (ver HANDOFF §8) |

### Secciones y orden
| Si quiero… | Abro… |
|---|---|
| Cambiar el orden de las secciones | `web/app/page.tsx` |
| Cambiar cómo se ve una sección | `web/secciones/01-inicio.tsx` … `10-footer.tsx` (la ubicación, `07-ubicacion.tsx`, va dentro de `06-local.tsx`) |
| Cambiar cuándo aparece cada parte del bowl en "¿Qué es un queke?" | `web/secciones/02-que-es.tsx` (`ENTRA`) |
| Cambiar el video de las mascotas (fijo detrás de la 02 y la 03): ritmo, brillo detrás de las polaroids, frase final o fundidos | `web/components/tramo-liquido.tsx` (`FIN_CLIP1`, `TENUE`) · video `web/public/videos/mascotas-liquido.mp4` |
| Cambiar la lluvia de quekes de la pestaña Adiciones | `web/components/lluvia-quekes.tsx` (video `web/public/videos/lluvia-quekes.mp4`; la lista se le pasa desde `web/components/carta.tsx`) |
| Cambiar cómo se ve el video del local en el computador | `web/secciones/06-local.tsx` (fondo `web/public/videos/local-fondo.mp4`) |
| Cambiar cómo responden las pestañas de La carta, o dónde va el selector de tamaño | `web/components/carta.tsx` (`alCambiar`, `destino`, `onClick` de cada pestaña) |
| Cambiar el arrastre con el mouse de las tarjetas de Sorpresas, o cuánto avanzan al lanzarlas | `web/secciones/05-sorpresas.tsx` (`alBajar`, `alMover`, `alSoltar`, `proyectar`) |
| Cambiar cómo se abre la ficha de "Los más pedidos" (crece desde la polaroid en computador; hoja que se arrastra en celular) | `web/secciones/03-mas-pedidos.tsx` (`abrir`, `origen`, `celular`) |

### Componentes y estilo
| Si quiero… | Abro… |
|---|---|
| Cambiar los colores o las letras | `web/app/globals.css` (colores) · `web/app/layout.tsx` (letras) |
| Cambiar el tamaño o el espaciado de todos los títulos | `web/app/globals.css` → `.titulo-seccion` |
| Cambiar el botón naranja principal (Pedir, WhatsApp, Agendar, Agregar, Cómo llegar…) | `web/app/globals.css` → `.neu-boton` (colores `--accion-luz` y `--accion-sombra`; sobre fondo oscuro: `data-fondo="oscuro"`) |
| Cambiar las pestañas de La carta (relieve y pestaña activa naranja) | `web/app/globals.css` → `.neu-tab` y `.neu-activa` (colores `--neu-oscura`, `--neu-clara`, `--naranja-sombra`, `--naranja-luz`) |
| Cambiar el saltito del contador del pedido | `web/app/globals.css` → `.salto` |
| Cambiar cómo se ve la web con "reducir transparencia" o "más contraste" | `web/app/globals.css` → `@media (prefers-reduced-transparency)` y `@media (prefers-contrast)` |
| Cambiar los colores del barrido de los títulos | `web/components/ui/dia-text-reveal.tsx` (`DEFAULT_COLORS`) |
| Cambiar cómo entra lo que acompaña a cada título | `web/components/entrada.tsx` |
| Cambiar el fondo de color desenfocado de la página | `web/app/globals.css` → `.fondo-vivo` |
| Cambiar cómo se mecen las polaroids | `web/components/ui/polaroid-line-carousel.tsx` (funciones del comienzo) |
| Cambiar a qué altura cuelga la cuerda de un tendedero, o su alto | prop `cuerda` en `web/secciones/03-mas-pedidos.tsx` y `web/components/carta.tsx` · alto en `--alto-tendedero` |
| Cambiar la inclinación 3D de la polaroid | `web/components/tendedero-vivo.tsx` (regla `.inclinable` en `globals.css`) |
| Cambiar el color de la descripción y el contador del tendedero | `web/app/globals.css` → `.pl-root .pl-sub` |
| Cambiar cómo avanza un video con el scroll (portada, mascotas, local) | `web/lib/video-con-scroll.ts` (`curva` = ritmo) |
| Cambiar el carrito | `web/components/carrito.tsx` |
| Cambiar las barras fijas (arriba, y abajo en celular) | `web/components/barras.tsx` |
| Cambiar el ícono de WhatsApp o Instagram | `web/components/icono-whatsapp.tsx` · `icono-instagram.tsx` |
| Cambiar el color de la barra del navegador en el celular o el ajuste a la ceja del iPhone | `web/app/layout.tsx` → `viewport` |
| Cambiar cómo responden los toques en el celular | `web/app/globals.css` → `@layer base` |
| Cambiar videos o fotos | `web/public/videos/` y `web/public/fotos/` |

### Ver y probar
| Si quiero… | Abro… |
|---|---|
| Ver la web mientras trabajo | Dentro de `web/`: `npm run dev` → http://localhost:3000 · celular (mismo WiFi): http://192.168.1.3:3000 (si cambia la IP, agregarla en `web/next.config.ts` → `allowedDevOrigins`) |
| Ver la versión publicada para medirla | `npm run build` (con el servidor de desarrollo detenido) y luego "web-quekes-publicacion" en `.claude/launch.json` → http://localhost:3001 |

## Qué es cada archivo

| Archivo | Qué es |
|---|---|
| `CLAUDE.md` | Reglas del proyecto. Claude las lee al empezar cada sesión. |
| `MAPA.md` | Este mapa. |
| `HANDOFF.md` | Estado del proyecto, lo que falta corregir y los siguientes pasos. Es la puerta de entrada. |
| `PRODUCT.md` | A quién va dirigida la página, cómo se posiciona y sus principios. |
| `documentos/` | Marca, negocio (catálogo y precios), textos y SEO. |
| `imagenes-ia/` | Prompts de APIMart, entregas aprobadas y pruebas en `pendientes/`. |
| `referencias/` | Fotos reales: carta de OlaClick (64), marca y local, recortes, y la referencia "Water Splash". |
| `web-anterior/` | Respaldo de la primera versión. No se usa ni se toca. |
| `web/contenido/` | Datos y textos: negocio, textos, galería y menú. Se cambian sin tocar el diseño. |
| `web/secciones/` | Una pieza por sección, numeradas en orden. `07-ubicacion.tsx` va dentro de `06-local.tsx`. |
| `web/components/tramo-liquido.tsx` | Video de las mascotas fijo detrás de la 02 y la 03, con el cierre "Este es el Queke Cream, el más pedido." y el fundido a La carta. |
| `web/components/carta.tsx` | La carta: pestañas, tendedero con todos los productos, bebidas, adiciones y la hoja de cada producto. |
| `web/components/lluvia-quekes.tsx` | Video de la lluvia de quekes en Adiciones (se reproduce una vez al verse) y la lista a su lado. |
| `web/components/galeria/ficha.tsx` | Contenido de la ficha de "Los más pedidos": foto, tamaños y "Agregar". El diálogo y su animación los pone `03-mas-pedidos.tsx`. |
| `web/components/tendedero-vivo.tsx` | Envoltura de los tendederos: inclinación 3D de la polaroid del medio. |
| `web/components/ui/polaroid-line-carousel.tsx` | El tendedero de polaroids. Agregados para QUEKES: `irA`, `onAbrir`, `anchoCelular`, `cuerda`. |
| `web/components/ui/dia-text-reveal.tsx` | Barrido de color de los títulos. |
| `web/components/carrito.tsx` | Carrito guardado en el navegador; arma un solo mensaje de WhatsApp. |
| `web/components/entrada.tsx` | Cómo entra lo que acompaña a cada título. |
| `web/lib/video-con-scroll.ts` | Hace avanzar un video con el scroll de su sección. |
| `web/lib/usar-reducir.ts` | Dice si el visitante pidió "reducir movimiento", sin error de hidratación. Úsalo en lugar de `useReducedMotion`. |
| `web/public/videos/` | Videos sin audio: portada (computador y celular), mascotas, lluvia, local y su fondo desenfocado, con primeros y últimos cuadros. |
| `web/public/fotos/` | Fotos del local, `carta/` (C1–C16), `recortes/`, P5, logo y mascota. Varias ya no se usan (lista en `HANDOFF.md` §5, punto 11). |
| Sin usar (pendiente de borrar con el sí del usuario) | `web/components/fresa-que-cae.tsx`, `nieve.tsx`, `ui/button.tsx`, `ui/arrow-fill-button.tsx` |
| `.claude/launch.json` | Cómo arrancar la web: "web-quekes" (desarrollo, puerto 3000) y "web-quekes-publicacion" (versión compilada, puerto 3001). |
