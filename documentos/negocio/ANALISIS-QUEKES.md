# QUEKES — Análisis de la web actual y plan para la landing mejorada

## Context
El usuario quiere recrear (mejorada) la página de pedidos de QUEKES, hoy alojada en OlaClick
(`https://quekes.ola.click/products`, menú digital genérico de la plataforma). Se analizó con Firecrawl
(markdown, branding, links, imágenes, ficha de producto) y con el navegador. Este documento es la
fuente de verdad en formato estructurado para, paso a paso, decidir stack/plugins y construir.
Carpeta del proyecto: `C:\PROYECTO LANDING PAGE (QUEKES)` — **vacía** (se parte de cero).

---

## 1. Ficha del negocio (datos relevantes, verificados en la página)
```yaml
marca: QUEKES
que_es: Postres y desayunos a base de "quekes" (mini pancakes / poffertjes) en bowls, fresas con crema, crepes
ciudad: Popayán, Cauca, Colombia
direccion: Cra. 9 #18 Norte-327, Popayán
rating_google: 4.9   # enlace a reseñas de Google Maps (placeid ChIJMeXRPAADMI4Rc47iASAnvlg)
whatsapp: +57 322 903 2759   # CTA principal de pedido (wa.me)
instagram: "@quekes_"
moneda: COP (formato "$ 19.900")
modo_pedido: "Pedir para luego" — al momento del análisis: Cerrado, "solo recibimos pedidos agendados"
fidelizacion: banner "¡Gana puntos y recompensas!" (función de OlaClick) + "Cupón"
horarios: NO visibles en el scrape (pendiente pedir al cliente)
```

## 2. Estructura de secciones actual (orden en pantalla)
1. Barra superior verde: "¡Gana puntos y recompensas!" + icono de usuario (login OlaClick).
2. Portada: foto del local (mostrador blanco, empleada con delantal naranja, batidora menta).
3. Cabecera de tienda: logo, nombre, estado (Cerrado / Pedir para luego), ⭐4.9, dirección, botones WhatsApp e Instagram, botón "Información".
4. Barra de categorías sticky (scroll horizontal) + buscador + menú hamburguesa.
5. Listado por categoría: tarjeta = nombre, descripción truncada, precio, foto miniatura, botón "+".
6. Ficha de producto (página aparte): foto 800px, descripción, precio, grupos de opciones obligatorias, comentarios, cantidad, "Agregar".
7. Modal: "En este momento solo recibimos pedidos agendados. ¡Ok, gracias!".
8. Pie: "Reportar algo", "Crea tu menú digital con OlaClick" (publicidad de la plataforma).

## 3. Identidad visual
```yaml
plantilla_olaclick:          # colores del tema de la plataforma, NO de la marca
  fondo: "#DDECC3"           # verde pastel
  secundario: "#D4E3BB"
  acento_links: "#80BC97"    # verde menta
  texto: "#000000"
  fuente: Poppins (h1 24px, h2 20px, body 16px), radio 8px
marca_real:                  # sacado del logo y del local
  logo: cuadrado redondeado naranja-melocotón (~#F2A26B aprox.) con "que kes" en letras crema redondeadas
  local: blanco, naranja (delantales, puertas), toques menta/verde agua
  logo_url: https://assets.olaclick.app/companies/logos/8e5345e9-5b3d-4064-8796-35319d18dde4.webp
  portada_url: https://assets.olaclick.app/companies/backgrounds/14de9304-c2c7-4bdc-b81f-66dc095689cd.webp
recomendacion: usar naranja melocotón como primario + crema + menta como acento; el verde pastel de OlaClick choca con el logo.
```

## 4. Catálogo completo (13 categorías, 59 productos)
Fotos: `https://assets.olaclick.app/companies/products/images/{150|800}/<uuid>.webp` (150 = miniatura, 800 = ficha).
"Queke" = mini pancake. Tamaños: personal = bowl 26 oz / 7 quekes; grande = bowl 44 oz / 12 quekes.

