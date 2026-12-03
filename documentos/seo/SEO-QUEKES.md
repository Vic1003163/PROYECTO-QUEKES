# Plan de SEO local — QUEKES (Popayán)
`[DOMINIO]` y `[PENDIENTE]` = datos por definir. No publicar el JSON-LD con placeholders dentro.
Las palabras clave salen del catálogo y la competencia (no hay volúmenes reales de Popayán): validar con Search Console y Google Business Profile a las 4–6 semanas.

## 1. Palabras clave
**Principal:** `postres en Popayán` (transaccional-local).

| # | Keyword | Intención | Dónde |
|---|---|---|---|
| 1 | fresas con crema Popayán | Transaccional (Strawberry Blast compite aquí) | Menú, H2 |
| 2 | desayunos sorpresa Popayán | Transaccional, regalo con fecha | Regalos |
| 3 | mini pancakes Popayán | Informacional + transaccional | Hero |
| 4 | quekes Popayán | Marca / descubrimiento | Hero |
| 5 | crepes Popayán | Transaccional | Menú |
| 6 | desayunos a domicilio Popayán | Solo si hay domicilio [PENDIENTE] | Cómo pedir |
| 7 | regalos sorpresa Popayán / cajita sorpresa | Transaccional (regalo) | Regalos |
| 8 | postres a domicilio Popayán | Solo si hay domicilio | Cómo pedir |
| 9 | postres saludables Popayán (Queke Fit) | Info + transaccional | Menú |
| 10 | postres cerca de mí | Local — la capta Google Business Profile | Ubicación |
| 11 | desayunos en Popayán | Transaccional | Regalos, menú |

Regla: cada término en un título/encabezado y en el texto, sin forzar. "Queke" siempre explicado con "mini pancakes".

## 2. Title, description, H1, H2
- **Title (57):** `QUEKES | Mini pancakes y fresas con crema en Popayán`
- **Description (150):** `Mini pancakes en bowl, fresas con crema, crepes y desayunos sorpresa en Popayán. Calificación 4.9 en Google. Pide por WhatsApp.`
- **H1 (único):** `Mini pancakes en bowl, hechos al momento en Popayán`

| Sección | H2 |
|---|---|
| Más pedidos | Los quekes más pedidos |
| Menú | Menú de quekes, fresas con crema y crepes (H3 por pestaña; Queke Fit como H3) |
| Regalos | Desayunos sorpresa y regalos en Popayán |
| Cómo pedir | Cómo pedir tus quekes por WhatsApp |
| Reseñas | Calificación 4.9 en Google (Instagram como enlace aquí) |
| Ubicación | Dónde estamos: Cra. 9 #18 Norte-327, Popayán |

## 3. JSON-LD (en `<head>` de `index.astro`)
Tipo `Restaurant`. `aggregateRating` es señal semántica; Google no muestra estrellas por reseñas propias. Precios = §4 del análisis; actualizar junto con `menu.json`. Ideal: generar `hasMenu` desde `menu.json` en vez de copiarlo a mano.

```json
{
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": "https://[DOMINIO]/#negocio",
  "name": "QUEKES",
  "description": "Mini pancakes (quekes) en bowl, fresas con crema, crepes y desayunos sorpresa en Popayán.",
  "url": "https://[DOMINIO]/",
  "image": "https://[DOMINIO]/og-quekes.jpg",
  "logo": "https://[DOMINIO]/logo-quekes.png",
  "telephone": "+573229032759",
  "priceRange": "$$",
  "servesCuisine": ["Postres", "Mini pancakes", "Crepes", "Desayunos"],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Cra. 9 #18 Norte-327",
    "addressLocality": "Popayán",
    "addressRegion": "Cauca",
    "addressCountry": "CO"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": "[PENDIENTE]", "longitude": "[PENDIENTE]" },
  "openingHoursSpecification": "[PENDIENTE: lista de {dayOfWeek, opens, closes}]",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "bestRating": "5",
    "reviewCount": "[PENDIENTE: número real de Google Maps]"
  },
  "sameAs": ["https://www.instagram.com/quekes_/", "[PENDIENTE: URL de Google Maps]"],
  "hasMap": "[PENDIENTE: URL de Google Maps]",
  "acceptsReservations": false,
  "hasMenu": {
    "@type": "Menu",
    "name": "Menú QUEKES",
    "url": "https://[DOMINIO]/#menu",
    "hasMenuSection": [
      {
        "@type": "MenuSection",
        "name": "Quekes personales (bowl 26 oz, 7 quekes)",
        "hasMenuItem": [
          { "@type": "MenuItem", "name": "Queke Tradicional", "description": "Mini pancakes con crema de la casa, fresa, banano y chocolate de avellanas.", "offers": { "@type": "Offer", "price": "19900", "priceCurrency": "COP" } },
          { "@type": "MenuItem", "name": "Queke Cream", "description": "Mini pancakes con crema, fresa, banano, helado, Oreo y salsa de chocolate.", "offers": { "@type": "Offer", "price": "23000", "priceCurrency": "COP" } }
        ]
      },
      {
        "@type": "MenuSection",
        "name": "Fresas con crema",
        "hasMenuItem": [
          { "@type": "MenuItem", "name": "Fresas con Crema", "description": "Fresas con crema de la casa y 3 mini quekes.", "offers": { "@type": "Offer", "price": "13000", "priceCurrency": "COP" } }
        ]
      },
      {
        "@type": "MenuSection",
        "name": "Desayunos sorpresa",
        "hasMenuItem": [
          { "@type": "MenuItem", "name": "Desayuno Sorpresa 2", "description": "Queke Frutal, jugo de naranja, bolsita, globo con helio y tarjeta especial.", "offers": { "@type": "Offer", "price": "34500", "priceCurrency": "COP" } }
        ]
      }
    ]
  }
}
```

