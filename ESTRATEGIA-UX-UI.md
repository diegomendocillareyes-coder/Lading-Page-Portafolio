# Estrategia UX/UI · Portfolio Diego Mendocilla Reyes (2027)

## 1. Objetivo del producto

El sitio no es un "CV en HTML". Es una **landing de producto personal**: su trabajo es que, en menos de 10 segundos, un reclutador o un dueño de negocio entienda **qué construye Diego, para quién y con qué prueba**.

Posicionamiento: *Desarrollador de software que construye sistemas de gestión, aplicaciones web y automatizaciones con IA para negocios reales.* El ángulo "futuro Ingeniero de Sistemas" aporta credibilidad formal (UTP, XIII ciclo) sin convertirse en el titular.

## 2. Audiencias y qué necesita cada una

| Audiencia | Pregunta que trae | Dónde se responde |
|---|---|---|
| Reclutadores | ¿Sabe construir? ¿Qué stack domina? ¿Tiene formación? | Hero, caso OdontoFlow, Stack, Certificaciones, Sobre mí |
| Empresas | ¿Puede resolver mi problema de procesos? | Soluciones, Proceso, Contacto |
| Clínicas dentales | ¿Esto funciona en una clínica como la mía? | Caso OdontoFlow AI (problema → solución → caso de uso) |
| Negocios que automatizan | ¿Qué se puede automatizar y cómo? | Soluciones (n8n, WhatsApp, APIs) |
| Clientes que quieren IA | ¿Entiende IA aplicada, no solo de moda? | OdontoFlow + Stack IA y Automatización |

Por eso el sitio tiene **dos llamadas a la acción paralelas** en todo el recorrido: *"Ver caso OdontoFlow"* (prueba) y *"Hablemos de tu proyecto"* (conversión).

## 3. Arquitectura de información (orden y justificación)

1. **Header fijo + paleta de comandos (⌘K / Ctrl+K)**. Navegación siempre visible y un guiño a Raycast/Linear: los perfiles técnicos lo reconocen al instante y comunica "producto", no "plantilla". En móvil, menú a pantalla completa con objetivos táctiles de 44 px.
2. **Hero**. Propuesta de valor en una frase, roles rotando (Software · Sistemas de Gestión · Automatizaciones IA · Apps Web · Futuro Ing. de Sistemas), dos CTA y una tarjeta "sistema en vivo" que simula un flujo de automatización. Es la regla de los 5 segundos: quién, qué y siguiente paso, sin hacer scroll.
3. **Franja de stack (marquee)**. Prueba social técnica de bajo costo visual; ancla las palabras clave para reclutadores y SEO.
4. **Soluciones que puedo construir**. Se coloca *antes* de los proyectos porque las empresas compran resultados, no repositorios. Grid tipo *bento* con 6 tarjetas e iluminación que sigue al cursor (patrón Linear/Vercel).
5. **Caso principal: OdontoFlow AI**. Formato *case study* (estándar de portfolios de producto 2025-2027): Problema → Solución → Caso de uso paso a paso → Capturas → Tecnologías → Resultados esperados → Demo y Repositorio. Es la sección más larga y con más peso visual a propósito: un caso profundo convence más que diez tarjetas superficiales.
6. **Proyectos destacados** (OdontoFlow, Seguridad Ares, Portfolio) en tarjetas con inclinación 3D sutil, y **proyectos secundarios en acordeón**. Divulgación progresiva: el reclutador ve lo mejor primero y puede profundizar sin ruido.
7. **Stack tecnológico por categorías** (Web, Software, Datos, IA y Automatización, Herramientas). Agrupar en vez de usar barras de "porcentaje de dominio" (anti-patrón: no son medibles y restan credibilidad).
8. **Certificaciones**: 3 principales con miniatura y PDF verificable; el resto en acordeón. Cada certificado enlaza al documento real incluido en `assets/certs/`.
9. **Sobre mí + formación + proceso de trabajo**. Humaniza y responde "¿cómo trabajarías conmigo?" (Descubrir → Diseñar → Construir → Automatizar y medir).
10. **CTA final + contacto**. Correo, WhatsApp, GitHub y LinkedIn. Cierre claro: el visitante nunca termina el scroll sin un siguiente paso.

## 4. Sistema visual

- **Paleta** (tomada del logo DM): Azul eléctrico `#00A8FF`, Azul marino `#0A192F`, Gris pizarra `#2F3E46`, fondo casi negro `#050B16`. El azul eléctrico se reserva para acciones y énfasis: si todo brilla, nada destaca.
- **Tipografía**: Geist + Geist Mono (la familia de Vercel). Titulares grandes con tracking negativo, cuerpo a 16-18 px, etiquetas en monoespaciada para el tono "ingeniería".
- **Superficies**: tarjetas en vidrio oscuro con borde de 1 px y degradado, rejilla técnica de fondo con máscara radial y halos de luz (Vercel/Linear).
- **Iconografía**: SVG inline, trazo de 1.5 px, sin librerías externas.

