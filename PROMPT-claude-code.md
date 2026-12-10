# Prompt para Claude Code

Abrí Claude Code en la raíz del repo (`claude`), pasá a plan mode con Shift+Tab y pegá todo lo que está debajo de la línea.

---

Contexto: este repo es el sitio institucional de Sacramento Software (empresa uruguaya de
sistemas de gestión a medida e IA). En design/ está la versión aprobada del diseño como
página estática: design/index.html (template .dc.html + clase Component con toda la lógica),
design/_ds/ (tokens CSS, fuentes, componentes del sistema de diseño) y design/assets/.
Abrí design/index.html en el navegador con `npx serve design` para verlo funcionando.

Objetivo: reimplementar esa página en Astro (última versión estable), salida 100% estática,
lista para desplegar en Vercel (plan Hobby) sin configuración extra.

Requisitos:
1. Fidelidad visual total con design/: mismos textos, colores, tipografías, espaciados,
   breakpoints y animaciones. Si algo no se puede replicar igual, avisame antes de cambiarlo.
2. Sin React ni Babel en el cliente. HTML estático + CSS + JS vanilla mínimo, cargado solo
   donde haga falta (scripts de Astro o un componente aislado).
3. Secciones: header fijo, hero con faro, proyectos (scroll fijo con 3 proyectos), nosotros
   (frase + 4 cards con íconos), testimonios (3 cards), contacto (WhatsApp y correo), footer.
4. Comportamientos a mantener:
   - Modo claro/oscuro con toggle, guardado en localStorage, sin parpadeo al cargar
     (script inline en <head>). Los tokens de cada modo salen de Component.DARK y
     Component.LIGHT en design/index.html.
   - Haz del faro: gira solo y sigue al mouse (no en touch), sin aumento de brillo en
     modo claro. El faro y el haz no se muestran por debajo de 640px.
   - Intro animada (solo la primera visita, como introMode 'first'), animación de
     entrada del hero, reveal al hacer scroll y la secuencia sticky de proyectos.
   - Respetar prefers-reduced-motion en todo.
5. Idiomas: español en / e inglés en /en/ (páginas estáticas separadas, mejor para SEO),
   con el selector ES/EN enlazando entre ambas. Textos en src/i18n/{es,en}.ts sacados de
   Component.COPY.
6. No migrar lo que es solo del editor: el tweak de vista previa de dispositivo (prop
   device, ssframe, iframe) y los data-props de tweaks.
7. Íconos Lucide como SVG inline (los que usa la página), sin CDN.
8. Fuentes self-hosted desde design/_ds con font-display: swap y preload de la principal.
   Imágenes optimizadas con astro:assets.
9. SEO: title y meta description por idioma, Open Graph, favicon a partir de
   assets/logo-mark.png, hreflang entre / y /en/, sitemap y robots.txt.
10. Accesibilidad: semántica correcta, contraste AA, foco visible, aria-label en botones
    con solo ícono.
11. Objetivo de Lighthouse en móvil: 95+ en Performance, Accessibility, Best Practices y SEO.

Convenciones: nombres de variables, funciones y archivos en inglés; comentarios en español.
Componentes Astro por sección en src/components/. Estilos con los tokens CSS de design/_ds
(sin Tailwind).

Forma de trabajo:
- Primero dame el plan: estructura de carpetas, componentes y cómo vas a portar cada
  animación. Esperá mi aprobación.
- Después implementá por etapas, con un commit por etapa (Conventional Commits).
- Al terminar: `npm run build` sin errores, corré Lighthouse sobre el build, compará
  visualmente contra design/ en 1366, 820 y 390 px de ancho y contame las diferencias.
- Creá un CLAUDE.md con el stack, los comandos y las convenciones para próximas sesiones.
