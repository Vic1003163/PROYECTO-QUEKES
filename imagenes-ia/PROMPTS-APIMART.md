# Prompts para APIMart — Landing QUEKES (rediseño, v3 · 2026-11-26)

Los generas tú en APIMart. Yo no genero nada.
Los prompts van en inglés porque los modelos responden mejor así. Debajo de cada uno explico en español qué hace.

**Modelos** (nombres exactos de APIMart, revisados en su documentación el 2026-11-26):
- **Imágenes:** `seedream-5-5`. Acepta hasta 10 referencias y fondo transparente.
- **Video:** solo `magi-2` (Sand AI). Kling y Seedance quedaron descartados (decisión del 2026-11-26). Solo genera en `1080p`, dura de 4 a 30 s y permite apagar el audio. No acepta `negative_prompt`.

**Orden de trabajo**
1. ✅ **H1** aprobada (primer cuadro). Guárdala como `imagenes-ia/entregas/H1.png`.
2. ✅ **F1** aprobada (último cuadro).
3. Genera **V1-M** (Magi-2) con H1 y F1.
4. Genera la versión vertical: **H2** (desde H1) → **F2** (desde H2 + F1) → **V2**.
5. Al final, genera las fotos **P1 a P6**.

**Dónde dejar lo generado:** en `imagenes-ia/entregas/`, con el nombre del código (`H1.png`, `V1-K.mp4`…).

**Por qué hay primer y último cuadro:** los dos modelos aceptan una imagen de inicio y una de cierre. Si les das ambas, el video empieza y termina exactamente donde la página lo necesita. Sin la de cierre, el modelo inventa el final, y ahí es donde más falla.

**Regla de oro para que la transición salga limpia:** todo lo que viene después de H1 (F1, H2, F2) se hace **solo con H1 o con la imagen aprobada justo antes**, como edición. Si subes fotos de OlaClick, el modelo cambia los quekes, y el video "salta" entre el primer y el último cuadro.

---

## Ficha física del producto (solo lo que se ve en las fotos reales)

**Regla:** cada prompt describe únicamente lo que aparece en su foto de referencia. No agrega ingredientes, recipientes ni accesorios. Cada sticker se copia tal como está en su foto, sin inventar ni cambiar letras.

| Elemento | Lo que muestran las fotos |
|---|---|
| **Bowl** | Cartón (paperboard) blanco hueso con fibras finas, borde enrollado y paredes un poco cónicas, de 26 oz. En el Krispy es de kraft marrón. |
| **Stickers** | Cambian según el producto. **Tradicional:** círculo naranja con la Q mordida en crema, sin letras. **Cream:** círculo beige con el wordmark "Quekes" gris. **Frutal:** beige con "Que kes" en dos líneas. **Krispy:** beige con "Que kes" verde. **Fresas Coquetas:** naranja con "Que kes" en crema. **Sorpresa:** bowl con sticker menta y vaso con sticker durazno. |
| **Quekes** | Mini pancakes abombados tipo poffertjes, de cara redonda y algo inflados. Arriba son dorados y tienen un anillo más claro donde se unen las dos caras. Así se ven en `ad-quekes-7`, `armalo-personal` y `armalo-grande`. |
| **Crema de la casa** | Crema espesa color marfil, lisa. Es la base del bowl y los quekes se apoyan sobre ella (ver `armalo-personal`). Llena solo la parte baja del bowl: su superficie queda más o menos a la mitad de la altura y nunca cerca del borde. Lo que sube hasta el borde son los toppings. |
| **Armado del Tradicional** (`tradicional-personal` y `tradicional-grande`) | Quekes en la mitad de atrás, con **chocolate de avellanas en zigzag solo encima de ellos** (no toca la fruta). Una franja de fresas en mitades y cuartos cruza el centro del bowl de pared a pared, justo delante de los quekes. Una fila de rodajas de banano, un poco inclinadas, va pegada a la pared de adelante. La fruta llega casi hasta el borde, sin pasarlo. |
| **Helado (Cream)** | Bola blanca de galleta tipo cookies & cream, con trocitos negros (ver `ad-helado`). El Cream grande lleva dos bolas. |
| **Fresas** | Mitades y cuartos brillantes, con las semillas visibles y el corazón claro. |
| **Banano** | Rodajas color crema pálido, con la estrella de semillas al centro. |
| **Chocolate de avellanas** | Hilos brillantes, marrón profundo. |
| **Mesa y fondo** | Fondo de estudio durazno liso, como en las fotos de producto, con apenas unas formas menta y coral muy suaves. La superficie es naranja mate. Las fotos del local no se usan como referencia en H1/F1 porque meten paneles en el fondo. |
| **Ángulo real** | Todas las fotos de producto se toman desde arriba, entre 45 y 60°, mirando hacia adentro del bowl. Nunca a la altura de la mesa. |

---

## H1 · Primer cuadro horizontal ✅ APROBADA (2026-11-26)

Bowl blanco hueso con el sticker naranja de la Q mordida, centrado sobre la mesa naranja mate. Crema marfil a media altura. 7 quekes abombados en la mitad de atrás (uno queda medio escondido) y la mitad de adelante de la crema lisa y vacía. Atrás, el fondo durazno con 3 formas borrosas: menta, coral y menta. La cámara está alta y mira hacia adentro del bowl.

**No se vuelve a generar.** Es la base de todo lo demás. Si se cambia, hay que rehacer F1, H2 y F2.

<details><summary>Prompt con el que salió (por si hay que repetirla)</summary>

Modelo `seedream-5-5` · `16:9` · `2K`. Referencias: `tradicional-personal.webp` y `armalo-personal.webp`.

```
Overhead three-quarter food photograph, 16:9. Camera high above the table at 50 degrees, looking DOWN INTO the bowl exactly like the angle of reference image 1: the rim is a wide open ellipse and the inside of the bowl is fully visible, including the far inner wall. One off-white paperboard bowl, the same as reference image 1, sits dead center on a plain matte orange surface, base in the lower third of the frame, round orange sticker with the cream bitten-pancake symbol facing the camera, copied exactly from reference image 1. Inside the bowl: a smooth layer of thick ivory house cream with the same texture as reference image 2, but set LOWER than in reference image 2: its surface is halfway down the bowl, so a wide band of bare inner paper wall shows above the cream all the way around. Exactly seven small puffy domed mini pancakes, the same pale golden matte color and shape as reference image 2, rest half-sunk in the cream in the back half of the bowl; their tops stay well below the rim. The front half of the cream is empty and smooth. Nothing else in the bowl. Background: a seamless plain warm peach backdrop, softly out of focus, with only two or three very faint blurred mint and coral organic shapes; no panels, no frames, no wall edges. Lens: 100 mm macro at f/5.6, locked-off on a tripod. Light: large soft key from the upper left like morning window light, white fill card on the right, soft contact shadow under the bowl. True-to-life matte food color, soft contrast. No hands, no people. No text anywhere besides the symbol sticker.
```
</details>

