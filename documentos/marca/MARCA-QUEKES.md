# QUEKES — Identidad de marca, referencias y arquitectura (mobile-first)
Entrada para `impeccable init`. Fotos fuente en `referencias/marca/` (01–12).
Colores en HEX = estimados a ojo desde fotos; confirmar con el manual de marca del cliente.

## 1. Identidad visual real (extraída de las fotos, sin productos ni personas)

### Logo
```yaml
wordmark: "que / kes" en dos líneas, letras crema gordas, blandas y onduladas (estilo "groovy" años 70, formas de burbuja/masa)
  fondo: durazno            # 01-logo-wordmark
isotipo: la "Q" con un mordisco arriba a la izquierda (= un queke mordido) y un hueco ovalado
  usos: mostrador retroiluminado (04, 08), sticker de empaques (05, 06), menú
letrero_fachada: "Quekes" en naranja con contorno crema + "panquekes" en cursiva monolínea debajo   # 02, 09, 11
nombre_largo: "Quekes Panquekes"
```

### Color
```yaml
durazno:      "#FBB273"   # fondo del logo — color de marca principal
crema:        "#FEF5E7"   # letras del logo, fondos claros
naranja_vivo: "#EE6A24"   # sombrillas, mostrador, mesas, puertas, lámparas, letras del letrero
menta_salvia: "#8CC2B4"   # remates de lámparas, ilustraciones, mascota
coral_suave:  "#E9A08A"   # ilustraciones del mural
madera:       "#D8A66B"   # butacos
texto:        "#3A2418"   # propuesta: chocolate oscuro en vez de negro (más cálido)
regla: durazno + crema dominan; naranja vivo para acciones (CTA, precios, estado); menta como acento fresco; nada de verde pastel de OlaClick
```

### Tipografía (dirección; fuentes exactas se deciden en impeccable init)
```yaml
display:   redondeada, gorda, blanda (eco del wordmark). Candidatas Google Fonts: Bagel Fat One, Shrikhand, Chango
ui_texto:  redondeada geométrica legible en móvil. Candidata: Fredoka (variable) o Nunito
acento:    hecha a mano, informal (eco del mural "Panquekes que despiertan sonrisas." y de "panquekes" del letrero). Candidatas: Caveat Brush, Gochi Hand
regla: el wordmark se usa SIEMPRE como SVG del logo, no recreado con fuente
```

### Ilustración y personaje
```yaml
mascota: blob con forma de Q mordida, cara sonriente, bracitos saludando; en menta (12) y en naranja (mural, 03). Nombre: [PENDIENTE]
patrones_mural: flores de 6–8 pétalos, asteriscos/estrellas, hojas, garabatos en zigzag, manchas orgánicas — menta, coral y naranja sobre blanco
tagline_oficial: "Panquekes que despiertan sonrisas."   # pintado en el mural
uso_web: patrones como decoración sutil de fondo entre secciones; mascota en estados vacíos (carrito vacío, cerrado, 404, "¡gracias!")
```

### Iluminación y ambiente
- Cálida y dorada. Lámparas de campana esmaltadas (naranja por fuera, crema por dentro) con remate menta.
- Isotipo retroiluminado con halo naranja → en web: brillo suave (glow) en el isotipo y sombras teñidas de naranja, nunca grises.
- Exterior soleado, luz natural fuerte.

### El local
- **Fuera (02, 09, 11):** casona blanca típica de Popayán ("ciudad blanca") con balcón de hierro forjado; letrero corpóreo en la fachada; sombrillas, mesas redondas y canecas naranjas con logo; butacos de madera; piso de baldosa terracota.
- **Dentro (08, 10):** paredes blancas con mural de ilustraciones; mostrador naranja acanalado (listones verticales) con el isotipo luminoso; mesas naranjas de esquinas redondeadas; butacos de madera con patas naranjas; arco y puerta de tablero naranjas; plantas tropicales.
- **Empaques (06):** bowl kraft con sticker circular (crema con logo / naranja con isotipo), vaso transparente con sticker naranja.
- **Detalles reutilizables en web:** textura de listones verticales (mostrador) como separador; esquinas redondeadas generosas (mesas); arco como marco de fotos.

## 2. Referencias de interacción (del cliente) → dónde y cómo en móvil
Las 4 de motionsites.ai piden inicio de sesión; se interpretan por la descripción del cliente.

| Referencia | Qué le gusta | Uso en QUEKES | Versión móvil |
|---|---|---|---|
| chocolate-bars | intro: la imagen baja y las letras quedan detrás | **Hero**: wordmark "que/kes" gigante en crema sobre durazno; un bowl recortado (PNG sin fondo) cae al frente con rebote suave | el wordmark apilado en 2 líneas encaja natural en pantalla vertical |
| cast-and-render | scroll con imagen de fondo | **"Ven al local"**: foto de fachada/interior fija detrás mientras tarjetas (horario, ambiente, cómo llegar) suben encima | `position: sticky` (no `background-attachment: fixed`, que falla en iPhone) |
| redline-mars-hero | animación al buscar en el mapa | **Ubicación**: mapa ilustrado que hace zoom Colombia → Popayán → pin con el isotipo; botón "Cómo llegar" abre Google Maps | SVG animado liviano, no mapa 3D |
| lena-varga-hero | transición para pasar entre productos | **Los más pedidos**: un producto a pantalla completa, se desliza con el dedo; fondo y texto cambian con transición | swipe horizontal + flechas |
| Magic UI Text Reveal | texto que se revela con el scroll | **Historia / qué es un queke** y tagline | frase corta (≤ 20 palabras); en móvil el bloque ocupa ~2 pantallas de scroll |
| Polaroid Line Carousel | polaroids en tendedero | **Momentos / desayunos sorpresa**: fotos de sorpresas entregadas y del local | ya soporta dedo + scroll vertical; fondo crema, cuerda color madera |
| Arrow Fill Button | botón con relleno y flecha al hover | **CTAs** "Pedir ahora", "Agenda tu sorpresa" | en móvil se activa al tocar (ya lo trae); naranja vivo + relleno crema |

