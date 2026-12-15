# Plan GEO y SEO — Vivero Campoverde

Objetivo: que ChatGPT, Gemini, Perplexity, Claude y Google (Maps y AI Overviews) recomienden a Vivero Campoverde cuando alguien busque un vivero, plantas, arreglo de jardines o entregas de plantas en Guayaquil y alrededores.

Los asistentes de IA recomiendan negocios cuando encuentran **la misma información, en varios sitios fiables, fácil de leer y de verificar**. El plan trabaja tres frentes: la web, Google Business Profile y directorios, y las reseñas.

## Datos oficiales del negocio (NAP)

Copiar **exactamente igual** en la web, Google, Bing, Apple Maps, redes y directorios. Las diferencias confunden a Google y a las IA.

| Dato | Valor |
|---|---|
| Nombre | Vivero Campoverde |
| Dirección | Mz. 1 Villa 1, Coop. Quisquis, Guayaquil 090507, Ecuador |
| WhatsApp / teléfono | +593 98 400 7967 |
| Email | ga99buggi@gmail.com |
| Web | https://viverocampoverde.netlify.app |
| Horario | Lunes a viernes 08:00–16:30 · Sábados 08:00–14:00 · Domingos cerrado |
| Locales | Uno solo |
| Experiencia | 30 años vendiendo plantas |
| Entregas a domicilio y fletes | Guayaquil, Samborondón, Vía a la Costa, Chongón |
| Servicios | Plantas de interior · Plantas de exterior (ornamentales, frutales, arbustos) · Arreglo de jardines · Limpieza y mantenimiento de jardines · Asesoría · Pedidos para empresas · Entrega a domicilio y fletes |
| Clientes empresa | Corporación El Rosado, Puerto Azul, Universidad Laica Vicente Rocafuerte, Eddy's BBQ, Extasis Motel |

**Descripción corta (para Google, redes y directorios, máx. 750 caracteres):**

> Vivero Campoverde lleva 30 años vendiendo plantas en Guayaquil. Ofrecemos plantas de interior para casas y oficinas, y plantas de exterior: ornamentales, frutales y arbustos. También arreglamos, limpiamos y mantenemos jardines de hogares y empresas, y hacemos entregas a domicilio y fletes en Guayaquil, Samborondón, Vía a la Costa y Chongón. Trabajamos de forma directa y nos adaptamos a lo que cada cliente necesita. Atendemos de lunes a viernes de 8:00 a 16:30 y los sábados de 8:00 a 14:00. Escríbenos por WhatsApp para cotizar.

## Hecho

| Qué | Dónde |
|---|---|
| Ficha del negocio para IA y Google (Schema `GardenStore`): dirección, coordenadas, horario, zonas, servicios, contacto | `src/shared/seo/structuredData.ts` |
| Preguntas frecuentes visibles + Schema `FAQPage` (8 preguntas: ubicación, horario, entregas, experiencia, plantas, jardines, empresas, pedidos) | `src/features/faq` |
| `robots.txt` abierto a los rastreadores de IA (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, Bingbot…) | `src/pages/robots.txt.ts` |
| `llms.txt` con el resumen del negocio | `src/pages/llms.txt.ts` |
| `sitemap.xml` | `@astrojs/sitemap` |
| Título, descripción, canonical y vista previa al compartir (Open Graph) | `src/layouts/BaseLayout.astro`, `public/og-image.png` |
| Horario visible en "Visítanos" | `src/features/location` |
| "30 años vendiendo plantas" en "Nosotros" | `src/features/about` |
| Email y WhatsApp reales | `src/shared/config/site.ts` |
| Logo, favicon e iconos | `design/logo/`, `public/` |

La web está en **https://viverocampoverde.netlify.app** (Netlify, conectado a GitHub: cada push a `main` se publica solo). Si se conecta un dominio propio en Netlify, la web lo toma sola.

Todos los datos salen de `src/shared/config/site.ts`: al cambiar un dato ahí se actualizan la web, el Schema, `llms.txt`, el sitemap y `robots.txt`.

## Pendiente

### Google (GEO)