## 4. Open Graph / Twitter
Imagen `public/og-quekes.jpg`, 1200×630, < 300 KB, URLs absolutas.
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="es_CO" />
<meta property="og:site_name" content="QUEKES" />
<meta property="og:title" content="QUEKES | Mini pancakes y fresas con crema en Popayán" />
<meta property="og:description" content="Mini pancakes en bowl, fresas con crema, crepes y desayunos sorpresa. Calificación 4.9 en Google. Pide por WhatsApp." />
<meta property="og:url" content="https://[DOMINIO]/" />
<meta property="og:image" content="https://[DOMINIO]/og-quekes.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="Bowl de mini pancakes con fresas y crema de QUEKES en Popayán" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="QUEKES | Mini pancakes y fresas con crema en Popayán" />
<meta name="twitter:description" content="Mini pancakes en bowl, fresas con crema, crepes y desayunos sorpresa en Popayán." />
<meta name="twitter:image" content="https://[DOMINIO]/og-quekes.jpg" />
```

## 5. Checklist técnico (Astro, una página)
- [ ] `<html lang="es-CO">`
- [ ] Viewport sin bloqueo de zoom: `width=device-width, initial-scale=1` (sin `user-scalable=no` ni `maximum-scale`)
- [ ] `site: 'https://[DOMINIO]'` en `astro.config.mjs`
- [ ] Canonical `<link rel="canonical" href={Astro.site} />`
- [ ] Sitemap con `@astrojs/sitemap`
- [ ] `public/robots.txt`: `User-agent: *` / `Allow: /` / `Sitemap: https://[DOMINIO]/sitemap-index.xml`
- [ ] Producción indexable; previews de Netlify/Vercel no
- [ ] Un solo H1, H2/H3 sin saltos; anclas `#menu`, `#regalos`, `#ubicacion`
- [ ] Alt descriptivo en español (ej. `Queke Cream: bowl de mini pancakes con helado y Oreo`); decorativas `alt=""`
- [ ] `astro:assets` `<Image>`: WebP/AVIF, width/height explícitos; hero `loading="eager"` + `fetchpriority="high"`, resto lazy
- [ ] Fuente autoalojada, `font-display: swap`, solo pesos usados
- [ ] JS mínimo: carrito WhatsApp en script pequeño / isla `client:idle`; menú en el HTML
- [ ] Mapa embebido `loading="lazy"` con `title`
- [ ] Teléfono y dirección como texto real (`tel:+573229032759`), idénticos a Google Business Profile
- [ ] Favicon, `theme-color`
- [ ] Validar: Rich Results Test, Lighthouse ≥ 90 en las 4 categorías, LCP < 2.5 s móvil
- [ ] Search Console: verificar dominio, enviar sitemap, pedir indexación
- [ ] Opcional: analítica sin cookies (Plausible o PostHog) con evento de clic en WhatsApp

## 6. Fuera de la web
**Google Business Profile** (el factor más fuerte en búsqueda local)
- Sitio: `https://[DOMINIO]/?utm_source=gbp&utm_medium=perfil`
- Categoría principal "Tienda de postres"; adicionales solo si son reales (Crepería, Restaurante de desayunos)
- NAP idéntico a la web; horarios [PENDIENTE]; atributos (domicilio, para llevar) solo si son reales
- Mínimo 10 fotos propias (fachada, bowls, fresas, desayuno sorpresa con globo, equipo), fotos nuevas cada mes
- Cargar 6–8 productos con el mismo precio que la web
- 1 publicación semanal; ocasiones (San Valentín, Día de la Madre) 2–3 semanas antes
- Preguntas frecuentes propias (¿domicilio?, ¿qué es un queke?, ¿cómo agendo un desayuno sorpresa?)
- Responder todas las reseñas

**Instagram @quekes_**
- Bio: `Mini pancakes en bowl, fresas con crema y desayunos sorpresa en Popayán 🍓 Cra. 9 #18 N-327 · Pide por WhatsApp 👇`
- Enlace: la web nueva (no OlaClick)
- Destacados: Menú, Desayunos sorpresa, Reseñas, Cómo pedir
- 5–6 hashtags relevantes, "Popayán" en los pies de foto

**3 acciones de reseñas**
1. Enlace corto + QR de reseña de Google (placeid `ChIJMeXRPAADMI4Rc47iASAnvlg`) en empaques, bolsa de sorpresas y mostrador.
2. Mensaje de WhatsApp 1–2 h después de entregar con el enlace. Sin descuentos a cambio (Google lo prohíbe).
3. 3–4 reseñas reales en la web con permiso + enlace al perfil.

## Pendientes que afectan el SEO
Dominio, horarios, coordenadas, número real de reseñas, URL de Google Maps, domicilio y zonas, 10+ fotos propias.