```yaml
RECOMENDACION:            # ⚠ solo contiene "Agua" — categoría mal usada
  - {nombre: Agua 600ml, precio: 3000}

COMBOS_DE_DESAYUNO:       # incluyen jugo de naranja, bolsita, globo con helio y tarjeta especial
  - {nombre: Desayuno Sorpresa 1, precio: 32500, incluye: Queke Salado}
  - {nombre: Desayuno Sorpresa 2, precio: 34500, incluye: Queke Frutal}
  - {nombre: Desayuno Sorpresa 3, precio: 57000, incluye: Queke Salado + Queke Frutal}

REGALO:
  - {nombre: Cajita Especial, precio: 35000, desc: "vaso 16oz fresas con crema, 3 mini quekes, mango, queso, Nutella, mini flores y tarjeta"}

ESPECIAL_SAN_VALENTIN:    # ⚠ temporada (febrero) — ocultar fuera de fecha
  - {nombre: Especial San Valentín, precio: 18500, desc: "vaso 12oz, crema de la casa, fresa, mango, queso, 3 quekes red velvet, helado, crema de avellanas, frambuesas cubiertas, gomita de corazón"}

FRESAS_COQUETAS:          # el usuario elige 1 salsa + 1 adición premium + 1 adición clásica
  - {nombre: Fresas Coquetas Personales, precio: 17000, quekes: 3}
  - {nombre: Fresas Coquetas para 2, precio: 21000, quekes: 4}

PERSONALES:               # bowl 26 oz, 7 quekes
  - {nombre: Queke Tradicional, precio: 19900, lleva: crema de la casa, fresa, banano, chocolate de avellanas}
  - {nombre: Queke Frutal, precio: 22000, lleva: crema, fresa, banano, mango, kiwi, chocolate de avellanas}
  - {nombre: Queke Cream, precio: 23000, lleva: crema, fresa, banano, helado, Oreo, salsa de chocolate}
  - {nombre: Queke Krispy, precio: 24900, lleva: crema, fresa, durazno, masmelo derretido, Choco Krispis bañados en chocolate}
  - {nombre: Queke Fit, precio: 26500, lleva: yogurt griego, fresa, banano, granola, arándanos, almendras}
  - {nombre: Queke Salado, precio: 18900, lleva: huevos, ranchera, queso, sirope}

PARA_COMPARTIR:           # bowl 44 oz, 12 quekes — mismos sabores
  - {nombre: Queke Tradicional Grande, precio: 31000}
  - {nombre: Queke Frutal Grande, precio: 34000}
  - {nombre: Queke Cream Grande, precio: 37000}
  - {nombre: Queke Krispy para Compartir, precio: 42000}
  - {nombre: Queke Fit Grande, precio: 41000}
  - {nombre: Queke Salado Grande, precio: 32900}

ARMALO_TU_MISMO:          # base con crema de la casa + adiciones a elección
  - {nombre: Ármalo Personal, precio: 13000, tamaño: 26oz/7}
  - {nombre: Ármalo para Compartir, precio: 20000, tamaño: 44oz/12}

FRESAS_CON_CREMA:
  - {nombre: Fresas con Crema, precio: 13000, quekes: 3}

CREPES:
  - {nombre: Crepes, precio: 15000, lleva: crema de la casa, fruta a elección, chocolate de avellanas}

ADICIONES:                # 32 ítems, precio unitario COP
  6000: [Yogurt griego]
  5000: [Frambuesas cubiertas (3 mitades, choc. blanco+negro), Nutella, Quekes (7 und)]
  4000: [Helado, Crema de avellanas]
  3500: [Kinder, Queso, Ranchera, Kiwi, Fresa, Durazno en almíbar]   # ⚠ escrito "DURANZO"
  3000: [Arándanos, Salsa de chocolate, Biscolata]
  2500: [Chocorramito, Chocmelos, M&M, Chokis, Chips de chocolate, Almendras, Leche condensada, Mango]
  2000: [Banano, Mini chips, Granola, Sirope, Oreo en trocitos]
  1600: [Ositos]
  1500: [Piazza, Quipitos]

BEBIDAS_PREPARADAS:
  - {Milo: 9000, Chocolate: 7500, Café americano: 3000, Jugo de naranja: 8000}

BEBIDAS_REFRESCANTES:
  - {Agua con gas 600ml: 3500, Soda Hatsu: 4500, Té Hatsu 400ml: 6500, H2O: 4000, Bretaña: 4000}
```