- [x] ~~Poner la web en la ficha~~ → hecho (5-dic-2026).
- [ ] **Google Search Console:** *search.google.com/search-console* → *Add property* → *URL prefix* → `https://viverocampoverde.netlify.app` → método *HTML tag* → pasar la etiqueta `<meta name="google-site-verification" ...>` para ponerla en la web → verificar → *Sitemaps* → enviar `sitemap-index.xml`.
- [ ] **Solicitar indexación (reintentar):** el 5-dic-2026 Search Console dio "Cuota superada". Volver a intentarlo: *Inspección de URLs* → `https://viverocampoverde.netlify.app/` → *Solicitar indexación*. El sitemap ya está bien: `sitemap-0.xml` salió *Correcto* el 5-dic-2026 (1 URL descubierta).
- [x] ~~**Bing Webmaster Tools**~~ → hecho (5-dic-2026, importado desde Search Console). Sitemap en *Success* y página de inicio enviada en *URL Submission*. Volver a usar *URL Submission* solo si se añaden páginas nuevas.
- [x] ~~Verificar Google Business Profile~~ → ya verificada: 4,5 ★, 12 reseñas, 399 interacciones.
- [x] ~~Completar la ficha~~ → subido (5-dic-2026): categorías, descripción, horario, zonas, contacto.
- [ ] **Nombre de la ficha:** quedó "Vivero Campoverde Sixto Ivan". Cambiar a **"Vivero Campoverde"** (igual que la web), salvo que el letrero del local diga otra cosa.
- [ ] **Definir métodos de pago** (efectivo, transferencia, tarjeta…) y marcarlos en *Edit profile → More → Payments*. También van a la web.
- [ ] **Horario de feriados** (24, 25 y 31 de diciembre y 1 de enero) en *Edit profile → Hours → Special hours*.
- [ ] **Fecha de apertura** (año, hacia 1996) en *Edit profile → About → Opening date*.
- [ ] **Edit services:** añadir los 7 servicios con su descripción.
- [x] ~~Responder las reseñas con texto~~ → hecho (5-dic-2026). Seguir respondiendo cada reseña nueva.
- [ ] **Fotos reales**, unas 10–15: entrada y letrero, plantas, camión de fletes, equipo, jardines antes y después. Logo: `public/icon-512.png`.
- [ ] **Pedir reseñas** a cada cliente satisfecho con el botón *Ask for reviews* (meta: 20 nuevas en 3 meses, 50 en 6).
- [ ] **Publicar novedades** (*Posts*) cada semana o dos: plantas nuevas, trabajos hechos, ofertas.
- [x] ~~Enlace de la ficha~~ → `https://share.google/cBrhZ07doAqjp9RoP` (en la web va la URL estable `https://www.google.com/maps?cid=6593165375427635133`).
- [ ] **Bing Places** (importar desde Google; ChatGPT busca con Bing) y **Apple Business Connect**.

### Redes sociales

- [ ] **Crear Facebook, Instagram y TikTok** con el nombre, dirección, horario, WhatsApp y descripción oficiales de arriba.
- [ ] Usar como foto de perfil el logo (`public/icon-512.png`).
- [ ] Pasar los enlaces para añadirlos a la web y a la ficha de Google (*Edit profile → Contact → Social profiles*).
- [ ] Publicar fotos y videos cortos de plantas, entregas y jardines arreglados, mencionando la zona.

### Web y dominio

- [x] ~~Publicar en Netlify~~ → https://viverocampoverde.netlify.app (5-dic-2026), conectado a GitHub: cada push a `main` se publica solo.
- [ ] **Comprar el dominio** (recomendado `viverocampoverde.com`) y conectarlo en Netlify (*Domain management*). No hace falta tocar el código: la web toma el dominio de Netlify sola.
- [ ] **Tienda virtual:** el botón "Ir a la tienda" apunta a `tienda.example.com` (enlace roto en la web publicada). Decidir: pasar el enlace real o cambiarlo por "Pedir por WhatsApp".

### Contenido

- [ ] **Plantas más vendidas**, con su nombre común (palmeras, crotos, veraneras…).
- [ ] **2 o 3 testimonios** de clientes, mejor de empresas, con su permiso.
- [ ] **Confirmar si hay más zonas de entrega** seguras (p. ej. La Aurora, Daule, Puerto Azul…).

