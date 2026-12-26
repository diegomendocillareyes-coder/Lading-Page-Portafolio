/* =========================================================
   Diego Mendocilla · Portfolio 2027
   Vanilla JS · sin dependencias · respeta prefers-reduced-motion
   ========================================================= */
(() => {
  "use strict";

  /* ---------- Configuración de enlaces ----------*/
  const LINKS = {
    "odontoflow-demo": "https://odontoflow-one.vercel.app/",
    "odontoflow-repo": "https://github.com/diegomendocillareyes-coder/odontoflow",
    "ares-site": "https://seguridad-total-ares.vercel.app/",
    "cuadrafacil-repo": "https://github.com/diegomendocillareyes-coder/CuadraFacil",
    "berrinche-site": "https://el-berrinche.vercel.app/",
    "portfolio-repo": "https://github.com/diegomendocillareyes-coder/Lading-Page-Portafolio",
    whatsapp: "https://wa.me/51956230545?text=Hola%20Diego", // ej. 'https://wa.me/51956230545?text=Hola%20Diego'
    linkedin: "https://www.linkedin.com/in/diego-mendocilla/",
  };

  /* ---------- Traducciones (i18n) ----------
     Estructura escalable: cada clave corresponde a un atributo data-i18n del HTML
     (contenido) o a data-i18n-attr="atributo:clave" (aria-label, alt, placeholder, tooltips).
     Para añadir un idioma, duplica el bloque "en" con un nuevo código y añade su botón. */
  const translations = {
    es: {
      "meta.title": "Diego Mendocilla Reyes · Desarrollador de Software, Sistemas de Gestión y Automatizaciones con IA",
      "meta.description":
        "Diego Mendocilla Reyes, desarrollador de software en Perú. Construyo aplicaciones web, sistemas de gestión y automatizaciones con IA (n8n, OpenAI, WhatsApp) que ayudan a empresas y clínicas dentales a optimizar procesos.",
      "hero.roles": [
        "Desarrollador de Software",
        "Constructor de Sistemas de Gestión",
        "Creador de Automatizaciones con IA",
        "Desarrollador de Aplicaciones Web",
        "Futuro Ingeniero de Sistemas",
      ],
      "nav.cerrar-menu": "Cerrar menú",
      "toast.copied": "Correo copiado ✓",
      "toast.soon": "Enlace disponible muy pronto",
      "toast.lang": "Idioma: Español",
      "misc.saltar-al-contenido": "Saltar al contenido",
      "nav.soluciones": "Soluciones",
      "nav.proyectos": "Proyectos",
      "nav.certificaciones": "Certificaciones",
      "nav.sobre-mi": "Sobre mí",
      "nav.hablemos": "Hablemos",
      "hero.disponible-para-proyectos-y": "Disponible para proyectos y prácticas · 2027",
      "hero.construyo-software-que-optimiza":
        'Construyo software que <span class="text-gradient">optimiza negocios.</span>',
      "hero.aplicaciones-web-sistemas-de":
        "Aplicaciones web, sistemas de gestión y automatizaciones inteligentes que ayudan a empresas y negocios a <strong>optimizar procesos</strong> y <strong>mejorar su presencia digital</strong>.",
      "hero.ver-caso-odontoflow-ai": "Ver caso OdontoFlow AI",
      "hero.hablemos-de-tu-proyecto": "Hablemos de tu proyecto",
      "hero.proyectos-construidos": "proyectos construidos",
      "hero.certificaciones": "certificaciones",
      "hero.ciclo-ing-de-sistemas": "ciclo · Ing. de Sistemas UTP",
      "hero.mensaje-entrante": "Mensaje entrante",
      "hero.hola-tienen-cita-manana": "“Hola, ¿tienen cita mañana?”",
      "hero.ia-interpreta-intencion": "IA interpreta intención",
      "hero.intent-agendar-cita-0": "intent: agendar_cita · 0.97",
      "hero.consulta-disponibilidad": "Consulta disponibilidad",
      "hero.3-horarios-libres-encontrados": "3 horarios libres encontrados",
      "hero.cita-confirmada": "Cita confirmada",
      "hero.recordatorio-programado-24-h": "Recordatorio programado 24 h antes",
      "hero.1-cita-agendada": "+1 cita agendada",
      "hero.hace-2-s": "hace 2 s",
      "hero.respuesta-ia": "Respuesta IA",
      "sol.01-soluciones": "01 · Soluciones",
      "sol.soluciones-que-puedo-construir": "Soluciones que puedo construir",
      "sol.software-a-medida-para":
        "Software a medida para resolver problemas concretos de operación, atención y crecimiento.",
      "sol.aplicaciones-web": "Aplicaciones Web",
      "sol.sitios-y-web-apps":
        "Sitios y web apps rápidas, responsive y optimizadas para SEO, listas para convertir visitas en clientes.",
      "sol.sistemas-de-gestion": "Sistemas de Gestión",
      "sol.citas-pacientes-inventario-ventas":
        "Citas, pacientes, inventario, ventas o usuarios: procesos internos ordenados en un solo sistema.",
      "sol.crud-roles-reportes": "CRUD · Roles · Reportes",
      "sol.automatizaciones-con-ia": "Automatizaciones con IA",
      "sol.flujos-que-eliminan-tareas":
        "Flujos que eliminan tareas repetitivas: clasificar, responder, registrar y notificar sin intervención manual.",
      "sol.asistentes-para-whatsapp": "Asistentes para WhatsApp",
      "sol.recepcionistas-virtuales-que-atienden":
        "Recepcionistas virtuales que atienden 24/7, entienden texto y audio, agendan citas y responden preguntas frecuentes.",
      "sol.whatsapp-api-llm-agenda": "WhatsApp API · LLM · Agenda",
      "sol.dashboards-empresariales": "Dashboards Empresariales",
      "sol.indicadores-claros-en-tiempo": "Indicadores claros en tiempo real para decidir con datos, no con intuición.",
      "sol.kpis-sql-graficos": "KPIs · SQL · Gráficos",
      "sol.integraciones-con-apis-y": "Integraciones con APIs y Bases de Datos",
      "sol.conecto-tus-herramientas-pagos":
        "Conecto tus herramientas (pagos, CRM, hojas de cálculo, mensajería) con bases de datos PostgreSQL / Supabase para que la información fluya sola.",
      "case.02-caso-principal": "02 · Caso principal",
      "case.odontoflow-ai": 'OdontoFlow <span class="text-gradient">AI</span>',
      "case.recepcionista-virtual-con-ia":
        "Recepcionista virtual con IA para clínicas dentales: atiende WhatsApp 24/7, agenda citas y gestiona reservas con Yape y Plin automáticamente.",
      "case.ver-demo": "Ver demo",
      "case.repositorio": "Repositorio",
      "case.landing-de-producto-odontoflow": "Landing de producto · OdontoFlow AI",
      "case.problema": "Problema",
      "case.pacientes-que-se-pierden": "Pacientes que se pierden por no responder a tiempo",
      "case.las-clinicas-reciben-consultas":
        "Las clínicas reciben consultas por WhatsApp a toda hora, incluso fuera del horario de atención.",
      "case.la-recepcion-se-satura": "La recepción se satura: mensajes, audios, reprogramaciones y cobros manuales.",
      "case.cada-mensaje-sin-respuesta": "Cada mensaje sin respuesta es una cita que se va a la competencia.",
      "case.solucion": "Solución",
      "case.una-recepcionista-virtual-que": "Una recepcionista virtual que nunca duerme",
      "case.atiende-mensajes-y-audios": "Atiende mensajes y audios de WhatsApp 24/7 con lenguaje natural.",
      "case.consulta-disponibilidad-real-y": "Consulta disponibilidad real y agenda citas en el sistema.",
      "case.gestiona-el-pago-de": "Gestiona el pago de reservas con Yape y Plin y envía recordatorios.",
      "case.panel-para-que-la": "Panel para que la clínica vea citas, pacientes y conversaciones.",
      "case.caso-de-uso-clinica": "Caso de uso · Clínica Sonrisa",
      "case.el-paciente-escribe": "El paciente escribe",
      "case.envia-un-audio-pidiendo": "Envía un audio pidiendo una limpieza para mañana.",
      "case.la-ia-entiende-y": "La IA entiende y responde",
      "case.transcribe-el-audio-detecta": "Transcribe el audio, detecta la intención y ofrece horarios libres.",
      "case.reserva-y-pago": "Reserva y pago",
      "case.el-paciente-elige-10":
        "El paciente elige 10:00 y paga la reserva por Yape. Se registra en la base de datos.",
      "case.recordatorio-automatico": "Recordatorio automático",
      "case.al-dia-siguiente-recibe": "Al día siguiente recibe un recordatorio y la clínica ve la cita en su panel.",
      "case.tecnologias": "Tecnologías",
      "case.arquitectura-webhook-de-whatsapp":
        "Arquitectura: webhook de WhatsApp → orquestación en n8n → LLM para intención y respuesta → Supabase como fuente de verdad de citas y pacientes → panel web.",
      "case.resultados-esperados": "Resultados esperados",
      "case.atencion-sin-depender-del": "atención sin depender del horario de recepción",
      "case.1-min": "&lt; 1 min",
      "case.tiempo-de-respuesta-objetivo": "tiempo de respuesta objetivo por mensaje",
      "case.menos-ausencias": "Menos ausencias",
      "case.gracias-a-reservas-pagadas": "gracias a reservas pagadas y recordatorios",
      "case.configuracion-en-24-h": "Configuración en 24 h",
      "case.sin-instalar-nada-en": "sin instalar nada en la clínica",
      "case.metas-de-diseno-del": "Metas de diseño del producto; se validarán con clínicas piloto.",
      "proj.03-proyectos": "03 · Proyectos",
      "proj.proyectos-destacados": "Proyectos destacados",
      "proj.productos-reales-construidos-de":
        "Productos reales construidos de punta a punta: diseño, desarrollo, datos y despliegue.",
      "proj.saas-ia-salud": "SaaS · IA · Salud",
      "proj.recepcionista-virtual-con-ia":
        "Recepcionista virtual con IA para clínicas dentales: WhatsApp 24/7, agenda y cobros automáticos.",
      "proj.ver-caso-completo": "Ver caso completo",
      "proj.pwa-offline-ventas": "PWA · Offline · Ventas",
      "proj.pwa-de-ventas-diarias":
        "PWA de ventas diarias para puestos de mercado: funciona sin internet, sincroniza con Supabase y exporta el reporte del día como imagen para WhatsApp.",
      "proj.landing-restaurante": "Landing page · Restaurante",
      "proj.landing-para-restaurante":
        "Landing para un restaurante de Trujillo: carta digital que cambia según el horario, promociones, dos sedes y contacto directo por WhatsApp.",
      "proj.web-corporativa-cliente-real": "Web corporativa · Cliente real",
      "proj.sitio-corporativo-para-ares":
        "Sitio corporativo para Ares Seguridad Total S.A.C.: catálogo de productos y servicios, cotizaciones y presencia digital profesional.",
      "proj.ver-sitio": "Ver sitio",
      "proj.marca-personal-frontend": "Marca personal · Frontend",
      "proj.portfolio-profesional": "Portfolio Profesional",
      "proj.este-sitio-identidad-visual":
        "Este sitio: identidad visual DM, motion inspirado en Framer, accesible, SEO y sin dependencias para cargar al instante.",
      "proj.ver-codigo": "Ver código",
      "proj.mas-proyectos": "Más proyectos",
      "proj.sistema-de-gestion": "Sistema de gestión",
      "proj.sistema-de-gestion-para":
        "Sistema de gestión para consultorios odontológicos: registro de pacientes, historial clínico, agenda de citas y control de tratamientos. Fue la base funcional que luego evolucionó hacia OdontoFlow AI.",
      "proj.aplicacion-web": "Aplicación web",
      "proj.plataforma-web-con-enfoque":
        "Plataforma web con enfoque ambiental para difundir iniciativas sostenibles y presentar servicios de forma clara y responsive.",
      "proj.sistema-de-ordenamiento-java": "Sistema de Ordenamiento Java",
      "proj.algoritmos": "Algoritmos",
      "proj.aplicacion-en-java-que":
        "Aplicación en Java que implementa y compara algoritmos de ordenamiento (burbuja, inserción, selección, quicksort, mergesort) midiendo su rendimiento sobre distintos volúmenes de datos.",
      "proj.proyecto-base-de-datos": "Proyecto Base de Datos Mass",
      "proj.base-de-datos": "Base de datos",
      "proj.modelado-y-construccion-de":
        "Modelado y construcción de una base de datos relacional para la operación de una cadena de tiendas tipo Mass: productos, inventario, ventas, proveedores y consultas de reporte.",
      "proj.otros-proyectos-academicos": "Otros proyectos académicos",
      "proj.proyectos-de-la-carrera":
        "Proyectos de la carrera de Ingeniería de Sistemas e Informática en programación, redes, bases de datos y ciberseguridad. Puedes ver más en mi GitHub.",
      "proj.ver-github": "Ver GitHub",
      "stack.04-stack": "04 · Stack",
      "stack.herramientas-que-uso-para": "Herramientas que uso para pasar de la idea a un producto en producción.",
      "stack.desarrollo-web": "Desarrollo Web",
      "stack.bases-de-datos": "Bases de Datos",
      "stack.ia-y-automatizacion": "IA y Automatización",
      "stack.herramientas": "Herramientas",
      "cert.05-certificaciones": "05 · Certificaciones",
      "cert.formacion-verificable-que-complementa": "Formación verificable que complementa la carrera universitaria.",
      "cert.udemy-dic-2026-30": "Udemy · Dic 2026 · 30.5 h",
      "cert.ver-pdf": "Ver PDF",
      "cert.verificar": "Verificar",
      "cert.cisco-networking-academy-sep": "Cisco Networking Academy · Sep 2026",
      "cert.mas-certificaciones": "Más certificaciones",
      "cert.5-en-curso": "5 + en curso",
      "cert.introduccion-a-la-ciberseguridad": "Introducción a la Ciberseguridad",
      "cert.cisco-utp-ago-2026": "Cisco · UTP · Ago 2026",
      "cert.pdf": "PDF",
      "cert.ccna-introduccion-a-las": "CCNA: Introducción a las Redes",
      "cert.cisco-utp-jul-2026": "Cisco · UTP · Jul 2026",
      "cert.seguridad-de-terminales": "Seguridad de Terminales",
      "cert.cisco-utp-oct-2026": "Cisco · UTP · Oct 2026",
      "cert.defensa-de-la-red": "Defensa de la Red",
      "cert.cisco-utp-nov-2026": "Cisco · UTP · Nov 2026",
      "cert.excel-para-la-empresa": "Excel para la Empresa",
      "cert.udemy-ago-2026": "Udemy · Ago 2026",
      "cert.futuras-certificaciones": "Futuras certificaciones",
      "cert.en-preparacion-2027": "En preparación · 2027",
      "cert.proximamente": "Próximamente",
      "about.06-sobre-mi": "06 · Sobre mí",
      "about.ingenieria-con-mentalidad-de": "Ingeniería con mentalidad de producto",
      "about.soy-diego-mendocilla-reyes":
        "Soy <strong>Diego Mendocilla Reyes</strong>, tengo 20 años y curso el <strong>XII ciclo de Ingeniería de Sistemas e Informática</strong> en la Universidad Tecnológica del Perú.",
      "about.me-enfoco-en-construir":
        "Me enfoco en construir soluciones que se usen de verdad: sistemas de gestión, aplicaciones web y automatizaciones con IA que ahorran tiempo y hacen crecer a los negocios. Combino la base técnica de la carrera con herramientas modernas de IA para entregar más rápido sin sacrificar calidad.",
      "about.universidad-tecnologica-del-peru": "Universidad Tecnológica del Perú",
      "about.ing-de-sistemas-e": "Ing. de Sistemas e Informática · XII ciclo",
      "about.enfoque": "Enfoque",
      "about.clinicas-pymes-y-negocios": "Clínicas, pymes y negocios que quieren automatizar",
      "about.descubrir": "Descubrir",
      "about.entiendo-el-proceso-actual": "Entiendo el proceso actual y dónde se pierde tiempo o dinero.",
      "about.disenar": "Diseñar",
      "about.prototipo-en-figma-y": "Prototipo en Figma y defino datos, flujos e integraciones.",
      "about.construir": "Construir",
      "about.desarrollo-iterativo-con-entregas": "Desarrollo iterativo con entregas cortas y demos reales.",
      "about.automatizar-y-medir": "Automatizar y medir",
      "about.conecto-ia-y-apis": "Conecto IA y APIs, despliego y mido resultados.",
      "contact.07-contacto": "07 · Contacto",
      "contact.tienes-un-proceso-que": '¿Tienes un proceso que <span class="text-gradient">automatizar</span>?',
      "contact.cuentame-tu-idea-o":
        "Cuéntame tu idea o el problema que quieres resolver. Respondo en menos de 24 horas.",
      "contact.escribeme-por-whatsapp": "Escríbeme por WhatsApp",
      "contact.descargar-cv": "Descargar CV",
      "footer.diego-mendocilla-reyes-hecho": "Diego Mendocilla Reyes · Hecho a mano con HTML, CSS y JS.",
      "footer.pulsa-ctrl-k-para": "Pulsa <kbd>Ctrl</kbd> + <kbd>K</kbd> para navegar",
      "cmdk.caso-odontoflow-ai": "Caso OdontoFlow AI",
      "cmdk.contacto": "Contacto",
      "cmdk.copiar-correo": "Copiar correo",
      "cmdk.abrir-github": "Abrir GitHub",
      "nav.diego-mendocilla-ir-al": "Diego Mendocilla, ir al inicio",
      "nav.principal": "Principal",
      "nav.idioma": "Idioma",
      "nav.cambiar-idioma": "Cambiar idioma",
      "nav.abrir-buscador-rapido-ctrl": "Abrir buscador rápido (Ctrl + K)",
      "nav.buscador-rapido": "Buscador rápido",
      "nav.abrir-menu": "Abrir menú",
      "hero.datos-rapidos": "Datos rápidos",
      "hero.ir-a-soluciones": "Ir a soluciones",
      "misc.tecnologias-con-las-que": "Tecnologías con las que trabajo",
      "case.landing-de-odontoflow-ai":
        "Landing de OdontoFlow AI: 'Tu recepcionista virtual para clínicas dentales', con botón para solicitar demo por WhatsApp.",
      "cert.certificado-universidad-desarrollo-web":
        "Certificado Universidad Desarrollo Web - FrontEnd Web Developer emitido por Udemy a Diego Mendocilla Reyes",
      "cert.certificado-python-essentials-1":
        "Certificado Python Essentials 1 de Cisco Networking Academy a nombre de Diego Valentino Mendocilla Reyes",
      "cert.certificado-python-essentials-2":
        "Certificado Python Essentials 2 de Cisco Networking Academy a nombre de Diego Valentino Mendocilla Reyes",
      "about.como-trabajo": "Cómo trabajo",
      "contact.redes": "Redes",
      "contact.enviar-correo": "Enviar correo",
      "footer.volver-al-inicio": "Volver al inicio",
      "cmdk.buscar-seccion-o-accion": "Buscar sección o acción",
      "cmdk.ir-a-una-seccion": "Ir a una sección o acción…",
    },
    en: {
      "meta.title": "Diego Mendocilla Reyes · Software Developer, Management Systems and AI Automation",
      "meta.description":
        "Diego Mendocilla Reyes, software developer based in Peru. I build web applications, management systems and AI automations (n8n, OpenAI, WhatsApp) that help companies and dental clinics streamline their processes.",
      "hero.roles": [
        "Software Developer",
        "Management Systems Builder",
        "AI Automation Creator",
        "Web Application Developer",
        "Future Systems Engineer",
      ],
      "nav.cerrar-menu": "Close menu",
      "toast.copied": "Email copied ✓",
      "toast.soon": "Link coming soon",
      "toast.lang": "Language: English",
      "misc.saltar-al-contenido": "Skip to content",
      "nav.soluciones": "Solutions",
      "nav.proyectos": "Projects",
      "nav.certificaciones": "Certifications",
      "nav.sobre-mi": "About",
      "nav.hablemos": "Let's talk",
      "hero.disponible-para-proyectos-y": "Available for projects and internships · 2027",
      "hero.construyo-software-que-optimiza":
        'I build software that <span class="text-gradient">optimizes businesses.</span>',
      "hero.aplicaciones-web-sistemas-de":
        "Web applications, management systems and intelligent automations that help companies and businesses <strong>streamline processes</strong> and <strong>strengthen their digital presence</strong>.",
      "hero.ver-caso-odontoflow-ai": "View OdontoFlow AI case",
      "hero.hablemos-de-tu-proyecto": "Let's talk about your project",
      "hero.proyectos-construidos": "projects built",
      "hero.certificaciones": "certifications",
      "hero.ciclo-ing-de-sistemas": "semester · Systems Eng. UTP",
      "hero.mensaje-entrante": "Incoming message",
      "hero.hola-tienen-cita-manana": "“Hi, any openings tomorrow?”",
      "hero.ia-interpreta-intencion": "AI detects intent",
      "hero.intent-agendar-cita-0": "intent: book_appointment · 0.97",
      "hero.consulta-disponibilidad": "Checks availability",
      "hero.3-horarios-libres-encontrados": "3 open slots found",
      "hero.cita-confirmada": "Appointment confirmed",
      "hero.recordatorio-programado-24-h": "Reminder scheduled 24 h before",
      "hero.1-cita-agendada": "+1 appointment booked",
      "hero.hace-2-s": "2 s ago",
      "hero.respuesta-ia": "AI response",
      "sol.01-soluciones": "01 · Solutions",
      "sol.soluciones-que-puedo-construir": "Solutions I can build",
      "sol.software-a-medida-para":
        "Custom software that solves concrete problems in operations, customer service and growth.",
      "sol.aplicaciones-web": "Web Applications",
      "sol.sitios-y-web-apps":
        "Fast, responsive, SEO-optimized websites and web apps built to turn visitors into customers.",
      "sol.sistemas-de-gestion": "Management Systems",
      "sol.citas-pacientes-inventario-ventas":
        "Appointments, patients, inventory, sales or users: internal processes organized in a single system.",
      "sol.crud-roles-reportes": "CRUD · Roles · Reports",
      "sol.automatizaciones-con-ia": "AI Automations",
      "sol.flujos-que-eliminan-tareas":
        "Workflows that remove repetitive tasks: classify, reply, record and notify with no manual work.",
      "sol.asistentes-para-whatsapp": "WhatsApp Assistants",
      "sol.recepcionistas-virtuales-que-atienden":
        "Virtual receptionists that work 24/7, understand text and voice notes, book appointments and answer FAQs.",
      "sol.whatsapp-api-llm-agenda": "WhatsApp API · LLM · Scheduling",
      "sol.dashboards-empresariales": "Business Dashboards",
      "sol.indicadores-claros-en-tiempo": "Clear real-time metrics so decisions are driven by data, not gut feeling.",
      "sol.kpis-sql-graficos": "KPIs · SQL · Charts",
      "sol.integraciones-con-apis-y": "API and Database Integrations",
      "sol.conecto-tus-herramientas-pagos":
        "I connect your tools (payments, CRM, spreadsheets, messaging) to PostgreSQL / Supabase databases so information flows on its own.",
      "case.02-caso-principal": "02 · Flagship case study",
      "case.odontoflow-ai": 'OdontoFlow <span class="text-gradient">AI</span>',
      "case.recepcionista-virtual-con-ia":
        "AI virtual receptionist for dental clinics: answers WhatsApp 24/7, books appointments and handles deposits via Yape and Plin automatically.",
      "case.ver-demo": "View demo",
      "case.repositorio": "Repository",
      "case.landing-de-producto-odontoflow": "Product landing page · OdontoFlow AI",
      "case.problema": "Problem",
      "case.pacientes-que-se-pierden": "Patients lost because nobody replied in time",
      "case.las-clinicas-reciben-consultas":
        "Clinics get WhatsApp inquiries around the clock, even outside business hours.",
      "case.la-recepcion-se-satura":
        "The front desk gets overwhelmed: messages, voice notes, rescheduling and manual payments.",
      "case.cada-mensaje-sin-respuesta": "Every unanswered message is an appointment lost to a competitor.",
      "case.solucion": "Solution",
      "case.una-recepcionista-virtual-que": "A virtual receptionist that never sleeps",
      "case.atiende-mensajes-y-audios": "Handles WhatsApp messages and voice notes 24/7 in natural language.",
      "case.consulta-disponibilidad-real-y": "Checks real availability and books appointments in the system.",
      "case.gestiona-el-pago-de": "Collects booking deposits via Yape and Plin and sends reminders.",
      "case.panel-para-que-la": "Dashboard where the clinic sees appointments, patients and conversations.",
      "case.caso-de-uso-clinica": "Use case · Sonrisa Dental Clinic",
      "case.el-paciente-escribe": "The patient writes in",
      "case.envia-un-audio-pidiendo": "Sends a voice note asking for a cleaning tomorrow.",
      "case.la-ia-entiende-y": "The AI understands and replies",
      "case.transcribe-el-audio-detecta": "Transcribes the audio, detects the intent and offers open slots.",
      "case.reserva-y-pago": "Booking and payment",
      "case.el-paciente-elige-10":
        "The patient picks 10:00 and pays the deposit via Yape. It is saved to the database.",
      "case.recordatorio-automatico": "Automatic reminder",
      "case.al-dia-siguiente-recibe":
        "The next day they get a reminder and the clinic sees the appointment on its dashboard.",
      "case.tecnologias": "Technologies",
      "case.arquitectura-webhook-de-whatsapp":
        "Architecture: WhatsApp webhook → orchestration in n8n → LLM for intent and reply → Supabase as the source of truth for appointments and patients → web dashboard.",
      "case.resultados-esperados": "Expected results",
      "case.atencion-sin-depender-del": "service that doesn't depend on front-desk hours",
      "case.1-min": "&lt; 1 min",
      "case.tiempo-de-respuesta-objetivo": "target response time per message",
      "case.menos-ausencias": "Fewer no-shows",
      "case.gracias-a-reservas-pagadas": "thanks to paid bookings and reminders",
      "case.configuracion-en-24-h": "Set up in 24 h",
      "case.sin-instalar-nada-en": "nothing to install at the clinic",
      "case.metas-de-diseno-del": "Product design goals; to be validated with pilot clinics.",
      "proj.03-proyectos": "03 · Projects",
      "proj.proyectos-destacados": "Featured projects",
      "proj.productos-reales-construidos-de":
        "Real products built end to end: design, development, data and deployment.",
      "proj.saas-ia-salud": "SaaS · AI · Healthcare",
      "proj.recepcionista-virtual-con-ia":
        "AI virtual receptionist for dental clinics: 24/7 WhatsApp, scheduling and automated payments.",
      "proj.ver-caso-completo": "View full case study",
      "proj.pwa-offline-ventas": "PWA · Offline · Sales",
      "proj.pwa-de-ventas-diarias":
        "Daily sales PWA for market stalls: works offline, syncs with Supabase and exports the day's report as an image for WhatsApp.",
      "proj.landing-restaurante": "Landing page · Restaurant",
      "proj.landing-para-restaurante":
        "Landing page for a restaurant in Trujillo: digital menu that changes with the time of day, promotions, two locations and direct WhatsApp contact.",
      "proj.web-corporativa-cliente-real": "Corporate website · Real client",
      "proj.sitio-corporativo-para-ares":
        "Corporate website for Ares Seguridad Total S.A.C.: product and service catalog, quote requests and a professional digital presence.",
      "proj.ver-sitio": "Visit site",
      "proj.marca-personal-frontend": "Personal brand · Frontend",
      "proj.portfolio-profesional": "Professional Portfolio",
      "proj.este-sitio-identidad-visual":
        "This site: DM visual identity, Framer-inspired motion, accessible, SEO-ready and dependency-free so it loads instantly.",
      "proj.ver-codigo": "View code",
      "proj.mas-proyectos": "More projects",
      "proj.sistema-de-gestion": "Management system",
      "proj.sistema-de-gestion-para":
        "Management system for dental practices: patient records, clinical history, appointment scheduling and treatment tracking. It was the functional foundation that later evolved into OdontoFlow AI.",
      "proj.aplicacion-web": "Web application",
      "proj.plataforma-web-con-enfoque":
        "Environment-focused web platform to promote sustainable initiatives and present services in a clear, responsive way.",
      "proj.sistema-de-ordenamiento-java": "Java Sorting System",
      "proj.algoritmos": "Algorithms",
      "proj.aplicacion-en-java-que":
        "Java application that implements and compares sorting algorithms (bubble, insertion, selection, quicksort, mergesort), measuring their performance across different data volumes.",
      "proj.proyecto-base-de-datos": "Mass Database Project",
      "proj.base-de-datos": "Database",
      "proj.modelado-y-construccion-de":
        "Design and build of a relational database for a Mass-style retail chain: products, inventory, sales, suppliers and reporting queries.",
      "proj.otros-proyectos-academicos": "Other academic projects",
      "proj.proyectos-de-la-carrera":
        "Projects from my Systems and Computer Engineering degree in programming, networking, databases and cybersecurity. See more on my GitHub.",
      "proj.ver-github": "View GitHub",
      "stack.04-stack": "04 · Stack",
      "stack.herramientas-que-uso-para": "The tools I use to take an idea all the way to production.",
      "stack.desarrollo-web": "Web Development",
      "stack.bases-de-datos": "Databases",
      "stack.ia-y-automatizacion": "AI & Automation",
      "stack.herramientas": "Tools",
      "cert.05-certificaciones": "05 · Certifications",
      "cert.formacion-verificable-que-complementa": "Verifiable training that complements my university degree.",
      "cert.udemy-dic-2026-30": "Udemy · Dec 2026 · 30.5 h",
      "cert.ver-pdf": "View PDF",
      "cert.verificar": "Verify",
      "cert.cisco-networking-academy-sep": "Cisco Networking Academy · Sep 2026",
      "cert.mas-certificaciones": "More certifications",
      "cert.5-en-curso": "5 + in progress",
      "cert.introduccion-a-la-ciberseguridad": "Introduction to Cybersecurity",
      "cert.cisco-utp-ago-2026": "Cisco · UTP · Aug 2026",
      "cert.pdf": "PDF",
      "cert.ccna-introduccion-a-las": "CCNA: Introduction to Networks",
      "cert.cisco-utp-jul-2026": "Cisco · UTP · Jul 2026",
      "cert.seguridad-de-terminales": "Endpoint Security",
      "cert.cisco-utp-oct-2026": "Cisco · UTP · Oct 2026",
      "cert.defensa-de-la-red": "Network Defense",
      "cert.cisco-utp-nov-2026": "Cisco · UTP · Nov 2026",
      "cert.excel-para-la-empresa": "Excel for Business",
      "cert.udemy-ago-2026": "Udemy · Aug 2026",
      "cert.futuras-certificaciones": "Upcoming certifications",
      "cert.en-preparacion-2027": "In preparation · 2027",
      "cert.proximamente": "Coming soon",
      "about.06-sobre-mi": "06 · About me",
      "about.ingenieria-con-mentalidad-de": "Engineering with a product mindset",
      "about.soy-diego-mendocilla-reyes":
        "I'm <strong>Diego Mendocilla Reyes</strong>, I'm 20 years old and I'm in the <strong>12th semester of Systems and Computer Engineering</strong> at Universidad Tecnológica del Perú.",
      "about.me-enfoco-en-construir":
        "I focus on building solutions people actually use: management systems, web applications and AI automations that save time and help businesses grow. I combine the technical foundation of my degree with modern AI tools to ship faster without sacrificing quality.",
      "about.universidad-tecnologica-del-peru": "Universidad Tecnológica del Perú",
      "about.ing-de-sistemas-e": "Systems and Computer Eng. · 12th semester",
      "about.enfoque": "Focus",
      "about.clinicas-pymes-y-negocios": "Clinics, SMBs and businesses that want to automate",
      "about.descubrir": "Discover",
      "about.entiendo-el-proceso-actual": "I map the current process and where time or money is being lost.",
      "about.disenar": "Design",
      "about.prototipo-en-figma-y": "I prototype in Figma and define data, flows and integrations.",
      "about.construir": "Build",
      "about.desarrollo-iterativo-con-entregas": "Iterative development with short releases and real demos.",
      "about.automatizar-y-medir": "Automate and measure",
      "about.conecto-ia-y-apis": "I connect AI and APIs, deploy and measure results.",
      "contact.07-contacto": "07 · Contact",
      "contact.tienes-un-proceso-que": 'Have a process you want to <span class="text-gradient">automate</span>?',
      "contact.cuentame-tu-idea-o":
        "Tell me about your idea or the problem you want to solve. I reply within 24 hours.",
      "contact.escribeme-por-whatsapp": "Message me on WhatsApp",
      "contact.descargar-cv": "Download CV",
      "footer.diego-mendocilla-reyes-hecho": "Diego Mendocilla Reyes · Handcrafted with HTML, CSS and JS.",
      "footer.pulsa-ctrl-k-para": "Press <kbd>Ctrl</kbd> + <kbd>K</kbd> to navigate",
      "cmdk.caso-odontoflow-ai": "OdontoFlow AI case study",
      "cmdk.contacto": "Contact",
      "cmdk.copiar-correo": "Copy email",
      "cmdk.abrir-github": "Open GitHub",
      "nav.diego-mendocilla-ir-al": "Diego Mendocilla, go to home",
      "nav.principal": "Main",
      "nav.idioma": "Language",
      "nav.cambiar-idioma": "Change language",
      "nav.abrir-buscador-rapido-ctrl": "Open quick search (Ctrl + K)",
      "nav.buscador-rapido": "Quick search",
      "nav.abrir-menu": "Open menu",
      "hero.datos-rapidos": "Quick facts",
      "hero.ir-a-soluciones": "Go to solutions",
      "misc.tecnologias-con-las-que": "Technologies I work with",
      "case.landing-de-odontoflow-ai":
        "OdontoFlow AI landing page: 'Your virtual receptionist for dental clinics', with a button to request a demo on WhatsApp.",
      "cert.certificado-universidad-desarrollo-web":
        "Universidad Desarrollo Web - FrontEnd Web Developer certificate issued by Udemy to Diego Mendocilla Reyes",
      "cert.certificado-python-essentials-1":
        "Python Essentials 1 certificate from Cisco Networking Academy issued to Diego Valentino Mendocilla Reyes",
      "cert.certificado-python-essentials-2":
        "Python Essentials 2 certificate from Cisco Networking Academy issued to Diego Valentino Mendocilla Reyes",
      "about.como-trabajo": "How I work",
      "contact.redes": "Social links",
      "contact.enviar-correo": "Send email",
      "footer.volver-al-inicio": "Back to top",
      "cmdk.buscar-seccion-o-accion": "Search section or action",
      "cmdk.ir-a-una-seccion": "Go to a section or action…",
    },
  };

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Enlaces configurables ---------- */
  Object.entries(LINKS).forEach(([key, url]) => {
    if (!url) return;
    $$(`[data-link="${key}"]`).forEach((a) => a.setAttribute("href", url));
  });
  // Un enlace pendiente (#) no debe sacar al usuario de la página
  $$('a[data-link][href="#"]').forEach((a) => {
    a.removeAttribute("target");
    a.addEventListener("click", (e) => {
      e.preventDefault();
      toast(t("toast.soon"));
    });
  });

  /* ---------- Año ---------- */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Toast ---------- */
  const toastEl = $("[data-toast]");
  let toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2200);
  }

  /* ---------- Motor de idioma ---------- */
  const LANG_KEY = "dm-lang";
  const SUPPORTED = Object.keys(translations);
  let lang = "es";
  const t = (key) => translations[lang]?.[key] ?? translations.es[key] ?? key;

  function detectLang() {
    let saved = null;
    try {
      saved = localStorage.getItem(LANG_KEY);
    } catch {
      /* modo privado */
    }
    if (SUPPORTED.includes(saved)) return saved;
    // Primera visita: idioma del navegador; español por defecto
    const nav = (navigator.languages?.[0] || navigator.language || "es").slice(0, 2).toLowerCase();
    return nav === "en" ? "en" : "es";
  }

  function applyLang(next) {
    lang = SUPPORTED.includes(next) ? next : "es";
    document.documentElement.lang = lang;
    document.title = t("meta.title");
    $('meta[name="description"]')?.setAttribute("content", t("meta.description"));

    $$("[data-i18n]").forEach((el) => {
      const val = t(el.dataset.i18n);
      if (el.innerHTML !== val) el.innerHTML = val;
    });
    $$("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, key] = pair.split(":");
        if (attr && key) el.setAttribute(attr.trim(), t(key.trim()));
      });
    });
    // Estado del selector
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    $(".lang-switch")?.setAttribute("data-active", lang);
    // Etiqueta del menú según su estado actual
    menuBtn?.setAttribute(
      "aria-label",
      t(document.body.classList.contains("menu-open") ? "nav.cerrar-menu" : "nav.abrir-menu"),
    );
    // Textos dinámicos
    restartRoles();
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      /* sin almacenamiento */
    }
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  }

  function switchLang(next) {
    if (next === lang) return;
    if (reduceMotion) {
      applyLang(next);
      return;
    }
    document.documentElement.classList.add("is-switching-lang");
    setTimeout(() => {
      applyLang(next);
      requestAnimationFrame(() => document.documentElement.classList.remove("is-switching-lang"));
    }, 180);
  }

  $$("[data-lang]").forEach((b) => b.addEventListener("click", () => switchLang(b.dataset.lang)));

  /* ---------- Header + barra de progreso (un solo rAF) ---------- */
  const header = $("[data-header]");
  const root = document.documentElement;
  const parallaxEls = reduceMotion ? [] : $$("[data-parallax]");
  const shot = reduceMotion ? null : $("[data-parallax-shot] .browser");
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    const max = root.scrollHeight - window.innerHeight;
    root.style.setProperty("--progress", max > 0 ? (y / max).toFixed(4) : 0);
    header.classList.toggle("is-scrolled", y > 10);

    parallaxEls.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax) || 0;
      el.style.transform = `translate3d(0, ${(y * speed).toFixed(1)}px, 0)`;
    });

    if (shot) {
      // La captura de OdontoFlow "se endereza" al entrar en pantalla (efecto Framer/Linear)
      const r = shot.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(Math.max((vh - r.top) / (vh * 0.9), 0), 1);
      shot.style.setProperty("--rx", `${(1 - p) * 18}deg`);
      shot.style.setProperty("--sc", (0.92 + p * 0.08).toFixed(3));
    }
    ticking = false;
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true },
  );
  onScroll();

  /* ---------- Menú móvil ---------- */
  const menuBtn = $("[data-menu-toggle]");
  const navList = $("#nav-list");
  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", t(open ? "nav.cerrar-menu" : "nav.abrir-menu"));
  }
  menuBtn?.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  navList?.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("menu-open")) {
      setMenu(false);
      menuBtn.focus();
    }
  });
  window.matchMedia("(min-width: 960px)").addEventListener("change", (m) => m.matches && setMenu(false));

  /* ---------- Sección activa en la navegación ---------- */
  const navLinks = $$('.nav-list a[href^="#"]:not(.btn)');
  const sections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  const activeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => {
          const on = a.getAttribute("href") === `#${entry.target.id}`;
          a.classList.toggle("is-active", on);
          on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  sections.forEach((s) => activeObserver.observe(s));

  /* ---------- Scroll reveal ---------- */
  const reveals = $$(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    reveals.forEach((el) => io.observe(el));
  }

  /* ---------- Rotador de roles (máquina de escribir, según idioma) ---------- */
  const rotator = $(".role-rotator");
  let rolesTimer = null;
  function restartRoles() {
    if (!rotator) return;
    clearTimeout(rolesTimer);
    const roles = t("hero.roles");
    rotator.textContent = roles[0];
    if (reduceMotion) return;
    let i = 0,
      ch = roles[0].length,
      deleting = true;
    const tick = () => {
      if (deleting) {
        ch--;
        if (ch <= 0) {
          deleting = false;
          i = (i + 1) % roles.length;
        }
      } else {
        ch++;
        if (ch >= roles[i].length) {
          deleting = true;
          rotator.textContent = roles[i];
          rolesTimer = setTimeout(tick, 2200);
          return;
        }
      }
      rotator.textContent = roles[i].slice(0, Math.max(ch, 0));
      rolesTimer = setTimeout(tick, deleting ? 28 : 55);
    };
    rolesTimer = setTimeout(tick, 2600);
  }

  /* ---------- Contadores ---------- */
  const counters = $$("[data-count]");
  if (!reduceMotion) {
    const co = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target,
            end = +el.dataset.count,
            t0 = performance.now(),
            dur = 1200;
          const step = (t) => {
            const p = Math.min((t - t0) / dur, 1);
            el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(step);
          };
          el.textContent = "0";
          requestAnimationFrame(step);
          co.unobserve(el);
        });
      },
      { threshold: 0.6 },
    );
    counters.forEach((c) => co.observe(c));
  }

  /* ---------- Tarjeta de flujo animada (hero) ---------- */
  const steps = $$(".flow-step");
  if (steps.length) {
    if (reduceMotion) steps.forEach((s) => s.classList.add("is-on"));
    else {
      let k = 0;
      const run = () => {
        if (k < steps.length) {
          steps[k++].classList.add("is-on");
          setTimeout(run, 900);
          return;
        }
        setTimeout(() => {
          steps.forEach((s) => s.classList.remove("is-on"));
          k = 0;
          setTimeout(run, 600);
        }, 2400);
      };
      setTimeout(run, 900);
    }
  }

  /* ---------- Microinteracciones con puntero fino ---------- */
  if (finePointer && !reduceMotion) {
    // Spotlight que sigue al cursor
    $$(".spotlight").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });

    // Cards 3D sutiles
    $$(".tilt").forEach((card) => {
      const max = card.classList.contains("flow-card") ? 5 : 4;
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.classList.add("is-tilting");
        card.style.setProperty("--rx", `${(-y * max).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${(x * max).toFixed(2)}deg`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
        setTimeout(() => card.classList.remove("is-tilting"), 150);
      });
    });

    // Botones magnéticos
    $$(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width - 0.5) * 12;
        const y = ((e.clientY - r.top) / r.height - 0.5) * 10;
        btn.style.setProperty("--bx", `${x.toFixed(1)}px`);
        btn.style.setProperty("--by", `${y.toFixed(1)}px`);
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.setProperty("--bx", "0px");
        btn.style.setProperty("--by", "0px");
      });
    });
  }

  /* ---------- Acordeones accesibles ---------- */
  $$(".acc-trigger").forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (!panel) return;
    panel.hidden = false; // el CSS colapsa con grid-template-rows
    panel.setAttribute("aria-hidden", "true");
    panel.inert = true;
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      panel.classList.toggle("is-open", open);
      panel.setAttribute("aria-hidden", String(!open));
      panel.inert = !open;
    });
  });

  /* ---------- Copiar correo ---------- */
  async function copyEmail(email) {
    try {
      await navigator.clipboard.writeText(email);
      toast(t("toast.copied"));
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }
  $$("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => copyEmail(btn.dataset.copy));
  });

  /* ---------- Idioma inicial ---------- */
  applyLang(detectLang());

  /* ---------- Command palette (Ctrl/⌘ + K) ---------- */
  const dlg = $("#cmdk");
  if (dlg && typeof dlg.showModal === "function") {
    const input = $(".cmdk-input", dlg);
    const items = $$(".cmdk-list li", dlg);
    let sel = 0;
    const visible = () => items.filter((li) => !li.hidden);
    const paint = () => {
      const v = visible();
      items.forEach((li) => li.setAttribute("aria-selected", "false"));
      if (v[sel]) {
        v[sel].setAttribute("aria-selected", "true");
        v[sel].scrollIntoView({ block: "nearest" });
      }
    };
    const open = () => {
      setMenu(false);
      input.value = "";
      items.forEach((li) => (li.hidden = false));
      sel = 0;
      paint();
      dlg.showModal();
      input.focus();
    };
    const run = (li) => {
      if (!li) return;
      dlg.close();
      if (li.dataset.action === "copy-email") return copyEmail($("[data-copy]").dataset.copy);
      const href = li.dataset.href;
      if (li.hasAttribute("data-external")) window.open(href, "_blank", "noopener");
      else {
        const target = $(href);
        target?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
        history.replaceState(null, "", href);
      }
    };
    $$("[data-cmdk-open]").forEach((b) => b.addEventListener("click", open));
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        dlg.open ? dlg.close() : open();
      }
    });
    const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    input.addEventListener("input", () => {
      const q = norm(input.value.trim());
      items.forEach((li) => (li.hidden = q && !norm(li.textContent).includes(q)));
      sel = 0;
      paint();
    });
    input.addEventListener("keydown", (e) => {
      const v = visible();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        sel = (sel + 1) % v.length;
        paint();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        sel = (sel - 1 + v.length) % v.length;
        paint();
      } else if (e.key === "Enter") {
        e.preventDefault();
        run(v[sel]);
      }
    });
    items.forEach((li) => {
      li.addEventListener("click", () => run(li));
      li.addEventListener("pointermove", () => {
        sel = visible().indexOf(li);
        paint();
      });
    });
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
  }
})();