---

## F1 · Último cuadro horizontal (bowl terminado)

| | |
|---|---|
| **Modelo** | `seedream-5-5` · size `16:9` · resolution `2K` |
| **Referencias** | **Solo 1: H1.** No subas las fotos de OlaClick. El armado del Tradicional va descrito en palabras. |

```
Edit reference image 1. Keep reference image 1 exactly as it is: the same seven puffy domed mini pancakes with the same shape, size, color and position in the back half of the bowl, the same ivory cream, the same off-white paperboard bowl and round orange sticker, the same camera angle and framing, the same matte orange surface, the same peach backdrop with its three blurred mint and coral shapes, and the same soft morning light. Do not redraw, move, replace or restyle the pancakes. Only ADD the toppings of the real Queke Tradicional: first, thin glossy hazelnut chocolate drizzled in zigzag lines across the tops of the existing pancakes only, so the golden pancakes still show between the lines, with no chocolate on the cream or on the fruit; second, a full band of fresh strawberry halves and quarters, bright red with visible seeds and a pale core, piled on the cream across the middle of the bowl from the left inner wall to the right inner wall, just in front of the pancakes; third, a row of round pale cream banana slices with a faint seed star in the center, standing slightly tilted along the front inner wall of the bowl, in front of the strawberries. The fruit covers the front half of the cream and reaches just below the rim, never above it. Nothing else is added. No hands, no people. No text anywhere besides the symbol sticker.
```

**Qué hace:** parte de H1 y solo le agrega el armado real del Tradicional (`tradicional-personal`): el chocolate en zigzag únicamente sobre los quekes, una franja de fresas de pared a pared y la fila de banano adelante. Todo lo demás queda idéntico.

**Revisa antes de seguir:** pon H1 y F1 una encima de la otra. El bowl, el sticker, la mesa, el fondo con sus 3 formas y los 7 quekes deben estar en el mismo lugar. Si algo se movió, me la mandas y ajusto el prompt.

---

## V1-M · Video horizontal en Magi-2

```
One continuous shot, no cuts. Locked-off camera on a tripod: the camera, the bowl, the table, the backdrop and the light never move or change. The seven mini pancakes stay exactly where they are. The toppings fall from above the top of the frame straight down into the paperboard bowl and build the finished dessert, in this order. First, a thin stream of glossy hazelnut chocolate pours down and draws slow zigzag lines over the tops of the pancakes only. Then strawberry halves drop one after another and land softly on the cream across the middle of the bowl, with tiny bounces. Finally, round banana slices drop and settle into a row along the front inner wall of the bowl. Each piece lands and stays exactly where it rests in the last frame; nothing slides, melts or changes shape, and no chocolate touches the fruit. Gentle slow motion, as if shot at 120 fps. Soft morning light, a few dust motes drifting in the warm light. The final second is completely still and identical to the last frame. No hands, no people, no text, no logos besides the sticker.
```

**Qué hace:** la cámara no se mueve. Primero cae el chocolate sobre los quekes, después las fresas y al final el banano, que es el orden real de armado. Todo cae de arriba hacia abajo, como el scroll, en cámara lenta. El último segundo queda quieto e igual a F1, para que el corte con la página no se note.

| | |
|---|---|
| **Modelo** | `magi-2` · duration `6` · resolution `1080p` (es la única que acepta) · aspect_ratio `16:9` · generate_audio `false` |
| **Imágenes** | `first_frame_image` = **H1** · `last_frame_image` = **F1** |
| **Ojo** | No pongas `negative_prompt` ni `keyframe`: Magi-2 los rechaza con error. |

**Cómo revisarlo:** 1) Que los quekes no cambien de forma ni de lugar. 2) Que el chocolate no caiga sobre la fruta. 3) Que el final coincida con F1 sin un salto.

---

## Versión vertical (celular)

**Regla:** dentro de cada video, el último cuadro debe coincidir con su primero (H2 ↔ F2). Entre horizontal y vertical, el producto debe verse igual (mismos quekes y mismo armado), aunque pueden cambiar detalles pequeños.

### H2 · Primer cuadro vertical

| | |
|---|---|
| **Modelo** | `seedream-5-5` · size `9:16` · resolution `2K` |
| **Referencias** | **Solo H1** (si subes otras fotos, cambia los quekes) |

```
Edit reference image 1 and recompose it for a vertical 9:16 frame. Keep everything exactly as in reference image 1: the same camera height and angle looking down into the bowl, the same off-white paperboard bowl and round orange sticker, the same ivory cream at the same level with the front half empty and smooth, the same seven puffy domed mini pancakes with the same shape, color and position, no toppings, the same matte orange surface, the same peach backdrop with its blurred mint and coral shapes, the same lens, light and color. Do not redraw or restyle the pancakes. Only change the framing: the bowl is centered horizontally at the same size, with its base in the lower quarter of the frame; above it, extend the calm out-of-focus peach backdrop upward to fill the upper two thirds of the frame, as open space for the toppings to fall into. Nothing added. No hands, no people. No text anywhere besides the symbol sticker.
```

**Qué hace:** es la misma foto de H1, pero en vertical. El bowl queda abajo y arriba sobra fondo durazno, que es por donde caen los toppings en el celular.

### F2 · Último cuadro vertical

| | |
|---|---|
| **Modelo** | `seedream-5-5` · size `9:16` · resolution `2K` |
| **Referencias** | **2, en este orden:** 1. **H2** (encuadre vertical, cámara, bowl y quekes) · 2. **F1** (solo para copiar los toppings). Sirve porque F1 tiene los mismos quekes que H1. |

```
Edit reference image 1. Keep reference image 1 exactly as it is: the same vertical 9:16 framing, camera angle, bowl position and size, the same seven puffy domed mini pancakes in the same positions, the same ivory cream, the same off-white paperboard bowl and round orange sticker, the same matte orange surface, the same peach backdrop with its blurred mint and coral shapes, and the same light. Do not move or change the framing, the bowl or the pancakes. Only ADD the toppings exactly as they appear in reference image 2, copying their look, color and arrangement: glossy hazelnut chocolate in zigzag lines over the tops of the pancakes only, a band of strawberry halves and quarters across the middle of the bowl from wall to wall, and a row of banana slices along the front inner wall. Use reference image 2 only for the toppings; take nothing else from it. The fruit stays just below the rim. Nothing else is added. No hands, no people. No text anywhere besides the symbol sticker.
```

**Qué hace:** H2 manda en el encuadre y F1 solo presta los toppings, para que horizontal y vertical muestren el mismo bowl terminado.

**Revisa:** que el bowl de F2 tenga el mismo tamaño y lugar que en H2 (el modelo podría copiar el de F1).

### V2 · Video vertical en Magi-2

Usa el **prompt de V1-M** sin cambios: `magi-2` · duration `6` · resolution `1080p` · aspect_ratio `9:16` · generate_audio `false` · `first_frame_image` = **H2** · `last_frame_image` = **F2**.

