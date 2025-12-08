## Propuesta Comercial (enfoque en beneficios)
- **Valor para tu equipo:** Toda la información audiológica en un solo lugar, accesible desde cualquier dispositivo, con menos papel y menos retrabajo al transcribir.
- **Experiencia sencilla:** Inicio de sesión, búsqueda/registro de paciente, captura de datos, foto y firma en segundos, visualización de gráfica y reporte en un clic.
- **Funcionalidades clave:** ficha completa, checklist de antecedentes y exposición, audiograma, recomendaciones, reportes visuales, captura de foto y firma digitales.
- **Listo para usarse en línea:** Se publica automáticamente al repo, sin pasos manuales; puedes compartir la URL con el equipo de inmediato.
- **Tiempos cortos:** 2–3 semanas para la versión lista con datos de prueba y 1 semana adicional para conectar con tus APIs y ajustes finos.
- **Acompañamiento:** Incluye dos rondas de ajustes menores posteriores a la entrega inicial para afinar la experiencia.

## Propuesta Técnica
- **Stack:** Angular 19 standalone + signals, TypeScript, CSS tokens/base centralizados. Build con Angular CLI; despliegue estático en GitHub Pages.
- **Arquitectura frontend (Atomic Design):**
  - Atoms: inputs, selects, radio toggle, icon/primary buttons, cards.
  - Molecules: grids, tab bar, captura de foto (cámara/upload), firma (canvas), gráfica audiograma, reporte, recomendaciones.
  - Organisms: ficha de paciente, checklist, tabla audiograma.
  - Templates/Pages: login, menú de pacientes, ficha principal.
  - Estado: servicio `AppState` con signals; mock de pacientes/audiograma/checklist; métodos de selección/registro y login mock.
- **CI/CD (listo en el repo):**
  - Workflow `.github/workflows/deploy.yml`: `npm ci`, `npm run build:pages`, `actions/upload-pages-artifact`, `actions/deploy-pages`.
  - Script `build:pages` (base-href relativo) para GitHub Pages. Dispara en push a `main` y manual `workflow_dispatch`.
- **Seguridad/UI:**
  - Preparado para JWT/headers cuando exista API; inputs tipados y validados; estilos responsive.
  - Cámara vía `getUserMedia` (HTTPS en Pages), carga de archivos, firma en canvas.
- **Roadmap sugerido:**
  1) Ajustar diseño final y textos/branding.
  2) Integrar endpoints reales (auth, pacientes, audiogramas, carga de archivos/firma).
  3) Añadir validaciones y guardados formales (POST/PATCH).
  4) Tests básicos (unit + e2e) y endurecer CI.
  5) Opcional: hosting alterno (Vercel/Netlify) y monitoreo (Sentry).
- **Riesgos y mitigación:**
  - Acceso a cámara/firma en Pages requiere HTTPS → Pages lo cumple.
  - Integración API: definir contratos y CORS.
  - Datos sensibles: si se maneja PHI, mover a backend seguro y proteger rutas; Pages solo sirve frontend.
