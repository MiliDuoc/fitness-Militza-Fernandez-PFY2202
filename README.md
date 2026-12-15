# Fitness MFC – Semana 8

Proyecto desarrollado para **Desarrollo Frontend II (PFY2202)** – Semana 8.

La aplicación permite consultar planes de entrenamiento y visualizar el detalle individual de cada rutina. Se implementan integraciones mock REST y GraphQL mediante MSW, pruebas unitarias con Jest y React Testing Library, pruebas E2E con Cypress y linting con ESLint.

## Funcionalidades

- Listado de entrenamientos mediante API REST mock.
- Información de título, duración, categoría, nivel y descripción.
- Detalle individual mediante API GraphQL mock.
- Ejercicios, series, repeticiones y calorías estimadas.
- Manejo de carga y errores.
- Simulación de error REST con opción de reintento.
- Navegación entre inicio, listado y detalle.

## Tecnologías

- React + Vite
- Material UI
- React Router
- Apollo Client + GraphQL
- MSW
- Jest
- React Testing Library
- Cypress
- ESLint

## Instalación

```bash
npm install
```

## Ejecutar aplicación

```bash
npm run dev
```

## Pruebas unitarias

```bash
npm test
```

## Cobertura

```bash
npm run test:coverage
```

El proyecto configura un umbral global de **90%** para Statements, Functions y Lines, superando el mínimo de 70% solicitado en las instrucciones de Semana 8.

## Linting

```bash
npm run lint
```

ESLint valida errores comunes, variables no utilizadas y consistencia básica del código.

## Cypress

Abrir Cypress:

```bash
npm run cypress:open
```

Ejecutar E2E en modo headless:

```bash
npm run cypress:run
```

Antes de ejecutar Cypress, iniciar la aplicación con `npm run dev`.

### Pruebas E2E implementadas

1. Inicio y navegación hacia el listado de entrenamientos.
2. Carga REST de entrenamientos y visualización de datos principales.
3. Acceso al detalle GraphQL con ejercicios y calorías.
4. Manejo de error REST y recuperación mediante reintento.

## Estructura principal

```text
src/
├── components/
├── data/
├── hooks/
├── mocks/
├── pages/
├── routes/
├── services/
├── test/
└── theme/

cypress/
└── e2e/
    └── fitness.cy.js
```

## Repositorio solicitado

`fitness-Militza-Fernandez-PFY2202`

## Autor

**Militza Fernández**  
Desarrollo Frontend II – PFY2202
