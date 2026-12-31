---
name: agregar-proyecto
description: Agrega un proyecto destacado al portafolio (src/data/proyects.ts, icono y página de detalle). Úsala cuando Francisco pida añadir o editar un proyecto del portafolio.
---

1. Lee `src/data/proyects.ts` (interfaz `DataProyect`) y `src/pages/proyectos-mas-importantes/[id].astro`.
2. Añade el objeto a `DataProyects` con `title`, `short[]` y `description[]` (HTML en español, mismo estilo que los existentes). La ruta será `title.toLowerCase()`.
3. Si tiene logo: crea `src/components/icons/<Nombre>.astro` (SVG inline) y regístralo en `svgMap` de `[id].astro` e `index.astro`; usa `imgReplaceTitle: true`.
4. Actualiza el README si cambia la estructura.
5. Ejecuta la skill `verificar-cambios`. No hagas commit ni push.