---

## P1 a P6 · Fotos para la página (después de aprobar el video)

| | |
|---|---|
| **Modelo** | `seedream-5-5` · size `3:4` · resolution `2K` |
| **Fondo** | **P1 a P4:** `background: transparent` (PNG recortado). Así la página los pone a flotar sobre el durazno con su sombra. **P5 y P6:** fondo normal. |
| **Referencias en todas** | 1. La foto real del producto · 2. **F1** (para que la luz y el color sean los mismos) · 3. La otra toma del mismo producto, cuando existe (columna "Otra toma") |

### Base para P1 a P4 (recortes con fondo transparente)

Cambia solo `[PRODUCTO]` por el texto de la tabla:

```
Isolated product photograph on a transparent background, 3:4, no table, no wall, no hand. The product is exactly the one in reference image 1: [PRODUCTO]. Keep the same container, the same sticker copied exactly as it appears in reference image 1, and only the ingredients visible in reference image 1, in the same arrangement. Do not add, remove or change any ingredient, container or decoration. Lighting and color like reference image 2. Camera: full-frame mirrorless, 100 mm macro lens at f/8 for front-to-back sharpness, 30 degrees elevation, three-quarter high angle, product centered with even margin on all sides. Lighting: large softbox key from the left at 45 degrees, white bounce fill on the right, subtle backlight rim on the toppings. True-to-life food color, crisp clean edges for cutout. No people. No other text or logos besides the sticker.
```

| Código | `[PRODUCTO]` (solo lo que se ve en las fotos) | Foto real | Otra toma |
|---|---|---|---|
| **P1** | `an off-white paperboard bowl with a beige round sticker; inside, a scoop of white cookies-and-cream ice cream with black cookie bits, topped with crushed chocolate cookie crumbs and glossy chocolate sauce, puffy domed mini pancakes around it with chocolate sauce and cookie crumbs, halved strawberries in the middle and a row of banana slices along the front right, resting on ivory house cream` | `olaclick/cream-personal.webp` | `olaclick/cream-grande.webp` + `olaclick/ad-helado.webp` (el helado) |
| **P2** | `a brown kraft paperboard bowl with a beige round sticker; inside, a mound of chocolate-coated crispy rice at the back, a row of glossy peach slices in syrup in the middle, and halved strawberries at the front` | `olaclick/krispy-personal.webp` | `olaclick/krispy-grande.webp` |
| **P3** | `an off-white paperboard bowl with a beige round sticker; inside, puffy domed mini pancakes at the back covered in glossy hazelnut chocolate ribbons, halved strawberries and kiwi slices in the middle, mango cubes on the right and banana slices at the front right` | `olaclick/frutal-personal.webp` | `olaclick/frutal-grande.webp` |
| **P4** | `a clear plastic cup with an orange round sticker, showing pale cream with chocolate swirls through its wall; on top, halved strawberries and mini pancakes drizzled with chocolate, small round chocolate chip cookies, fine white shreds, and one heart-shaped waffle wafer with chocolate stripes standing upright at the back` | `olaclick/fresas-coquetas-personal.webp` | `olaclick/fresas-coquetas-para-2.webp` |

### P1-corrección · Bowl blanco hueso

La P1 generada quedó con el bowl color durazno. Se corrige editándola. **Única referencia: la P1 generada** (`entregas/P1.png`). Modelo `seedream-5-5` · `3:4` · `2K` · `background: transparent`.

```
Edit reference image 1. Keep everything exactly as it is: the same ice cream scoop, cookie crumbs, chocolate sauce, mini pancakes, strawberries, banana slices and cream, in the same positions; the same bowl shape, size, angle and framing; the same beige round "Quekes" sticker; the same transparent background and the same light. Only change the color of the paperboard bowl: it must be off-white ivory paperboard with fine natural fibers, inside and outside, not peach and not orange. Nothing else changes. No people. No other text besides the sticker.
```

### P5 · Desayuno sorpresa (Combo B)

**Foto real:** `olaclick/desayuno-sorpresa-2.webp`

**Ojo:** esa foto (y las de los combos A y C) solo muestra el bowl y el jugo. La bolsita, el globo y la tarjeta que trae el combo no aparecen en ninguna referencia, así que no los pongo. Si me pasas una foto real de ellos, los agrego.

**Opción real para la sección de regalos:** la foto `olaclick/cajita-especial.webp` sí muestra el empaque de regalo real: una caja transparente con tarjeta rosada y flores pequeñas. Se puede usar tal cual o como referencia.

```
Commercial food photograph, 3:4, medium shot, of exactly the two items in reference image 1 and nothing else: the off-white paperboard bowl with its mint round sticker, holding mini pancakes at the back striped with chocolate, kiwi slices, halved strawberries and red berries in the middle, and a ring of banana slices along the front; and next to it, the clear plastic cup of orange juice with its peach round sticker. Copy the stickers exactly as in reference image 1. Both items stand on the matte orange table of the shop terrace under the orange umbrellas, as in reference image 2, with the background in soft bokeh. Do not add any other object, ingredient or decoration. Camera: full-frame mirrorless, 50 mm lens at f/4, slightly above table level, items grouped in the lower half of the frame. Warm natural daylight filtered through the orange umbrellas. No hands, no people. Remove the printed words that appear over reference image 1; no other text besides the stickers.
```

**Referencias para P5:** 1. `olaclick/desayuno-sorpresa-2.webp` · 2. `marca/09-fachada-sombrillas.webp` (la terraza real). Esta foto no usa F1.

### P6 · Primer plano de los quekes (sección "qué es un queke")

**Foto real:** `olaclick/tradicional-personal.webp`

```
Close-up food photograph, 3:4, of the mini pancakes exactly as they appear in reference image 1: small puffy domed poffertjes-style pancakes with round golden tops and a paler ring at the seam, covered with glossy ribbons of hazelnut chocolate, with the halved strawberries next to them. Same ingredients only, nothing added. Camera: 100 mm macro lens at f/4, shallow depth of field with the focal plane on the front pancake, the rest of the bowl falling into soft bokeh. Lighting: soft key light from the upper left, white fill card in front, warm true-to-life color. No hands, no people. No text, no logos, no lettering anywhere.
```

---

## L1 a L3 · Fotos del local, editando la foto real (2026-11-27)

**Regla:** son ediciones de la foto real, no fotos nuevas. Se quitan solo las personas y los textos que se pusieron encima de la foto. El letrero "Quekes panquekes", el isotipo de la Q, la mascota, las figuras de la pared, los colores y los muebles quedan tal cual.

| | |
|---|---|
| **Modelo** | `seedream-5-5` · resolution `2K` · tamaño **igual al de la foto** (`9:16`) |
| **Referencias** | **Solo 1:** la foto real de cada una (columna "Foto real"). |
| **Dónde la guardo** | La bajas a Descargas y yo la paso a `web/public/fotos/` con el nombre de la columna "Archivo en la web". |

