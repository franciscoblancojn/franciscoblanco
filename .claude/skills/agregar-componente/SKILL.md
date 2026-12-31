---
name: agregar-componente
description: Crea un componente Astro tipado con su SCSS en el portafolio. Úsala al pedir un componente o sección nueva.
---

1. Revisa componentes existentes en `src/components/` y reutiliza antes de crear (`Title`, `TextList`, `PorcentajeLinear`, ...).
2. Crea `src/components/<Nombre>.astro` con `interface Props` y frontmatter TypeScript estricto; sin `any` ni JS de cliente.
3. Estilos: parcial en `src/styles/scss/<nombre>.scss` e impórtalo en `src/styles/global.scss`. Usa las variables de `colors.scss`.
4. Si usa View Transitions, nombra con `sanitizeVTName`.
5. Ejecuta `verificar-cambios`. No hagas commit ni push.
