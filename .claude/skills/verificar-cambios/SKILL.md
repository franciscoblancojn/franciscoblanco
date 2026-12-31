---
name: verificar-cambios
description: Verifica que el portafolio compila y tipa bien (astro check + build + paridad CLAUDE/AGENTS). Úsala antes de dar por terminado cualquier cambio.
---

Ejecuta, en este orden, con Node 22 (`source ~/.nvm/nvm.sh && nvm use 22`):

1. `npm run check` → debe dar 0 errores y 0 warnings.
2. `npm run build` → debe completar sin errores.
3. `npm run check:agents` → `CLAUDE.md` y `AGENTS.md` en paridad con `.ai/CONTEXT.md`.
4. `git status --short` y reporta archivos cambiados (incluido `dist/`, que está versionado).

Reporta resultados reales, no intentos. **No hagas commit ni push**: deja los cambios para que Francisco los revise.
