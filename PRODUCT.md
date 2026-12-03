# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Next.js + Tailwind CSS v4 + shadcn/ui + motion + Supabase (base de datos, login del panel, fotos, tiempo real), desplegado en Vercel. Elegido por el cliente el 2026-11-24 frente a Astro + Keystatic, porque necesita panel de pedidos y calendario de sorpresas. Pagos en línea (Wompi, Bold o Mercado Pago): fase 2, sin decidir.

## Users
- **Clientes con antojo:** jóvenes y parejas de Popayán que llegan desde el enlace de Instagram, casi siempre en el celular; quieren ver el menú, armar su pedido y enviarlo por WhatsApp, ya o agendado.
- **Quien busca un regalo:** personas que quieren sorprender a alguien (cumpleaños, aniversario, "gracias") con un desayuno sorpresa o una cajita, con fecha, hora y dirección de entrega.
- **Turistas y visitantes:** gente de paso por Popayán que busca dónde comer postre; necesitan entender qué es un "queke", ver el local y saber cómo llegar.
- **Dueño y empleados (panel):** el dueño administra todo (productos, precios, horarios, temporadas, métricas); los empleados gestionan pedidos y marcan productos agotados.

## Product Purpose
Web propia de QUEKES (antes un menú genérico de OlaClick) para que pedir sea fácil desde el celular y el negocio quede organizado. **Objetivo #1: más pedidos** — más personas que arman su pedido y lo envían por WhatsApp. Secundarios: más sorpresas agendadas, más visitas al local y pedidos y sorpresas ordenados en el panel.

## Positioning
- Mini pancakes ("quekes") servidos en bowl, un formato casi inexistente en Popayán; la competencia local vende fresas con crema y postres tradicionales.
- Desayunos sorpresa completos: comida, globo con helio, tarjeta y entrega agendada.
- El local es una experiencia: casona blanca de Popayán con sombrillas naranjas, mural y mostrador iluminado; la gente va a pasar la tarde y a tomarse fotos.
- Hechos al momento.
- Casi ningún competidor del nicho tiene web propia (solo Instagram + WhatsApp).

## Operating Context
- El pedido termina en WhatsApp (+57 322 903 2759) con un mensaje armado por la web; cada pedido también se guarda en el panel con estado (nuevo, preparando, listo, entregado).
- Modalidad actual: "Pedir para luego"; cuando el local está cerrado solo se reciben pedidos agendados.
- Las sorpresas se agendan con fecha, hora, destinatario, dirección y mensaje de tarjeta.
- Dirección: Cra. 9 #18 Norte-327, Popayán, Cauca. Instagram: @quekes_. Google: 4,9 ★.
- Precios en COP, formato "$ 19.900".

## Capabilities and Constraints
- **Cliente:** menú por categorías; productos con opciones obligatorias (salsa, adición premium, adición clásica); tamaños Personal (bowl 26 oz, 7 quekes) y Para compartir (bowl 44 oz, 12 quekes); carrito; pedido por WhatsApp; estado abierto/cerrado en vivo; pedidos agendados; agotados visibles; enlace por producto; QR del menú para mesas; cotización de eventos.
- **Panel:** productos y adiciones, agotado del día, horarios y abierto/cerrado manual, temporadas por fecha (ej. San Valentín), pedidos con estados, calendario de sorpresas, zonas de domicilio, reseñas y fotos, métricas, roles dueño/empleado.
- **Legal:** aviso de privacidad (Ley 1581 de 2012, habeas data) porque se piden nombre, teléfono y dirección.
- **Terminología:** "queke" = mini pancake; plural "quekes"; nombre largo "Quekes Panquekes".
- **Sin decidir:** horario por día y festivos; si hay domicilio (zonas y costo); métodos de pago; anticipación mínima de las sorpresas; alérgenos por producto; dominio; nombre de la mascota; puntos/recompensas (no en la versión 1).

## Brand Commitments
- Nombre: QUEKES. Tagline del local: "Panquekes que despiertan sonrisas."
- Logo wordmark "que/kes" e isotipo "Q mordida"; mascota (blob con forma de Q, sonriente). Se usan como archivos del cliente, nunca recreados.
- Colores del local y del logo: durazno, crema, naranja vivo, menta (detalle en `documentos/marca/MARCA-QUEKES.md`).
- Voz: cálida, cercana, antojadora; español de Colombia; nada de MAYÚSCULAS sostenidas.
- Referencias de interacción elegidas por el cliente (hero con letras detrás de la imagen, scroll con imagen de fondo, mapa animado, transición entre productos, Text Reveal, carrusel Polaroid, Arrow Fill Button): ver `documentos/marca/MARCA-QUEKES.md` §2.

## Evidence on Hand
- Catálogo completo con precios: `documentos/negocio/ANALISIS-QUEKES.md` §4.
- Copy de la landing: `documentos/textos/TEXTOS-QUEKES.md`. Plan SEO: `documentos/seo/SEO-QUEKES.md`.
- Fotos de marca y local: `referencias/marca/01–12` (logo, fachada, interior, mural, isotipo, empaques, mascota).
- Fotos de producto de OlaClick a 800 px (`assets.olaclick.app`).
- Calificación 4,9 en Google (cantidad de reseñas: sin confirmar).
- **Ausentes, no inventar:** reseñas textuales, historia de la marca, horarios, zonas de domicilio, métodos de pago, logo/mascota en SVG, fotos de producto sin fondo, fotos de sorpresas entregadas.

## Product Principles
1. Pedir desde el celular en el menor número de toques: el pedido es el objetivo #1.
2. Lo que el dueño cambia en el panel (agotado, cerrado, precio) se ve al instante; nunca vender algo que no hay.
3. Mostrar el local y el producto reales; nada de fotos o reseñas inventadas.
4. Explicar el queke a quien no lo conoce sin frenar a quien ya sabe qué quiere.
5. Los regalos son una ocasión, no un producto más: agendar una sorpresa debe sentirse especial y seguro.

## Accessibility & Inclusion
Zoom habilitado (la versión de OlaClick lo bloqueaba). Toda animación respeta "reducir movimiento". Áreas táctiles cómodas para usar con el pulgar. Contraste legible sobre fondos durazno y naranja.
