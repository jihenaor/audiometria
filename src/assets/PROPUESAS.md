## Propuesta Comercial (enfoque valor)
- **Qué gana tu equipo:** Información audiológica centralizada en web, menos tiempo transcribiendo, acceso desde cualquier dispositivo y captura directa de firma/foto sin papeles.
- **Experiencia del usuario:** Flujo sencillo: login, buscar/registrar paciente, llenar ficha, capturar foto/firma, ver gráfica y reporte en un clic, guardar o imprimir.
- **Velocidad de entrega:** 2–3 semanas para una versión lista con datos mock; +1 semana para conectar con tus APIs y ajustar detalles que pida la clínica.
- **Listo para publicar:** Incluye despliegue automático a GitHub Pages en cada push (sin pasos manuales). La app queda accesible online para pruebas o uso interno.
- **Soporte y ajustes:** Incluye dos rondas de ajustes menores después de la entrega inicial.
- **Alcance clave:**
  - Ficha audiológica ocupacional completa (datos paciente, antecedentes, audiograma, recomendaciones).
  - Captura de foto (cámara o archivo) y firma digital.
  - Gráfica y reporte descargable/visualizable en modal.
  - Diseño responsivo y adaptable a escritorio/tablet.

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
