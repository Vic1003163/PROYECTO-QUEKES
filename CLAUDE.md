# QUEKES — reglas del proyecto

Mapa de archivos: `.docs/MAPA.md`. Web de QUEKES (mini pancakes en bowl en Popayán): parte para clientes, carrito que envía el pedido por WhatsApp y panel del dueño. Stack: Next.js + Tailwind v4 + shadcn/ui + motion + Supabase (decidido el 2026-11-26; reemplaza "HTML puro"). El contexto está en `.docs/HANDOFF.md`, `.docs/PRODUCT.md` y `.docs/marca/MARCA-QUEKES.md`. Los prompts de imagen y video están en `.docs/PROMPTS-APIMART.md`.

## Lo que NO se toca (lo decide el cliente)
- Los colores del local y de la marca, tal como están en `.docs/marca/MARCA-QUEKES.md`.
- El logo, el isotipo de la Q mordida y la mascota. Se usan tal cual: no se redibujan, no se recolorean y no se deforman.
- El tagline del mural: "Panquekes que despiertan sonrisas."
- Las recetas, los productos y los precios del catálogo. La fuente es la carta de OlaClick (`.docs/negocio/ANALISIS-QUEKES.md` §4 y `recursos/referencias/olaclick/`).
- Los datos del negocio que siguen sin confirmar: horarios, domicilio, pagos, reseñas e historia. No se rellenan nunca. Se marcan como `[PENDIENTE]` y se le preguntan al usuario.

## Lo que NO se inventa (imágenes, prompts y textos)
- **Solo se describe lo que se ve en las fotos reales.** No se agregan ingredientes, recipientes, accesorios, decoraciones, cantidades ni medidas que no estén en una foto o en la descripción oficial del producto.
- **Antes de escribir sobre un producto, se revisan TODAS sus tomas.** En `recursos/referencias/olaclick/` cada producto tiene varias fotos: versión personal, grande y la adición suelta (por ejemplo `tradicional-personal`, `tradicional-grande`, `ad-helado`). La base sin toppings es `armalo-personal` o `armalo-grande`. Si falta una toma, se descarga de OlaClick antes de escribir: la carta está en `https://quekes.ola.click/products` y las imágenes en `assets.olaclick.app/companies/products/images/800/<uuid>.webp`.
- **Detalles ya comprobados en las fotos:**
  - Los quekes son mini pancakes **abombados, tipo poffertjes**, no discos planos.
  - La **crema de la casa** es la base del bowl y llega más o menos hasta la mitad. Nunca va cerca del borde. Los quekes y la fruta van encima.
  - El helado del Cream es **cookies & cream**: bola blanca con trocitos negros.
  - El sticker cambia según el producto. Se copia tal cual de su foto.
- **Si algo no aparece en ninguna referencia, no se pone.** Por ejemplo, la bolsita y el globo de los combos. Se le avisa al usuario y se le pide una foto real.
- **Si hay duda sobre un dato o un detalle visual, se pregunta antes de seguir.** No se asume.
- **Toda imagen que devuelva el usuario se compara punto por punto con las fotos reales** (ángulo, cantidad, forma, color, nivel de la crema, sticker y fondo) antes de dar el visto bueno. La revisión se entrega en una tabla ✓/✗.

## Lo aprendido con Seedream 5.5
- El ángulo real de las fotos es desde arriba, entre 45 y 60°, mirando hacia adentro del bowl. Hay que pedirlo al principio del prompt y describir lo que tiene que verse ("the rim is a wide open ellipse, the inside fully visible"). Si no, el modelo baja la cámara a la altura de la mesa.
- Con pocas referencias funciona mejor (2 como máximo). Las fotos del local metieron paneles raros en el fondo.
- Si una referencia muestra algo que no se quiere copiar (por ejemplo, la crema alta del Ármalo), hay que decirlo explícitamente: "same texture as reference 2, but LOWER".
- Las instrucciones que más importan van primero en el prompt.
- **Imagen derivada (último cuadro F1/F2, versión vertical H2):** la única referencia es la imagen ya aprobada, y el prompt se escribe como una edición: "Edit reference image 1. Keep… Only ADD…". Lo que hay que agregar se describe con palabras. No se suben fotos de OlaClick, porque el modelo cambia los quekes por los de esas fotos.