### Directorios y menciones

- [ ] **Directorios de Ecuador** con los mismos datos: Páginas Amarillas Ecuador, Cylex, Infobel, Foursquare.
- [ ] **Pedir a las empresas clientes** una mención o enlace a la web.

### Lo hago yo cuando lleguen los datos

- [ ] Cuando esté publicada: poner la web en la ficha de Google (*Edit profile → Contact → Website*).
- [x] ~~Dar de alta la web en Google Search Console y enviar el sitemap~~ → hecho (5-dic-2026). Falta Bing (arriba, en Google GEO).
- [ ] Añadir las redes sociales a `sameAs` en `site.ts` (la ficha de Google ya está).
- [ ] Mostrar las estrellas y reseñas de Google en la web.
- [x] ~~Poner la etiqueta de verificación de Search Console en la web~~ → hecho (`siteConfig.verification.google`).
- [ ] Pregunta frecuente de stock: "¿Cómo sé si tienen la planta que busco?" → pedir fotos por WhatsApp antes de venir (lo piden dos reseñas).
- [ ] Preguntas frecuentes de métodos de pago y de plantas (poca luz, clima de Guayaquil).
- [ ] Fotos reales en la web con texto alternativo descriptivo.
- [ ] Páginas propias por servicio: `/arreglo-de-jardines`, `/plantas-de-interior`, `/plantas-de-exterior`, `/empresas`, `/entregas`.
- [ ] Sección de testimonios con Schema `Review`.

## Cómo responder reseñas

**Dónde:** busca "Vivero Campoverde" en Google con la cuenta del negocio → en el panel *Your business on Google* pulsa **Read reviews** → en cada reseña pulsa **Reply** → escribe → **Reply** / **Post**. Desde el móvil: app de **Google Maps** → pestaña *Business* (o tu foto de perfil → *Your Business Profile*) → *Reviews* → *Reply*.

**Cómo:**

- Responder **todas**, también las antiguas y las de solo estrellas.
- Cortas, con el nombre de la persona, el servicio y la zona si se sabe.
- A las negativas: agradecer, sin discutir, ofrecer solución por WhatsApp.

**Plantillas:**

- **5 ★ con texto:** "Gracias, [nombre]. Nos alegra que las plantas para su casa en [zona] le hayan gustado. ¡Lo esperamos pronto en Vivero Campoverde!"
- **5 ★ sin texto:** "Gracias por su visita y por confiar en Vivero Campoverde. ¡Lo esperamos pronto!"
- **Arreglo de jardín:** "Gracias, [nombre]. Fue un gusto arreglar su jardín en [zona]. Para el mantenimiento, escríbanos por WhatsApp cuando lo necesite."
- **Negativa:** "Lamentamos su experiencia, [nombre]. Queremos solucionarlo: escríbanos al WhatsApp 098 400 7967 y lo atendemos directamente. Gracias por avisarnos."

## Guía: verificar Google Business Profile

**Estado (5-dic-2026): la ficha ya está verificada y la gestiona el negocio.** Saltar al paso 4.

La ficha se llama hoy **"Vivero Campoverde Campoverde Sixto Ivan"**, categoría *Garden center*, 4,5 ★ con 12 reseñas. No crear otra (las fichas duplicadas se penalizan).

### 1. Prepara la cuenta

1. Usa una cuenta de Google del negocio (por ejemplo `ga99buggi@gmail.com`), no una personal que pueda perderse.
2. Ten a mano: el teléfono +593 98 400 7967, el horario, la descripción corta de arriba y algunas fotos.

### 2. Reclama la ficha

1. Abre **Google Maps** en el móvil o en el ordenador y busca "Vivero Campoverde Campoverde Sixto Ivan".
2. Abre la ficha y pulsa **"¿Es el propietario de esta empresa?"** o **"Reclamar esta empresa"**.
3. Pulsa **"Administrar ahora"** y sigue los pasos.
4. Si Google dice que **otra persona ya la gestiona**, pulsa **"Solicitar acceso"**. Esa persona recibe un aviso y tiene unos días para responder. Si no responde, Google suele permitir reclamarla.