### Grupos de opciones (ficha "Fresas Coquetas", obligatorios, mín. 1)
```yaml
salsa: [Avellanas, Chocolate, Lecherita]
adicion_premium: [Queso, Helado frutos del bosque, Helado de brownie, Helado vainilla chips, Helado tres leches,
                  Fresa, Arándanos, Kiwi, Kinder, Biscolata, Nutella, Frambuesas cubiertas]
adicion_clasica: [M&M, Chokis, Chips de chocolate, Mango, Banano, Granola, Oreo en trocitos, Piazza, Ositos,
                  Chocorramito, Mini chips, Chocmelos, Quipitos]
```
(Las fichas del resto de productos no se abrieron; probablemente "Ármalo" y "Crepes" tienen grupos similares.)

## 5. Textos y SEO actuales
- `<title>`: "QUEKES - Pide en línea. Menú, Precios y Teléfonos." (genérico de plataforma)
- meta description: "¡Consulta y Pide directo con nosotros!" / og: "Disfruta del sabor único de QUEKES…"
- keywords: "carta digital, olaclick…" → publicidad de OlaClick, no de QUEKES.
- Todo el copy de productos en MAYÚSCULAS, sin tildes, con erratas ("DURANZO", "CORAZON", "ADICION", "ARANDANOS").
- viewport bloquea el zoom (`user-scalable=no`) → problema de accesibilidad.

## 6. Qué descartar en la versión nueva (no relevante / no adecuado)
- Branding y publicidad de OlaClick (pie, keywords, login, puntos/cupón de la plataforma).
- Categoría "Recomendación" con solo un agua → reemplazar por "Los más pedidos" real.
- San Valentín fuera de temporada.
- Paleta verde de la plataforma (no es de la marca).
- Texto todo en mayúsculas y erratas; descripciones repetidas ("HELADO. → HELADO.").
- Bloqueo de zoom.

## 7. Propuesta de landing mejorada (secciones)
1. **Hero**: logo + titular de marca ("Mini pancakes en bowl, hechos al momento en Popayán"), foto de bowl, CTA "Pedir por WhatsApp" + "Ver menú", ⭐4.9 Google.
2. **Más pedidos**: 4–6 tarjetas destacadas (Queke Cream, Krispy, Frutal, Fresas Coquetas, Desayuno Sorpresa).
3. **Menú** con pestañas: Quekes (selector Personal 26oz / Compartir 44oz en la misma tarjeta, evita duplicar 6 productos), Fresas, Crepes, Ármalo tú mismo, Bebidas. Adiciones como tabla compacta, no 32 tarjetas.
4. **Regalos y desayunos sorpresa** (sección emocional: globo, tarjeta, cajita).
5. **Cómo pedir**: 3 pasos (elige → escribe por WhatsApp → agenda/recoge o domicilio).
6. **Reseñas** (enlace a Google) + **Instagram**.
7. **Ubicación y horarios** (mapa embebido, dirección, horarios — pendiente del cliente).
8. **Botón flotante de WhatsApp** con mensaje prellenado con el pedido.

## 8. Stack recomendado (lo mínimo que cumple)
- **Astro** (sitio estático, rápido, SEO) + **Tailwind CSS**. El catálogo vive en un `menu.json` con la estructura de la §4 — editar precios = editar un archivo.
- Pedido: carrito ligero en JS que arma el mensaje y abre `wa.me/573229032759?text=...` (sin backend, sin pasarela de pago).
- Imágenes: descargar las 800px del cliente (son suyas) y optimizar con `astro:assets`.
- SEO: Schema.org `Restaurant` + `Menu`, Open Graph propio, title/description reales.
- Hosting: Netlify o Vercel (gratis) + dominio propio.
- Skills/plugins de esta sesión útiles en cada paso: `impeccable` / `frontend-design-direction` (dirección visual), `animate` (micro-animaciones), `mobile-native` (pulido móvil), `ecc:seo` (SEO local), `run` + navegador integrado (verificar).
- Mantener OlaClick como respaldo es opcional; si se quiere carrito con pago online, se evalúa después.

## 9. Datos pendientes del cliente
- Horarios de atención y si hay domicilio (zonas/costo).
- Logo en vector (SVG) y color naranja exacto.
- ¿Mantener puntos/recompensas? ¿Pago online o solo WhatsApp?
- Fotos en alta de producto (las 800px sirven de inicio).