## Cómo trabaja el usuario
- Claude escribe los prompts con los nombres exactos de los modelos de APIMart y las referencias de cada uno. **Desde el 2026-11-27 Claude también puede generarlos con la skill `apimart`, pero solo después de decir el costo exacto (créditos y USD) y recibir el sí del usuario.** Precio real de `seedream-5-5` en 2K: 0,0344 USD con 1 referencia y 0,0408 USD con 2 (la consulta de precio no cuenta las referencias). Si algo no es seguro, se pregunta antes. Cada resultado se revisa en una tabla ✓/✗ y se muestra antes de ponerlo en la web.
- Imágenes: modelo `seedream-5-5`, con la ficha física del producto y términos ópticos reales (cámara, lente, apertura, ángulo, luz y encuadre).
- Videos: solo `magi-2`, con primer y último cuadro (decidido el 2026-11-26).
- F2 se hace con 2 referencias: H2 (encuadre) y F1 (solo los toppings), para que horizontal y vertical muestren el mismo bowl terminado.
- Las respuestas van siempre en español.

## Cómo se construye la web
- **El boceto aprobado (2026-11-26) manda:** secciones en este orden: inicio con video, qué es un queke, más pedidos, menú, sorpresas, local (con la ubicación dentro desde el 2026-11-30), reseñas, preguntas y footer. En el celular, una barra fija abajo con "Ver pedido → WhatsApp". Cualquier cambio de estructura se le pregunta antes al usuario.
- **Material visual:** solo lo que está en `recursos/imagenes-ia/entregas/` (detalle en `.docs/HANDOFF.md`). V1-M en computador y V2 en celular en la portada; V3 (recorrido al local) solo en celular; todos sin audio y avanzando con el scroll.
- **Animaciones:** las de `.docs/marca/MARCA-QUEKES.md` §2. El inicio usa solo el video. Máximo un efecto pesado por pantalla, y todo respeta "reducir movimiento". Los momentos "wow" vigentes (2026-11-30) son: portada, video de las mascotas que se vuelven líquido (fijo detrás de la 02 y la 03), lluvia de quekes y video del local (solo celular). La fresa que revienta se quitó. Están en `.docs/HANDOFF.md` §4b. No se agregan más sin preguntar.
- **Estilo vigente (2026-11-28):** "galería Apple" con colores QUEKES. Solo 3 letras de la marca (Bagel, Fredoka, Caveat), títulos con `.titulo-seccion` y barrido `DiaTextReveal`, lo que acompaña al título entra con `components/entrada.tsx`, sin etiquetas pequeñas encima de los títulos, tarjetas de 28 px sin sombra. Los cambios de diseño se proponen primero y se hacen solo con aprobación. Desde el 2026-11-30 la composición sigue 5 reglas: asimetría activa, puntos de fuerza (tercios), aire hacia donde mira el sujeto, jerarquía 2/3 imagen y 1/3 texto, y centrado solo a propósito (el footer).
- **Datos sin confirmar** (horario, domicilio, pagos, reseñas, historia): se muestran como `[PENDIENTE]` y nunca se inventan.
- **Antes de escribir código:** se le muestra al usuario la estructura de carpetas y se le pregunta si se parte de `archivo/web-anterior/` o de cero. `archivo/web-anterior/` no se modifica.
- **Al terminar cada parte:** se prueba en el navegador, en computador y en celular, y se actualizan `.docs/MAPA.md` y `.docs/HANDOFF.md`.