## 5. Motion (inspirado en Framer)

| Patrón | Uso | Regla |
|---|---|---|
| Scroll reveal | Entrada escalonada de secciones y tarjetas | IntersectionObserver, una sola vez, 600-800 ms con curva `cubic-bezier(.16,1,.3,1)` |
| Parallax suave | Halos del hero y captura de OdontoFlow | Solo `transform`, con `requestAnimationFrame` |
| Cards 3D sutiles | Proyectos destacados | Máx. 6° de inclinación, solo con puntero fino (desktop) |
| Spotlight | Tarjetas de soluciones | Variable CSS `--mx/--my` que sigue al cursor |
| Botones magnéticos | CTA principales | Desplazamiento máx. 6 px |
| Microinteracciones | Copiar correo, acordeones, contador, barra de progreso de scroll | Feedback inmediato (< 100 ms) |

Todo se desactiva con `prefers-reduced-motion: reduce`.

## 6. Mobile first y responsive

- CSS escrito desde 360 px hacia arriba (`min-width` en breakpoints 640 / 960 / 1200).
- Tipografía fluida con `clamp()`.
- El *bento* pasa de 1 a 2 y a 3 columnas; el caso OdontoFlow apila texto e imagen en móvil.
- Efectos de hover/tilt solo en `(hover: hover) and (pointer: fine)`; en táctil no hay efectos "fantasma".

## 7. Accesibilidad (WCAG 2.2 AA)

- HTML semántico (`header`, `nav`, `main`, `section` con `aria-labelledby`, `footer`), enlace "Saltar al contenido".
- Acordeones con `button` + `aria-expanded` + `aria-controls`; paleta de comandos como `dialog` con trampa de foco y cierre con Esc.
- Foco visible personalizado, contraste ≥ 4.5:1 en texto, imágenes con `alt` descriptivo, decoración con `aria-hidden`.

## 8. SEO

- `title` y `meta description` orientados a búsquedas reales ("desarrollador de software Perú", "automatizaciones con IA", "sistema para clínicas dentales").
- Open Graph + Twitter Card con imagen 1200×630, `canonical`, `theme-color`.
- Datos estructurados JSON-LD (`Person` + `alumniOf` + `knowsAbout`, y `SoftwareApplication` para OdontoFlow).
- Un solo `h1`, jerarquía de encabezados limpia.

## 9. Rendimiento

- Cero frameworks ni dependencias de JS: un único `script.js` (vanilla, `defer`).
- Imágenes en WebP con `width`/`height` (sin saltos de layout), `loading="lazy"` y `srcset`.
- Fuentes con `preconnect` y `display=swap`. Animaciones solo con `transform`/`opacity`.
- Objetivo: Lighthouse ≥ 95 en Performance, Accesibilidad, Buenas prácticas y SEO.

## 10. Por qué HTML + CSS + JS sin framework

Para un sitio de una sola página con contenido estático, un framework añade peso sin beneficio. Esta base se despliega tal cual en Vercel, carga casi instantáneo y se puede migrar después a Astro o Next.js si el portfolio crece a blog o a casos múltiples.

## 11. Versión 2: idioma, espacio y acentos premium

- **Selector ES | EN** en la navbar, con un indicador deslizante. Si no hay preferencia guardada, detecta el idioma del navegador; el español es el idioma por defecto. La elección se guarda en `localStorage` (`dm-lang`) y el cambio es instantáneo, con un fundido suave. Las traducciones viven en `translations = { es, en }` dentro de `script.js`. Cada texto del HTML lleva `data-i18n="clave"` y los atributos (aria-label, alt, placeholder, tooltips) llevan `data-i18n-attr="atributo:clave"`. Para añadir un idioma basta con agregar un bloque nuevo.
- **Uso del espacio**: el contenedor crece por etapas (1180 → 1320 → 1440 → 1560 px). Desde 1024 px las cabeceras de sección pasan a dos columnas (título y descripción). El proyecto destacado ocupa dos filas, el stack se muestra en una sola fila y el acordeón de proyectos usa dos columnas.
- **Acentos visuales**: ruido sutil, orbes que se desplazan despacio, rieles laterales con marcas "+" (estilo Vercel), separadores luminosos entre secciones y badges flotantes en el hero. Todo es decorativo, va con `aria-hidden` y se desactiva con `prefers-reduced-motion`.