| Código | Foto real | Qué se quita | Archivo en la web |
|---|---|---|---|
| **L1** | `marca/09-fachada-sombrillas.webp` | La mujer de espaldas y el texto blanco "una tarde en" | `09-fachada-sombrillas.webp` |
| **L2** | `marca/08-interior-mostrador.webp` | La persona con tapabocas detrás de la vitrina | `08-interior-mostrador.webp` |
| **L3** | `marca/11-fachada-ubicacion.webp` | Los textos "Como llegar a", "NUESTA UBICACIÓN", el pin rojo, la flecha y el recorte de perfil de arriba a la izquierda | `fachada-ubicacion.webp` |

### L1 · Fachada con sombrillas (sin persona y sin texto)

```
Edit reference image 1. Keep the photograph exactly as it is: the same camera position, angle, lens and framing, the same white and orange "Quekes panquekes" sign copied letter by letter without any change, the same wrought-iron balcony, the same orange umbrellas, the same orange round tables and wooden stools, the same orange trash bins with their printed logo, the same open doorway with the orange counter, pendant lamps and the backlit bitten-Q symbol inside, the same red tiled floor, the same colors and the same warm afternoon sunlight. Only REMOVE two things: the woman with long black hair walking toward the door, and the white handwritten words "una tarde en" floating over the umbrella. Fill those areas with what is naturally behind them: the doorway, the stools, the table legs and the floor, continuing the existing lines and textures. Nothing else is added, moved or redrawn. Make the image sharp and clean, as if taken with a full-frame camera, 35 mm lens at f/5.6. No people, no added text.
```

**Qué hace:** deja la fachada igual, solo sin la persona y sin el texto "una tarde en". El letrero se copia letra por letra.

### L2 · Interior con el mostrador (sin persona)

```
Edit reference image 1. Keep the photograph exactly as it is: the same camera position, angle, lens and framing, the same cream walls with the small mint, coral and grey-green painted figures on the left wall copied exactly as they are, the same mint ceiling cups and orange bell pendant lamps, the same orange slatted counter with the glass display case, the same white panel with the backlit orange bitten-Q symbol, the same jars on the right of the counter, the same orange table and wooden stools, the same beige tiled floor, and the same soft daylight. Only REMOVE the person wearing a face mask standing behind the glass display case. Fill that area with what is naturally behind them: the doorway to the back room, the refrigerator and the wall, continuing the existing lines. Nothing else is added, moved or redrawn; do not redraw the wall figures or the symbol. Make the image sharp and clean, as if taken with a full-frame camera, 24 mm lens at f/5.6. No people, no added text.
```

**Qué hace:** quita solo a la persona detrás de la vitrina. Las figuritas de la pared y la Q iluminada quedan como están.

### L3 · Fachada para "Ubicación" (sin textos encima)

```
Edit reference image 1. Keep the photograph exactly as it is: the same camera position, angle, lens and framing, the same white and orange "Quekes panquekes" sign copied letter by letter without any change, the same balcony, the same orange umbrellas, the same orange round tables and wooden stools, the same orange trash bins, the same round wall clock, the same doorway, the same red tiled floor, the same colors and the same daylight. Only REMOVE the overlaid graphics that were added on top of the photo: the white words "Como llegar a", the large white words "NUESTA UBICACIÓN", the red map pin, the white arrow, and the cropped profile badge and text at the top left corner. Fill those areas with what is naturally behind them: the umbrella fabric, the doorway, the wall and the top of the facade, continuing the existing lines and textures. Nothing else is added, moved or redrawn. Make the image sharp and clean, as if taken with a full-frame camera, 35 mm lens at f/5.6. No people, no added text.
```

**Qué hace:** quita todo lo que se le puso encima a la foto para la historia de Instagram (los textos, el pin y la flecha). La fachada queda limpia.

**Revisión de L1 a L3 (yo la hago en una tabla ✓/✗):** letrero idéntico, Q y mascota sin cambios, mismos muebles y colores, nada inventado en el hueco que quedó.

**Opcional · L1-H horizontal para computador:** en el computador, la sección "Ven al local" recorta mucho la foto vertical. Cuando L1 esté aprobada, se puede hacer una versión `16:9` **usando solo L1 como referencia**:

```
Edit reference image 1 and recompose it for a horizontal 16:9 frame. Keep everything exactly as in reference image 1: the same sign copied letter by letter, umbrellas, tables, stools, doorway, floor, colors and light. Do not redraw or move anything. Only extend the scene to the left and right, continuing the same facade wall, balcony, terrace floor and street in the same style and light, so the sign and the two umbrellas stay centered. Nothing new is added: no people, no cars, no extra signs, no text.
```

---

## R1 a R6 · Recortes de ingredientes ("¿Qué es un queke?", 2026-11-27)

Flotan al lado del bowl, uno por cada parte que se marca. Son **recortes con fondo transparente**, sin plato, sin mesa y sin manos.

| | |
|---|---|
| **Modelo** | `seedream-5-5` · size `1:1` · resolution `2K` · `background: transparent` |
| **Referencias** | 1. La foto real del ingrediente (tabla) · 2. **F1** (para que la luz y el color sean los mismos del video) |
| **Dónde la guardo** | Yo la paso a `web/public/fotos/recortes/` con el nombre de la tabla. Aparece sola en la página. |

**Base (cambia solo `[INGREDIENTE]`):**

```
Isolated food photograph on a transparent background, 1:1. Only [INGREDIENTE], exactly as it looks in reference image 1: the same shape, size, color and texture. Remove everything else that appears in reference image 1: the colored backdrop, the table, any hand, tool, spoon or scoop. Do not add any plate, bowl, garnish, drop, splash or decoration. Lighting and color like reference image 2: soft key light from the upper left, white fill on the right, warm true-to-life color, a subtle soft shadow only under the item. Camera: 100 mm macro lens at f/8, slightly high three-quarter angle, the item centered with even margin on all sides, crisp clean edges for cutout. No people, no text, no logos.
```

| Código | `[INGREDIENTE]` (solo lo que se ve en la foto) | Foto real | Archivo en la web |
|---|---|---|---|
| **R1** | `one single golden mini pancake, puffy and domed like a poffertje, with a pale cream ring around the seam, like the plain golden ones (not the brown chocolate ones)` | `olaclick/ad-quekes-7.webp` | `recorte-queke.webp` |
| **R2** | `a small soft mound of thick smooth ivory house cream, the same cream that fills the bottom of the bowl` | `olaclick/armalo-personal.webp` (la crema dentro del bowl) | `recorte-crema.webp` |
| **R3** | `a small pile of three fresh strawberry halves and quarters, bright red with visible seeds and pale cut faces` | `olaclick/ad-fresa.webp` | `recorte-fresa.webp` |
| **R4** | `a small stack of four round pale cream banana slices, with the faint seed star in the center` | `olaclick/ad-banano.webp` | `recorte-banano.webp` |
| **R5** | `one round scoop of white cookies-and-cream ice cream with black cookie bits, alone, without the metal scoop and without the hand` | `olaclick/ad-helado.webp` | `recorte-helado.webp` |
| **R6** | `a small mound of crushed dark chocolate cookie crumbs` | `olaclick/ad-oreo.webp` | `recorte-oreo.webp` |