## 10. Competencia (paso 1, investigado con Firecrawl el 2026-11-23)
Hallazgo principal: **casi nadie del nicho tiene web propia**. Los negocios de mini pancakes y fresas
con crema en Colombia (Cali, Bogotá, Popayán) venden solo por Instagram/TikTok + WhatsApp. Una landing
cuidada ya diferencia a QUEKES.

```yaml
poffi.co:                     # mini pancakes, Colombia — WordPress + WooCommerce + Elementor
  secciones: [Nuestra historia, Quiénes somos, Misión, Visión, Mini pancakes, Pide en Rappi]
  pedido: botón a Rappi; ficha de producto con personalización de toppings ($12.900 / 10 und)
  bueno: historia de origen con emoción ("lo descubrimos en un viaje por Europa"), personalización
  malo: misión/visión sin valor para el cliente, sin reseñas, sin precios en portada
lacesta.com.co:               # café local, Colombia — Shopify
  secciones: [aviso domicilio, banners, pastelería, eventos (cotiza por WhatsApp), testimonios, desayunos, panes, Instagram]
  bueno: 84 reseñas con foto (Judge.me) en la home, sección eventos/catering con CTA WhatsApp, feed de Instagram
  malo: aviso negativo arriba ("no contamos con domicilio"), demasiadas categorías
littlepancakecompany.com.au:  # poffertjes, Australia — Squarespace
  bueno: titular que dice qué son ("mini dutch pancakes"), opciones sin gluten/vegano, cajas de regalo, franquicia
competencia_local_popayan:    # solo redes
  - Strawberry Blast: "las mejores fresas con crema de Popayán", horario visible (L-D 8am-9pm), adiciones brownie
  - Special Moments: fresas con chocolate + detalles y regalos
  - varios con "domicilio gratis zona norte" como gancho
otros_colombia: [mini pancakes Cali — pago contraentrega por WhatsApp, Bocaditos Cosmos — desayunos y cajitas sorpresa personalizadas]
```

### Qué copiar / qué le falta a QUEKES
1. **Reseñas visibles en la página** (como La Cesta): mostrar 3–4 reseñas reales de Google junto al 4.9, no solo un enlace.
2. **Historia corta de marca** (como Poffi) — 2 líneas en el hero o "Nosotros", sin misión/visión.
3. **Explicar qué es un "queke"** en el hero: "mini pancakes esponjosos en bowl" (como Little Pancake Co.). Mucha gente no conoce la palabra.
4. **Horario visible y estado abierto/cerrado** (como Strawberry Blast) — hoy QUEKES solo muestra "Cerrado".
5. **Sección regalos/eventos con CTA propio** (como La Cesta): desayunos sorpresa y cajitas → "Agenda tu sorpresa" por WhatsApp con fecha y hora.
6. **Métodos de pago y domicilio claros** (contraentrega, transferencia, zonas) — es lo primero que pregunta el cliente local.
7. **Opción "Fit"** ya existe (Queke Fit con yogurt griego): destacarla como alternativa saludable.
8. **Feed / enlace de Instagram** al final — es donde está la comunidad.
Evitar: avisos negativos arriba, misión/visión, catálogos con demasiadas categorías.

## 11. Textos y SEO (paso 2)
- Copy completo de la landing, sección por sección: [TEXTOS-QUEKES.md](../textos/TEXTOS-QUEKES.md)
- Plan de SEO local (keywords, title/H1/H2, JSON-LD, OG, checklist, Google Business Profile): [SEO-QUEKES.md](../seo/SEO-QUEKES.md)
- Titular elegido para H1: "Mini pancakes en bowl, hechos al momento en Popayán" (confirmar "hechos al momento").

## 12. Marca real, referencias y arquitectura
Ver [MARCA-QUEKES.md](../marca/MARCA-QUEKES.md): identidad visual extraída de las fotos del local (`referencias/marca/`),
referencias de animación del cliente, estructura móvil, funciones de restaurante y panel de administrador.
**Reemplaza el stack de la §8** (el panel de admin necesita base de datos).

## Verificación (cuando se implemente)
- `npm run dev` y revisar en el navegador integrado a 375px y escritorio.
- Comprobar que cada botón de pedido abre WhatsApp con el mensaje correcto y precios que coinciden con `menu.json`.
- Lighthouse (chrome-devtools) ≥ 90 en rendimiento, accesibilidad y SEO.
