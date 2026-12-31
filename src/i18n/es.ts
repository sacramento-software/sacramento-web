// Textos en español (fuente: Component.COPY.es de design/index.html)
export const es = {
  lang: 'es',
  htmlLang: 'es',
  locale: 'es_UY',
  meta: {
    title: 'Sacramento Software — Soluciones que guían tu negocio',
    description:
      'Sistemas de gestión a medida e inteligencia artificial para empresas en Uruguay. Soluciones que guían tu negocio.',
    ogAlt: 'Faro de Sacramento Software',
  },
  skip: 'Saltar intro',
  navLabel: 'Principal',
  langLabel: 'Idioma / Language',
  nav: { projects: 'Proyectos', about: 'Nosotros', testimonials: 'Testimonios', contact: 'Contacto', cta: 'Escríbenos' },
  night: 'Cambiar a modo noche',
  day: 'Cambiar a modo día',
  heroEyebrow: 'Sistemas de gestión · Inteligencia artificial',
  heroTitle: 'Sistemas a medida e inteligencia artificial',
  slogan: 'Soluciones que guían tu negocio.',
  heroLead:
    'Construimos el sistema que tu empresa necesita y lo conectamos con IA para que tu equipo trabaje con más orden.',
  heroCta1: 'Ver proyectos',
  heroCta2: 'Escríbenos',
  heroImgAlt: 'Faro de Sacramento Software',
  projEyebrow: 'Proyectos',
  projTitle: 'Sistemas que ya están en marcha.',
  projCta: 'Quiero un sistema así',
  projVisit: 'Ver sistema',
  projects: [
    { name: 'Café Costura', sector: 'Gastronomía', kind: 'Sistema de gestión para cafetería', desc: 'Ventas, stock y pedidos en un mismo lugar, para que el equipo atienda sin planillas sueltas.', tags: ['Punto de venta', 'Stock', 'Reportes'] },
    { name: 'Statio', sector: 'Movilidad', kind: 'Control de estacionamiento', desc: 'Registro de ingresos y salidas, tarifas por tiempo y cierre de caja diario.', tags: ['Ingresos y salidas', 'Tarifas', 'Caja diaria'] },
    { name: 'Federación Uruguaya de Canotaje', sector: 'Deporte', kind: 'Sistema de gestión federativa', desc: 'Padrón de atletas y clubes, licencias y competencias, administrados desde un solo sistema.', tags: ['Atletas y clubes', 'Licencias', 'Competencias'] },
    { name: 'Fabbro Solutions', sector: 'Negocios', kind: 'Sitio web institucional', desc: 'Una página web donde Fabbro publica sus resultados y se da a conocer.', tags: ['Resultados', 'Presencia online', 'Sitio web'] },
  ],
  aboutEyebrow: 'Nosotros',
  about: 'Diseñamos sistemas de gestión a medida e implementamos inteligencia artificial en empresas.',
  pillars: [
    { icon: 'layout-dashboard', title: 'Sistemas a medida', text: 'ERP, CRM y gestión interna pensados para tu forma de trabajar.' },
    { icon: 'bot', title: 'Inteligencia artificial', text: 'Agentes y automatizaciones que se encargan de las tareas repetitivas.' },
    { icon: 'plug-zap', title: 'Integraciones', text: 'Hacemos que tus sistemas hablen entre sí, sin cargas duplicadas.' },
    { icon: 'handshake', title: 'Acompañamiento', text: 'Seguimos a tu lado después de la entrega, con soporte y mejoras.' },
  ],
  testEyebrow: 'Testimonios',
  testTitle: 'Lo que dicen nuestros clientes.',
  testimonials: [
    { quote: 'Hoy sabemos qué se vende y qué falta reponer sin abrir una sola planilla.', name: 'Nombre Apellido', company: 'Café Costura' },
    { quote: 'El cierre de caja pasó de ser un problema diario a un trámite de minutos.', name: 'Nombre Apellido', company: 'Statio' },
    { quote: 'Tenemos atletas, clubes y competencias ordenados en un mismo lugar.', name: 'Nombre Apellido', company: 'Federación Uruguaya de Canotaje' },
  ],
  contactEyebrow: 'Contacto',
  contactTitle: 'Cuéntanos tu proyecto.',
  contactLead: 'Responde tres preguntas y te armamos el mensaje. Coordinamos una primera conversación.',
  // Cuestionario: cada opción aporta una frase completa (text) al mensaje de WhatsApp; vacía = no agrega nada
  quiz: {
    greeting: 'Hola, les escribo desde la web.',
    preview: 'Tu mensaje',
    send: 'Enviar por WhatsApp',
    direct: 'O escríbenos directo',
    questions: [
      { id: 'need', title: '¿Qué necesitas?', options: [
        { label: 'Sistema a medida', text: 'Necesito un sistema a medida.' },
        { label: 'Inteligencia artificial', text: 'Quiero sumar inteligencia artificial a mi empresa.' },
        { label: 'Integrar sistemas', text: 'Necesito integrar los sistemas que ya uso.' },
        { label: 'Sitio web', text: 'Necesito un sitio web.' },
      ] },
      { id: 'sector', title: '¿Cuál es tu rubro?', options: [
        { label: 'Gastronomía', text: 'Mi rubro es gastronomía.' },
        { label: 'Comercio', text: 'Mi rubro es comercio.' },
        { label: 'Deporte', text: 'Mi rubro es deporte.' },
        { label: 'Servicios', text: 'Mi rubro es servicios.' },
        { label: 'Otro', text: '' },
      ] },
      { id: 'when', title: '¿Para cuándo?', options: [
        { label: 'Lo antes posible', text: 'Quiero empezar lo antes posible.' },
        { label: 'En los próximos meses', text: 'Quiero empezar en los próximos meses.' },
        { label: 'Estoy explorando', text: 'Por ahora estoy explorando opciones.' },
      ] },
    ],
  },
  waValue: '+598 91 839 639',
  waAction: 'Escribir por WhatsApp',
  mailValue: 'info@sacramentosoftware.com',
  mailAction: 'Enviar un correo',
  rights: '© 2026 Sacramento Software. Todos los derechos reservados.',
};

export type Copy = typeof es;