**Ojo con R2:** en las fotos reales la crema solo aparece dentro del bowl, nunca suelta. El recorte la muestra como un montoncito de la misma crema. Si prefieres no mostrarla suelta, quito R2 y en esa parte solo se marca la crema dentro del bowl.

---

## C1 a C15 · Fotos de la carta, sin manos (2026-11-27)

Revisé las 22 fotos de la carta en `referencias/olaclick/`. Esto es lo que necesita cada una:

| Grupo | Fotos | Qué se hace |
|---|---|---|
| **Quekes con mano** | C1 a C12 | Se edita la foto real: se quita la mano y el bowl queda apoyado sobre la mesa naranja. El contenido no se toca. |
| **Fresas Coquetas para 2** | C13 | La foto real es un recorte de baja calidad. Se rehace limpia, con P4 como guía de estilo. |
| **Combos A y C** | C14 y C15 | Se quitan las manos y los textos "COMBO A / COMBO C…", igual que se hizo con P5. |
| **Ya resueltas** | Combo B → **P5** · Fresas Coquetas personal → **P4** | No se generan otra vez. |
| **Ya están limpias (sin manos ni texto)** | `armalo-personal`, `armalo-grande`, `fresas-con-crema`, `crepes`, `cajita-especial` | Se usan tal cual. |

**Dónde las guardo:** yo las paso a `web/public/fotos/carta/` con el nombre de la columna "Archivo en la web" y cambio la carta para que use esas fotos en vez de las de OlaClick.

### Base C1 a C12 · Quitar la mano

| | |
|---|---|
| **Modelo** | `seedream-5-5` · size `1:1` · resolution `2K` |
| **Referencias** | **Solo 1:** la foto real (tabla). C8 lleva una segunda (ver tabla). |

Cambia solo `[STICKER]`:

```
Edit reference image 1. Keep the bowl and everything inside it exactly as it is: the same ingredients, the same amounts, the same arrangement and colors, the same mini pancakes with the same shape, the same bowl material and color, [STICKER] copied exactly as it is, and the same camera angle, lens and framing. Only REMOVE the hand and the arm holding the bowl. The bowl now stands by itself on a matte orange tabletop of the same color as the backdrop, with a soft natural contact shadow under its base. Where the fingers covered the bowl, rebuild the same paperboard wall. Keep the plain seamless orange backdrop. Do not add, remove or change any ingredient, topping, drip, crumb or decoration. Sharp, true-to-life color, soft studio light from the upper left. No hands, no people, no text besides the sticker.
```

| Código | Foto real | `[STICKER]` (copiado de su foto) | Archivo en la web |
|---|---|---|---|
| **C1** | `olaclick/tradicional-personal.webp` | `the round orange sticker with the cream bitten-pancake symbol and no letters` | `tradicional-personal.webp` |
| **C2** | `olaclick/tradicional-grande.webp` | `the round orange sticker with the cream bitten-pancake symbol and no letters` | `tradicional-grande.webp` |
| **C3** | `olaclick/frutal-personal.webp` | `the round beige sticker with the grey word "Que kes" in two lines` | `frutal-personal.webp` |
| **C4** | `olaclick/frutal-grande.webp` | `the round beige sticker with the grey words "Quekes panquekes"` | `frutal-grande.webp` |
| **C5** | `olaclick/cream-personal.webp` | `the round beige sticker with the grey word "Quekes"` | `cream-personal.webp` |
| **C6** | `olaclick/cream-grande.webp` | `the round orange sticker with the cream words "Quekes panquekes"` | `cream-grande.webp` |
| **C7** | `olaclick/krispy-personal.webp` | `the round beige sticker with the green word "Que kes" in two lines` (bowl de **kraft marrón**) | `krispy-personal.webp` |
| **C8** | `olaclick/krispy-grande.webp` + **2.ª referencia:** `olaclick/krispy-personal.webp` (solo para el fondo) | `the brown kraft bowl as it is (no sticker is visible from this angle)` | `krispy-grande.webp` |
| **C9** | `olaclick/fit-personal.webp` | `the round beige sticker with the orange word "Que kes" in two lines` | `fit-personal.webp` |
| **C10** | `olaclick/fit-grande.webp` | `the round beige sticker with the grey word "Quekes"` | `fit-grande.webp` |
| **C11** | `olaclick/salado-personal.webp` | `the round orange sticker with the cream words "Quekes panquekes"` | `salado-personal.webp` |
| **C12** | `olaclick/salado-grande.webp` | `the round orange sticker with the cream word "Que kes" in two lines` | `salado-grande.webp` |

**Ojo con C8:** es la única tomada desde arriba sobre el piso de baldosas de la terraza. Agrégale al final del prompt esta frase, para que quede con el mismo fondo que las demás:

```
Also replace the tiled floor and the stools in the background with the plain seamless orange studio backdrop of reference image 2. Take only the backdrop from reference image 2, nothing else.
```

**Ojo con C11 y C12 (Salado):** el hilo de queso que cae desde arriba está en la foto real, así que se queda. No es una mano.

### C13 · Fresas Coquetas para 2 (rehacer limpia)

| | |
|---|---|
| **Modelo** | `seedream-5-5` · size `1:1` · resolution `2K` |
| **Referencias** | 1. `olaclick/fresas-coquetas-para-2.webp` (el producto) · 2. `entregas/P4.png` (solo la luz y la calidad) |

```
Professional studio food photograph, 1:1, of exactly the product in reference image 1 and nothing else: a clear plastic cup with the round orange sticker with the cream word "Que kes" in two lines, copied exactly; through the clear wall, layers of pale cream with chocolate streaks, strawberry pieces and banana slices; on top, white chocolate shavings, small round chocolate chip cookies, glossy chocolate sauce drizzled in lines, and one heart-shaped waffle wafer with chocolate stripes standing upright at the back left. Same ingredients, amounts and arrangement as reference image 1; do not add or remove anything. Take only the lighting, sharpness and color quality from reference image 2. The cup stands on a matte orange tabletop in front of a plain seamless orange backdrop, with a soft contact shadow. Camera: 100 mm macro at f/8, slightly high three-quarter angle, cup centered. No hands, no people, no text besides the sticker.
```

**Archivo en la web:** `fresas-coquetas-para-2.webp`

### C16 · Fresas Coquetas personal (rehacer con fondo de estudio, 2026-11-27)

