<!-- GENERADO desde .ai/CONTEXT.md con `npm run sync:agents`. No editar a mano. -->

# Portafolio · Francisco Blanco

Sitio estático de portafolio personal. Astro 5 + TypeScript estricto + SCSS. HTML estático; único JS de cliente: script inline mínimo del tema claro/oscuro. Deploy en Vercel (`dist/`).

## Reglas de oro
1. **NUNCA hagas `git commit` ni `git push` por tu cuenta.** Deja los cambios en el árbol de trabajo y avisa. Solo se hace si Francisco lo pide en ese turno; un hook (`.claude/hooks/no-auto-git.sh`) pide confirmación cada vez. Tampoco `git add -A` ni `gh pr merge/close`.
2. Todo código propio va en TypeScript (`.ts`, frontmatter de `.astro` tipado). Prohibido `.js`/`.mjs`/`.cjs` salvo archivos generados. No uses `any` sin justificar.
3. Antes de dar algo por terminado: `npm run check` (0 errores) y `npm run build`.
4. Los textos del sitio están en español.

## Entorno
- Node >= 22.12 (el Node por defecto de la máquina puede ser 18: `source ~/.nvm/nvm.sh && nvm use 22`).
- `npm install` · `npm run dev` · `npm run check` · `npm run build` · `npm run preview`.
- `package.json` fija `overrides.@astrojs/language-server=2.16.5`: sin él `astro check` falla con `convertToTsx is not a function`. No lo quites.

## Estructura
- `src/data/*.ts`: contenido tipado (profile, proyects, skills, experience). Aquí se edita el contenido, no en las páginas.
- `src/pages/`: `index.astro` y `proyectos-mas-importantes/[id].astro` (ruta = `title.toLowerCase()` del proyecto).
- `src/components/`, `src/components/icons/`: componentes `.astro`; el icono de un proyecto se mapea en `svgMap` de `[id].astro` e `index.astro`.
- `src/layouts/Base.astro`: head, banner, footer, View Transitions.
- `src/styles/scss/`: parciales SCSS importados desde `global.scss`. `global.css` es generado.
- `src/utils/sanitizeVTName.ts`: nombres para View Transitions.
- `dist/` está versionado: el build puede cambiarlo; no lo edites a mano.

## Estilos y temas
- Colores solo vía tokens de `src/styles/scss/colors.scss` (`var(--bg)`, `--surface`, `--fg`, `--accent`…). Prohibido hardcodear colores en componentes.
- Tema oscuro = paleta FRAP (solo `@media screen`); claro = base y el único que se imprime. Todo cambio visual se prueba en claro, oscuro e impresión.
- SVG con colores de marca usan clases `logo-*` (definidas en `colors.scss`), no `fill` fijo.
- `src/styles/global.css` es un residuo generado y no se importa: no lo uses.

## Convenciones
- Commits (cuando Francisco los pida): español, `Feat:/Fix:/Docs:/Chore:`, explica el porqué, staging explícito por archivo.
- No commitees `.env`, credenciales ni `sessions.json`.
- Cambios de contenido o estructura → actualiza `README.md` en el mismo cambio.
- `CLAUDE.md` y `AGENTS.md` se generan desde `.ai/CONTEXT.md` (`npm run sync:agents`); no los edites a mano. `npm run check:agents` prueba la paridad.

## Harness
- `.claude/settings.json`: hooks (bloqueo de commit/push automático, contexto al iniciar sesión).
- `.claude/skills/`: `agregar-proyecto`, `agregar-componente`, `verificar-cambios`.