### 3. Verifica que eres el dueño

Google ofrece **uno o varios métodos** según el negocio; elige el que aparezca:

- **Video (el más habitual en Ecuador).** Graba un solo video continuo, sin cortes, de 1 a 2 minutos:
  1. **Fuera:** el nombre de la calle o un punto conocido cercano y la entrada del vivero.
  2. **El letrero** o algo con el nombre "Vivero Campoverde".
  3. **Dentro:** plantas, macetas, el área de trabajo.
  4. **Algo que solo tiene el dueño:** abrir la puerta o la caja con las llaves, el RUC o una factura del negocio, las herramientas o el camión de fletes.
  Sube el video desde la app de Google Maps o desde el enlace de Google.
- **Teléfono o SMS:** Google envía un código al número de la ficha.
- **Correo:** Google envía un código al email.
- **Carta postal:** poco común en Ecuador; llega un código a la dirección.

Google revisa en **hasta 5 días hábiles** (a veces menos). No cambies el nombre ni la dirección mientras está en revisión.

### 4. Completa la ficha (cuando esté verificada)

1. **Nombre:** cambiar a **"Vivero Campoverde"**, el nombre real del negocio. Google prohíbe añadir palabras extra; este cambio puede pedir una nueva verificación, así que hazlo después de verificar.
2. **Categoría principal:** *Plant nursery* (Vivero). **Secundarias:** *Garden center* (Centro de jardinería), *Gardener* (Jardinero), *Landscaper* (Paisajista) si hacéis diseño.
3. **Dirección y pin:** comprobar que el pin está exactamente en la entrada.
4. **Zona de servicio:** Guayaquil, Samborondón, Vía a la Costa, Chongón.
5. **Horario:** lunes a viernes 08:00–16:30, sábados 08:00–14:00, domingos cerrado. Añadir **horarios especiales** en feriados.
6. **Teléfono:** +593 98 400 7967 y activar el **chat / WhatsApp** si lo ofrece.
7. **Web:** el dominio cuando lo tengamos.
8. **Descripción:** la descripción corta de arriba.
9. **Servicios:** cada uno de la lista de arriba, con una frase.
10. **Atributos:** "Entrega a domicilio", formas de pago, etc.
11. **Fotos:** logo (`public/icon-512.png`), portada (`public/og-image.png` o una foto del vivero), exterior, interior, equipo y trabajos. Subir fotos nuevas cada mes.

### 5. Úsala cada semana

- **Reseñas:** en la ficha, botón **"Pedir reseñas"** → copiar el enlace y enviarlo por WhatsApp al terminar cada venta o trabajo. Responder todas.
- **Novedades:** publicar una foto o una oferta cada semana o dos.
- **Preguntas y respuestas:** responder rápido y con datos concretos.

### No hacer

- No crear una segunda ficha.
- No poner palabras clave en el nombre ("Vivero Campoverde plantas baratas Guayaquil").
- No comprar ni inventar reseñas, ni ofrecer regalos a cambio de ellas: Google puede suspender la ficha.

## Medición · mensual

1. Preguntar en ChatGPT, Gemini, Perplexity y Google:
   - "¿Qué vivero me recomiendas en Guayaquil?"
   - "¿Quién arregla jardines en Samborondón?"
   - "Vivero con entrega a domicilio en Vía a la Costa"
   - "Plantas para empresas en Guayaquil"
   Anotar si aparece Vivero Campoverde, en qué posición y qué fuente cita.
2. Revisar Google Search Console y las estadísticas de Google Business Profile (búsquedas, llamadas, rutas, clics a WhatsApp).
3. Preguntar a los clientes nuevos cómo os encontraron.

## Herramientas

- **Skill `geo-local-optimizer`** instalada en los proyectos de Gabriel (`/Users/matox/Documents/Gabriel/.claude/skills/`): estrategia GEO para negocios locales.
- **`geo-seo-claude`** (no instalada): auditoría técnica de una URL. Útil cuando la web esté publicada con dominio propio.