La foto real tiene un fondo naranja plano de recorte. Se rehace igual que C13. Referencias: 1. `olaclick/fresas-coquetas-personal.webp` · 2. `entregas/P4.png` (solo luz y calidad). `seedream-5-5` · `1:1` · `2K` · **0,0408 USD**. Archivo en la web: `fotos/carta/fresas-coquetas-personal.webp`.

```
Professional studio food photograph, 1:1, of exactly the product in reference image 1 and nothing else: a clear plastic cup with the round orange sticker with the cream word "Que kes" in two lines, copied exactly; through the clear wall, pale cream with chocolate swirls; on top, halved strawberries and mini pancakes drizzled with glossy chocolate sauce, small round chocolate chip cookies, fine white chocolate shavings, and one heart-shaped waffle wafer with chocolate stripes standing upright at the back right. Same ingredients, amounts and arrangement as reference image 1; do not add or remove anything. Take only the lighting, sharpness and color quality from reference image 2. The cup stands on a matte orange tabletop in front of a plain seamless orange backdrop, with a soft contact shadow. Camera: 100 mm macro at f/8, slightly high three-quarter angle, cup centered. No hands, no people, no text besides the sticker.
```

### C14 y C15 · Combos A y C (sin manos y sin texto)

Igual que P5. Referencias: 1. la foto real del combo · 2. `marca/09-fachada-sombrillas.webp` (la terraza real). Modelo `seedream-5-5` · `1:1` · `2K`.

**C14 · Combo A** · Foto real `olaclick/desayuno-sorpresa-1.webp` · Archivo `desayuno-sorpresa-1.webp`

```
Commercial food photograph, 1:1, medium shot, of exactly the two items in reference image 1 and nothing else: the brown kraft paperboard bowl with its round orange "Quekes panquekes" sticker, holding scrambled eggs with melted cheese, one grilled sausage across the middle and a row of mini pancakes at the back; and next to it, the clear plastic cup of orange juice with its round peach "Que kes" sticker. Copy both stickers exactly as in reference image 1. Both items stand on the matte orange table of the shop terrace under the orange umbrellas, as in reference image 2, with the background in soft bokeh. Do not add any other object, ingredient or decoration. Camera: full-frame mirrorless, 50 mm lens at f/4, slightly above table level, items grouped in the lower half of the frame. Warm natural daylight filtered through the orange umbrellas. Remove the hands holding the items and the printed words "COMBO A" and the text below it. No hands, no people, no other text besides the stickers.
```

**C15 · Combo C** · Foto real `olaclick/desayuno-sorpresa-3.webp` · Archivo `desayuno-sorpresa-3.webp`

```
Commercial food photograph, 1:1, medium shot, of exactly the three items in reference image 1 and nothing else: at the back, the off-white paperboard bowl holding mini pancakes striped with chocolate, kiwi slices, strawberries and red berries in the middle and a ring of banana slices along the front; in front, the brown kraft paperboard bowl with its round orange "Quekes panquekes" sticker, holding scrambled eggs with melted cheese, one grilled sausage across the middle and a row of mini pancakes at the back; and on the right, the clear plastic cup of orange juice with its round peach "Que kes" sticker. Copy the stickers exactly as in reference image 1. All items stand on the matte orange table of the shop terrace under the orange umbrellas, as in reference image 2, with the background in soft bokeh. Do not add any other object, ingredient or decoration. Camera: full-frame mirrorless, 50 mm lens at f/4, slightly above table level, items grouped in the lower half of the frame. Warm natural daylight filtered through the orange umbrellas. Remove the hands holding the items and the printed words "COMBO C" and the text below it. No hands, no people, no other text besides the stickers.
```

**Ojo con los combos:** la bolsita, el globo y la tarjeta que trae cada combo no aparecen en ninguna foto, así que no se ponen. Si me mandas una foto real de ellos, los agrego.

**Revisión de cada foto de la carta (yo la hago en una tabla ✓/✗):** mismo bowl, mismo sticker, mismos ingredientes en el mismo lugar, sin mano, fondo naranja liso y nada agregado.

---

## Fotos reales que se usan tal cual (no se generan)

- `marca/01-logo-wordmark.webp`: logo.
- `marca/12-mascota.png`: solo como detalle pequeño, sin redibujarla.
- Las fotos del local (`08`, `09` y `11`) se reemplazan por L1 a L3 cuando estén aprobadas.

---

## Momentos "wow" del rediseño (2026-11-29) · SIN GENERAR, esperan el sí del usuario

Costo con los precios medidos: T1 0,0344 + T2 0,0344 + V4 0,40 = **0,4688 USD**. Los créditos solo se conocen al terminar cada pieza: se genera de a una y se informa antes de seguir.

### T1 · Bowl visto desde arriba (plato giratorio de "¿Qué es un queke?")

`seedream-5-5` · `1:1` · `2K` · `background: transparent` · **Única referencia:** `web/public/fotos/p1.webp` (el Queke Cream que ya está en la web).

```
Edit reference image 1. The same product with the same ingredients in the same arrangement, now seen from DIRECTLY ABOVE: camera straight overhead at 90 degrees, looking down into the bowl; the rim is a perfect circle, centered in the frame with even margin. Keep exactly what is in reference image 1: the off-white paperboard bowl with fine fibers and a rolled rim; ivory house cream as the base; the same puffy domed mini pancakes with chocolate sauce and cookie crumbs; one scoop of white cookies-and-cream ice cream with black cookie bits, crushed chocolate cookie crumbs and glossy chocolate sauce; the halved strawberries with visible seeds; the row of pale banana slices with a faint seed star. Same number of pancakes and pieces, same colors. Do not add, remove or invent any ingredient, topping, decoration or utensil. The side sticker is not visible from above. Transparent background: no table, no surface, no shadow, no halo. Soft even light like reference image 1, true-to-life food color, crisp clean edges. No hands, no people, no text.
```

**Qué hace:** el mismo Cream de P1, pero visto desde arriba. Así la página lo puede girar sin que se deforme (desde arriba un giro no muestra nada nuevo).
**Revisar ✓/✗:** cantidad de quekes, una sola bola de helado, fresas y banano iguales, crema sin subir al borde, sin halo en el borde.

**Resultado (2026-11-29): APROBADA en el 2.º intento** → `entregas/T1.png`. El 1.º puso ~10 rodajas de banano y una zona grande de crema vacía. Corrección (única referencia: el 1.er resultado, mismos parámetros):

```
Edit reference image 1. Keep everything else exactly as it is: the same overhead camera at 90 degrees, the same round off-white paperboard bowl centered in the frame, the same scoop of cookies-and-cream ice cream with chocolate sauce and cookie crumbs, the same five puffy domed mini pancakes, the same halved strawberries, the same positions, colors, light and transparent background with clean edges, no shadow, no halo. Only TWO changes: 1) The banana: exactly SEVEN pale banana slices in one single curved row along the front right, standing slightly overlapped like in a fan; remove the extra slices and the loose round slice at the bottom left. 2) The ivory house cream shows only as a NARROW strip between the toppings and the inner wall of the bowl; the big empty area of cream at the bottom right is now covered by the toppings moving slightly closer to the wall, without adding any new ingredient. Do not add, invent or duplicate anything. No hands, no people, no text.
```

