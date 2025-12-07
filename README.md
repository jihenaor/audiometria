# Ficha Audiológica Ocupacional (Angular 19)

Aplicación web basada en Angular (standalone + signals) que replica la ficha de evaluación audiológica ocupacional vista en las capturas, usando estilos centralizados y estructura Atomic Design.

Flujo actual:
1) Login mock (cualquier usuario/contraseña).
2) Menú de pacientes: buscar/seleccionar paciente o registrar uno nuevo (mock local).
3) Al seleccionar se abre la ficha audiológica; puedes cargar datos demo con el botón “Cargar demo”.

## Requisitos
- Node 18+
- npm 9+

## Instalación
```bash
npm install
```

## Desarrollo
```bash
npm start
# luego abre http://localhost:4200
```

En la barra superior hay un botón “Cargar demo” que rellena todos los datos con mocks locales (no se usan endpoints).

## Construir
```bash
npm run build
```

## Estructura Atomic Design
- `src/app/atoms`: inputs, selects, radio toggle, icon-button, card.
- `src/app/molecules`: grids y tab bar.
- `src/app/organisms`: formulario de paciente, checklist de antecedentes/exposición, tabla de audiometría.
- `src/app/templates`: layout principal con header y toolbar.
- `src/app/pages`: página que compone todo.
- `src/app/core/state`: signals para estado de paciente, checklist y audiograma.

## Estilos
- Tokens y base en `src/styles/tokens.css` y `src/styles/base.css` (importados por `src/styles.css`).
