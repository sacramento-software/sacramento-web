# Sacramento Software — sitio institucional

Sitio estático en **Astro 6.4.8** (salida 100 % estática, desplegable en Vercel Hobby sin configuración extra).
Reimplementa el diseño aprobado de `design/` (página con runtime React/Babel que **no** se despliega: es solo referencia visual).

## Stack
- Astro 6 + `@astrojs/sitemap` + `sharp` (imágenes con `astro:assets`). Sin React, sin Tailwind, sin CDN.
- JS vanilla en `src/scripts/` (TypeScript), cargado desde un único `<script>` de Astro (`main.ts`).
- Node ≥ 22.12 (Astro 7 exige ≥ 22.23.4: se quedó en la 6 por el Node local).

## Comandos
- `npm run dev` — servidor de desarrollo.
- `npm run build` — build estático en `dist/` (genera sitemap).
- `npm run preview` — sirve `dist/`.
- `npm run typecheck` — `tsc --noEmit` sobre los `.ts` (`astro check` no funciona aún con Astro 6).
- `npm run design` — sirve `design/` (referencia visual) con `npx serve`.
- `npm run icons` — regenera favicons e imagen OG en `public/` desde `src/assets/logo-mark.png`.

## Estructura
- `src/pages/index.astro` (es) y `src/pages/en/index.astro` (en): ambas usan `components/Landing.astro` con `lang`.
- `src/components/` una sección por componente (Header, Hero, Projects, About, Testimonials, Contact, Footer, Intro); `ui/` con Button, Card, Tag, Logo, Icon, LangToggle, ThemeToggle.
- `src/i18n/{es,en}.ts` textos (de `Component.COPY`); `src/data/projects.ts` parte visual de los proyectos.
- `src/styles/tokens/` copia de los tokens de `design/_ds`; `themes.css` modo claro (`:root`) y oscuro (`html[data-theme="dark"]`).
- `src/scripts/`: `theme.ts`, `intro.ts`, `lighthouse.ts` (haz del faro), `projects.ts` (sticky), `quiz.ts` (cuestionario de contacto), `reveal.ts`, `dom.ts` (setStyle con caché).

## Convenciones
- Nombres de variables, funciones y archivos en inglés; comentarios en español.
- Textos de las vistas en español neutro con tuteo ("Escríbenos"), no voseo.
- Estilos con los tokens CSS (`var(--fg-1)`, etc.); estilos de componente en `<style>` scoped.
- Idiomas: páginas estáticas separadas (`/` y `/en/`); el selector ES/EN solo enlaza, sin redirección automática.
- Dominio de producción: variable `SITE` (por defecto `https://sacramentosoftware.com`); también está en `public/robots.txt`.

## Comportamientos que no hay que romper
- Tema: script inline en `Base.astro` aplica `data-theme` e `intro-on` antes del primer render. Claves de `localStorage`: `ss-theme`, `ss-intro-seen`.
- Fuentes: las `@font-face` van **por peso** (400/500/600/700) apuntando al mismo archivo, como en `design/_ds`. Usar rangos de peso cambia el ancho del texto (fuentes variables).
- Los textos de `span` del diseño no llevan `text-wrap: pretty/balance`; los `p` y `h1-h4` sí (viene de `base.css`). Si usas `p`/`h3` donde el diseño tenía `span`, fuerza `text-wrap: wrap`.
- Rendimiento: el haz del faro y la intro se posicionan con `transform` (no `left/top`) y escriben estilos con `setStyle` (sin repetir valores) para no forzar layout en cada frame.
- `prefers-reduced-motion`: sin intro, sin entrada/reveal, haz estático sin seguir al mouse, sin `scroll-behavior: smooth`.
- Faro en móvil (< 640 px): abajo a la derecha y con la base desvanecida. El haz barre solo y sigue al dedo (eventos `touch*` passive, sin bloquear el scroll).
- Inicio: sin la franja de arena del diseño original (se quitó a propósito); el faro se apoya en el borde inferior.
- Inicio desde 640 px: entra completo en el alto visible. Título, espacios, textos y botones escalan juntos con `--u` (`Hero.astro`), el menor entre lo que permite el ancho y el alto. Si se agrega contenido o cambia el título, recalcular el 655 (alto del bloque de texto en el diseño) y revisar 1280x600, 1366x640 y 2560x1300.
- Proyectos en móvil (< 768 px): misma secuencia fija que en desktop, compacta; el título se va con el scroll (`top` negativo del sticky, que lee `projects.ts`). La lista vertical queda solo para pantallas muy bajas: la decide `projects.ts` (atributo `data-list`) midiendo `--vh`. `data-list` viene en el HTML para que sin JS se vean todos los proyectos. Para altos usar `var(--vh)` (`themes.css`: `svh`, o `vh` en navegadores viejos). No usar `innerHeight` ni `@media` por alto: cambian al esconderse la barra del navegador y la sección salta.
- Cuestionario de contacto: no envía ni guarda datos. `quiz.ts` une las frases (`text`) de las opciones elegidas y arma el enlace de WhatsApp. Las preguntas y frases están en `src/i18n/`; una opción con `text` vacío no agrega nada. Sin JS, el botón abre el chat vacío.

## Verificación
Comparar contra `design/` (`npm run design` en :3000 y `npm run preview` en :4321) a 1366, 820 y 390 px; Lighthouse móvil sobre `dist/`.