Quedaron ~9 rodajas (el modelo no respeta la cifra exacta); el usuario la aprobó así.

### T2 · Primer cuadro de la lluvia de quekes (solo crema)

`seedream-5-5` · `16:9` · `2K` · **Única referencia:** `entregas/H1.png`.

```
Edit reference image 1. Keep reference image 1 exactly as it is: the same off-white paperboard bowl and round orange sticker, the same camera angle and framing, the same matte orange surface, the same peach backdrop with its three blurred mint and coral shapes, and the same soft morning light. Only REMOVE the seven mini pancakes: the bowl now holds only the smooth layer of thick ivory house cream at exactly the same level, halfway down the bowl, with a wide band of bare inner paper wall above it all the way around. Where the pancakes were, the cream surface is smooth and continuous, with no holes, dents or marks. Nothing else changes and nothing is added. No hands, no people. No text anywhere besides the symbol sticker.
```

**Qué hace:** H1 sin los quekes. Es la base del Ármalo: el bowl con la crema de la casa.
**Revisar ✓/✗:** crema a la mitad, bowl, sticker, mesa y fondo idénticos a H1.

**Resultado (2026-11-29): APROBADA al 1.er intento** → `entregas/T2.png`. Fuera de la crema, diferencia media con H1 de 0,5/255.

### V4 · Lluvia de quekes (bloque del Ármalo, en La carta)

`magi-2` · duration `5` · resolution `1080p` · aspect_ratio `16:9` · generate_audio `false` · `first_frame_image` = **T2** · `last_frame_image` = **H1**. Sin `negative_prompt` ni `keyframe`.

```
One continuous shot, no cuts. Locked-off camera on a tripod: the camera, the bowl, the table, the backdrop and the light never move or change. Seven small puffy domed mini pancakes fall one after another from above the top of the frame straight down into the paperboard bowl and land softly on the ivory cream in the back half of the bowl, sinking in only a little with a tiny bounce. Each pancake lands and stays exactly where it rests in the last frame; nothing slides, melts or changes shape, and the cream stays at the same level, halfway down the bowl. The front half of the cream stays empty and smooth. Gentle slow motion, as if shot at 120 fps. The final second is completely still and identical to the last frame. No hands, no people, no text, no logos besides the sticker.
```

**Qué hace:** los 7 quekes del tamaño Personal caen sobre la crema y quedan exactamente como en H1.
**Revisar ✓/✗:** 7 quekes abombados, que no cambien de forma, crema que no suba, final igual a H1 sin salto.

**Resultado (2026-11-29): APROBADO al 1.er intento** → `entregas/V4.mp4`. Los cuadros se mandaron como URL públicas subidas con `POST https://api.apimart.ai/v1/uploads/images?retention_days=3` (multipart, campo `file`); `magi-2` no acepta imágenes en base64. Caen rápido entre 0 y 2 s; quieto desde 2,5 s.

La fresa que revienta entre "Los más pedidos" y "La carta" no se genera: se hace con código usando `web/public/fotos/recortes/recorte-fresa.webp`.

### V5-3D · Cámara que sube sobre el Cream (reemplaza al plato giratorio de la 02) · APROBADO 2026-11-29

`magi-2` · duration `5` · resolution `1080p` · aspect_ratio `1:1` · generate_audio `false` · `first_frame_image` = P1 centrada sobre fondo crema `#fef5e7` (1440×1440, `pendientes/3D-primero-P1.jpg`, subida con `/v1/uploads/images`). **Sin `last_frame_image`**: con T1 como último cuadro el modelo se quedaba quieto los últimos 2,4 s y reacomodaba los bananos.

```
One continuous shot, no cuts, constant motion from the very first frame to the very last frame. The bowl stays perfectly still in the center of the frame on a plain flat cream background; only the camera moves. The camera starts at a three-quarter high angle beside the bowl, exactly as in the first frame, and immediately begins to rise in one slow, steady, even arc up and over the bowl, at the same speed the whole time, never pausing, never stopping, still gently moving in the final second as it reaches a top-down view looking straight down into the bowl. As the camera rises, the side of the bowl and its sticker slide out of view and the inside of the bowl opens up into a round circle. Everything in the bowl stays exactly the same, in the same places and the same quantities: the scoop of cookies-and-cream ice cream with chocolate sauce and cookie crumbs, the puffy domed mini pancakes, the halved strawberries, the same row of banana slices with the same number of slices, and the ivory house cream; nothing moves, slides, melts, multiplies, appears or disappears. Smooth motion-control camera rig. Soft even light. No hands, no people, no text besides the sticker.
```

Resultado: movimiento continuo (más suave el primer y el último medio segundo); termina a ~80°, no 90°.

### AF1 · Ármalo con fresa (último cuadro del video de la fresa) · APROBADA al 3.er intento

`seedream-5-5` · `16:9` · `2K` · única referencia: `entregas/H1.png` (la fresa se describe con palabras; foto real de cantidad: `referencias/olaclick/ad-fresa.webp`, ~11 trozos).

```
Edit reference image 1. Keep reference image 1 exactly as it is: the same off-white paperboard bowl and round orange sticker, the same seven puffy domed mini pancakes in the back half of the bowl in the same positions, the same ivory house cream at the same level halfway down the bowl, the same camera angle and framing, the same matte orange surface, the same peach backdrop with its three blurred mint and coral shapes, and the same soft morning light. Only ADD fresh strawberry pieces: about eleven pieces of fresh strawberry cut in halves and quarters, glossy red outside with tiny yellow seeds, pale white-green flesh on the cut faces, resting on the smooth cream in the FRONT half of the bowl, in front of the pancakes, all inside the bowl and below the rim. The cream stays at the same level and the pancakes do not move or change. No leaves, no stems, no sauce, nothing else added. No hands, no people. No text anywhere besides the symbol sticker.
```

Resultado: 8 trozos (pedí ~11); fuera del bowl idéntica a H1.

**Corrección APROBADA (3.er intento)** → `entregas/AF1.png`. Referencias: 1 = `entregas/H1.png`, 2 = `referencias/olaclick/ad-fresa.webp` (ambas subidas como URL con `/v1/uploads/images`; pasar dos rutas locales al script falla). Costo 0,0408 USD.