Reglas de rendimiento móvil: máximo un efecto pesado por pantalla; todo respeta "reducir movimiento"; secciones animadas cargan perezosamente; LCP < 2.5 s (el hero no espera a la animación para mostrar el texto).

### Cómo usar Magic UI Text Reveal
- Instalar: `npx shadcn@latest add @magicui/text-reveal` (crea `components/ui/text-reveal.tsx`; depende de `motion`).
- Uso: `<TextReveal>Un queke es un mini pancake esponjoso, hecho al momento.</TextReveal>`
- Cómo funciona: un contenedor alto (~200vh) con un bloque `sticky`; `useScroll` mide el avance y cada palabra pasa de opacidad baja a 1 en su tramo del scroll. Solo acepta texto plano (string) como hijo.
- Ajustes típicos: `className` para color/tamaño; bajar la altura del contenedor si en móvil se siente largo; con reducir movimiento, mostrar el texto completo.

## 3. Estructura de la página (orden en móvil)
0. **Barra superior fija:** isotipo Q, píldora "Abierto · cierra 9 pm" / "Cerrado · abre mañana 8 am", carrito.
1. **Hero** (chocolate-bars) + tagline "Panquekes que despiertan sonrisas." + CTA "Pedir ahora" + ★4,9.
2. **Qué es un queke** (Text Reveal).
3. **Los más pedidos** (lena-varga).
4. **Menú** con chips de categorías fijas arriba; tarjeta → hoja inferior (bottom sheet) con opciones obligatorias (salsa / premium / clásica), cantidad y "Agregar".
5. **Regalos y desayunos sorpresa** (Polaroid) + formulario "Agenda tu sorpresa" (fecha, hora, para quién, dirección, mensaje de tarjeta).
6. **Ven al local** (cast-and-render).
7. **Ubicación y horario** (redline-mars) + "Cómo llegar" + llamar.
8. **Reseñas** (3–4 reales) + Instagram.
9. **Preguntas frecuentes:** domicilio, pagos, anticipación de sorpresas, alérgenos.
10. **Footer** + aviso de privacidad.
- **Barra inferior fija (zona del pulgar):** "Ver pedido (2) · $45.000" → resumen → envía a WhatsApp. El botón flotante de WhatsApp se oculta cuando hay carrito.

## 4. Funciones extra para un restaurante
### Cliente
- Carrito con opciones obligatorias y validación; pedido final por WhatsApp con mensaje armado.
- Estado abierto/cerrado en vivo y pedidos agendados (fecha y hora) cuando está cerrado.
- Domicilio por zonas con costo, o recoger en el local.
- Métodos de pago visibles (Nequi, Daviplata, transferencia, efectivo…).
- Productos agotados marcados (no se pueden agregar).
- Info de alérgenos (lácteos, gluten, frutos secos, huevo).
- Enlace propio por producto (para compartir en Instagram) y QR del menú para las mesas.
- Cotización de pedidos grandes / eventos / cumpleaños.
- Aviso de privacidad (Ley 1581 de 2012, habeas data) porque se piden nombre, teléfono y dirección.

### Panel de administrador (dueño y empleados)
1. **Productos:** crear/editar, precio, foto, categoría, orden, destacado, **agotado hoy** (un toque).
2. **Adiciones y grupos de opciones** (salsas, premium, clásicas) con precio.
3. **Tienda:** abierto/cerrado manual, horario por día, festivos, aviso superior ("hoy cerramos a las 6").
4. **Temporadas y promos:** activar/desactivar por fechas (San Valentín, Día de la Madre).
5. **Pedidos:** cada pedido se guarda antes de abrir WhatsApp → lista con estados (nuevo, preparando, listo, entregado) y **calendario de sorpresas agendadas**.
6. **Domicilio:** zonas y costos.
7. **Contenido:** reseñas destacadas, fotos de la galería, textos de FAQ.
8. **Métricas:** visitas, clics en WhatsApp, productos más vistos y más pedidos.
9. **Usuarios y roles:** dueño (todo) y empleado (pedidos y agotados).

## 5. Arquitectura (cambia §8 del análisis)
**Decisión del cliente (2026-11-24): Next.js + Supabase.**

El panel de administrador y el guardado de pedidos necesitan base de datos; `menu.json` ya no alcanza.
- **Recomendado:** Next.js + Tailwind v4 + shadcn/ui + `motion` + Supabase (base de datos, login del admin, fotos, tiempo real) en Vercel. Todos los componentes de referencia (Magic UI, Arrow Fill Button, Polaroid) son React/shadcn y encajan directo. Costo: planes gratis al inicio.
- **Alternativa más pequeña:** Astro + islas React + Keystatic (panel que edita archivos, sin base de datos). Más simple, pero cada cambio tarda ~1 min en publicarse y **no** hay panel de pedidos ni calendario de sorpresas.
- Pagos en línea (Wompi, Bold o Mercado Pago) quedan para una fase 2.