```
Edit reference image 1. Keep reference image 1 exactly as it is: the same off-white paperboard bowl and round orange sticker, the same seven puffy domed mini pancakes in the back half of the bowl in the same positions, the same ivory house cream at the same level halfway down the bowl, the same camera angle and framing, the same matte orange surface, the same peach backdrop with its three blurred mint and coral shapes, and the same soft morning light. Only ADD the strawberries from reference image 2: use reference image 2 ONLY for the look, color, ripeness, cut shapes and number of the strawberry pieces, nothing else from it (not its background, not its colors, not its light). Place about ELEVEN of those same real strawberry pieces, with the same uneven ripeness, orange-red to deep red skin, yellow-green unripe shoulders, pale white flesh on the cut faces and natural imperfections, resting on the cream in the FRONT half of the bowl, in front of the pancakes, all inside the bowl and below the rim, lit by the soft light of reference image 1. The pancakes do not change and the cream stays at the same level. No leaves, no stems, no sauce, nothing else added. No hands, no people. No text anywhere besides the symbol sticker.
```

Resultado: ~10 trozos reales; el bowl y los quekes se corrieron un poco respecto de H1.

### VF · Fresas cayendo en el Ármalo · GENERADO por el usuario (2026-11-29), revisado y EN PAUSA
Está en `pendientes/VF.mp4`: 4 s, 1920×1080, 25 fps. Coincide con H1 y AF1 (diferencia de ~4/255) y tiene ~10 trozos. Queda quieto desde los 2,4 s y trae audio. No se aprobó porque el usuario pasó a la idea de las mascotas.

`magi-2` · duration `4` · resolution `1080p` · aspect_ratio `16:9` · generate_audio `false` · `first_frame_image` = **H1** · `last_frame_image` = **AF1**. Sin más referencias. Costo esperado 0,32 USD.

```
One continuous shot, no cuts. Locked-off camera on a tripod: the camera, the paperboard bowl, the seven mini pancakes, the table, the backdrop and the light never move. Fresh strawberry pieces fall one after another from above the top of the frame straight down into the front half of the bowl, landing softly on the ivory cream with a tiny bounce, continuously during the whole shot, until all the pieces rest exactly where they are in the last frame. The pancakes and the cream do not move or change, and the cream stays at the same level. Gentle slow motion. Only the very last moment is still and identical to the last frame. No hands, no people, no text, no logos besides the sticker.
```


## Mascotas que se vuelven líquido ("¿Qué es un queke?", 2026-11-30)
Plan aprobado: 6 mascotas con los colores del Queke Cream (crema, quekes, fresa, banano, helado cookies & cream y salsa de chocolate) saludan, bajan con el scroll, se derriten en cintas de líquido que serpentean y terminan armando el Cream sobre fondo oscuro `#1e130d`. Son 3 clips de `magi-2` de 5 s encadenados: K1→K2, K2→K3 y K3→K4. El usuario autorizó recolorear la mascota sin cambiarle la forma, la cara ni los brazos.

### M0 · Hoja de personaje · ✅ APROBADA (2026-11-30), primer intento, 0,0344 USD
`seedream-5-5` · 2K · 16:9 · referencia 1 = `referencias/marca/12-mascota.png` → `entregas/M0-hoja-mascotas.png`.
Se aprobó así, aunque en la crema (1) y el helado (5) la cara y los brazos casi no se ven, porque son claros sobre claro.

```
CHARACTER SHEET, 16:9, flat 2D vector illustration, clean crisp edges, no texture, orthographic front view.
Reference 1 is a photo of a painted wall mural of the mascot: copy its EXACT silhouette, face and arms.
Ignore the wall texture, the lighting, the slight perspective and the white text "De nada" (draw no text at all).
Mascot anatomy, identical in all six copies: one smooth rounded blob shaped like a bitten letter Q - wide rounded lower body, the top narrows into a soft rounded tip, a concave bite notch carved into the upper right edge, and a short rounded tail lobe sticking out at the lower left. Face: two small vertical oval eyes side by side and a wide U-shaped smile, all cut out in light cream #fef5e7. Arms: thin single-line arms; on the viewer's left the arm is raised with an open waving hand with five thin fingers; on the viewer's right the arm hangs down and out with a small open hand. Arms are thin strokes in a darker shade of each body color.
Six copies of this same mascot in one horizontal row, same size, same pose, evenly spaced, each filled with ONE flat color, left to right:
1 house cream: warm ivory.
2 pancake batter: golden baked-pancake gold-brown.
3 strawberry: strawberry red #D22116.
4 banana: pale banana yellow.
5 cookies & cream ice cream: white with small irregular black cookie crumbs speckled inside the body.
6 chocolate sauce: dark glossy chocolate brown.
Background: plain seamless light warm gray, no floor shadow, no labels, no numbers, no text, no props, no extra characters.
Do NOT change the shape between copies; only the fill color changes.
```

### R1, K1 a K4 y los 3 clips (2026-11-30)
- **R1 · referencia de personajes** (`entregas/R1-personajes.png`): las 6 mascotas sobre gris de estudio `#b9b3ac`. Es **solo referencia de personajes**; el fondo de las escenas lo define el prompt. Salió del K1 corregido, con una corrección para el segundo brazo del chocolate en café con leche `#a87b5a`.
- **K1** (`entregas/K1.png`): 6 mascotas saludando en la mitad de arriba, fondo `#1e130d`. Generada solo con R1. Antes hubo 2 intentos oscuros descartados (cara del banano invisible, borde de neón en el chocolate).
- **K2** (`entregas/K2.png`): las mascotas bajan y se derriten desde abajo. Solo R1. Salieron brillantes y con volumen, un ~40 % más grandes.
- **K3** (`entregas/K3.png`): 6 cintas de líquido que se trenzan en espiral. Referencias: K2 + `referencias/flujo-water-splash.png` (solo la física).
- **K4** (`entregas/K4.png`): el Cream desde **P1** (vista lateral, no la cenital, para no girar la cámara) sobre fondo `#1e130d`, a la derecha del centro.
- **Clips `magi-2`** (5 s, 1080p, 16:9, sin audio, solo primer y último cuadro, subidos con `/v1/uploads/images`). Prompts escritos con la skill cinematic-scene-director (TRICK, reglas, FAIL, NO):
  - Clip 1: K1 → K2 (`pendientes/20261130-170318-magi-2-1.mp4`). Desde los 2 s aparece una luz cálida arriba a la derecha, que desaparece en el cuadro 123: hay que cortarlo antes.
  - Clip 2: cuadro 123 del clip 1 → K3 (`pendientes/20261130-170733-magi-2-1.mp4`). Llega a K3 sin salto.
  - Clip 3: último cuadro del clip 2 → K4 (`pendientes/20261130-171259-magi-2-1.mp4`). Aparece el bowl, cae la crema, los quekes, la fruta, el helado y el chocolate. El último cuadro salta un poco. El helado queda más cubierto de chocolate que en K4.
- **Unión:** `magi-2` sube el contraste del primer cuadro (~10/255), así que las uniones llevan un fundido de 0,2 s. Clip 1 cuadros 0–121, clip 2 completo, clip 3 cuadros 0–122 → `pendientes/flujo-mascotas-preview.mp4` (14,4 s).
- **Gasto de la etapa:** 9 imágenes (0,316 USD) + 3 clips (1,20 USD) = **1,516 USD = 15,16 créditos**.
