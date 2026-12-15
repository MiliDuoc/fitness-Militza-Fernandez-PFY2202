# Fitness MFC — Semana 8

Proyecto desarrollado para la asignatura **Desarrollo Frontend II (PFY2202)**.

**Estudiante:** Militza Fernández  
**Proyecto:** Fitness MFC  
**Repositorio:** https://github.com/MiliDuoc/fitness-Militza-Fernandez-PFY2202  
**GitHub Pages:** https://miliduoc.github.io/fitness-Militza-Fernandez-PFY2202/

---

## Descripción

Fitness MFC es una aplicación frontend desarrollada con React que permite consultar diferentes planes de entrenamiento.

La aplicación permite:

- Visualizar entrenamientos disponibles.
- Consultar título, duración, categoría, nivel y descripción.
- Acceder al detalle individual de cada entrenamiento.
- Consultar ejercicios, series, repeticiones y calorías estimadas.
- Simular errores de comunicación con la API.
- Recuperar nuevamente la información después de un error.
- Navegar entre las diferentes vistas de la aplicación.

Actualmente se incluyen los siguientes entrenamientos:

- Dance Fit
- Power Bands
- Yoga Flow
- Boxing Fitness

---

## Integración de datos

### API REST Mock

Se utiliza una **API REST mock** para obtener el listado de entrenamientos disponibles.

Cada entrenamiento entrega información como:

- Título
- Duración
- Categoría
- Nivel
- Descripción

La integración es simulada mediante **Mock Service Worker (MSW)**.

### GraphQL Mock

También se utiliza una integración **GraphQL mock** para consultar el detalle individual de cada entrenamiento.

El detalle incluye:

- Ejercicios
- Series
- Repeticiones
- Calorías estimadas

MSW permite interceptar tanto las solicitudes REST como GraphQL durante las pruebas.

---

## Tecnologías utilizadas

- React
- Vite
- JavaScript
- Material UI
- React Router
- Jest
- React Testing Library
- Mock Service Worker (MSW)
- ESLint
- Cypress
- Git
- GitHub
- GitHub Actions
- GitHub Pages

---

## Pruebas unitarias y de integración

Las pruebas fueron implementadas con:

- **Jest**
- **React Testing Library**
- **MSW**

Se probaron componentes, páginas, rutas, hooks, servicios y respuestas simuladas de las APIs.

Para ejecutar las pruebas:

```bash
npm test
```

### Resultado obtenido

```text
Test Suites: 13 passed, 13 total
Tests:       34 passed, 34 total
Snapshots:   0 total
```

Resultado:

**13 suites aprobadas y 34 pruebas aprobadas, sin pruebas fallidas.**

---

## Cobertura de código

La actividad solicita obtener una cobertura total de código de al menos **70%** en los siguientes tres aspectos:

- Sentencias ejecutadas (**Stmts**)
- Funciones ejecutadas (**Funcs**)
- Líneas ejecutadas (**Lines**)

Para obtener el reporte:

```bash
npm run test:coverage
```

### Resultados obtenidos

| Métrica | Mínimo solicitado | Resultado |
|---|---:|---:|
| Statements (Stmts) | 70% | **98,87%** |
| Functions (Funcs) | 70% | **100%** |
| Lines | 70% | **98,80%** |
| Branches | — | **91,83%** |

Por lo tanto, el proyecto supera ampliamente el mínimo de cobertura solicitado.

Además:

```text
Test Suites: 13 passed, 13 total
Tests:       34 passed, 34 total
```

---

## Pruebas E2E con Cypress

La actividad solicita utilizar **Cypress** y desarrollar al menos **4 pruebas End-to-End (E2E)** que simulen acciones realizadas por un usuario en el frontend.

Se implementaron las siguientes pruebas:

1. **Mostrar el inicio y navegar al listado de entrenamientos.**
2. **Cargar entrenamientos desde la API REST mock y mostrar sus datos principales.**
3. **Abrir un entrenamiento y mostrar el detalle obtenido mediante GraphQL.**
4. **Simular un error REST y permitir recuperar nuevamente el listado.**

Para abrir Cypress en modo interactivo:

```bash
npm run cypress:open
```

Para ejecutar las pruebas automáticamente:

```bash
npm run cypress:run
```

### Resultado obtenido

```text
Fitness MFC - Pruebas E2E

✓ muestra el inicio y navega al listado de entrenamientos
✓ carga entrenamientos REST y muestra sus datos principales
✓ abre un entrenamiento y muestra el detalle GraphQL
✓ muestra error REST y permite recuperar el listado

4 passing
```

Resultado final:

| Resultado Cypress | Cantidad |
|---|---:|
| Tests | 4 |
| Passing | **4** |
| Failing | **0** |
| Pending | 0 |
| Skipped | 0 |

**Todas las pruebas E2E fueron aprobadas: 4 de 4.**

El archivo principal se encuentra en:

```text
cypress/e2e/fitness.cy.js
```

---

## ESLint

Se utiliza ESLint para controlar la calidad y consistencia del código.

Ejecutar:

```bash
npm run lint
```

Resultado final:

```text
eslint src cypress
```

La ejecución finalizó correctamente y **sin errores de lint**.

---

## Build de producción

Para generar la versión de producción:

```bash
npm run build
```

Resultado:

```text
vite v8.4.3 building client environment for production...

✓ 1588 modules transformed.
✓ built successfully
```

El proyecto genera correctamente la carpeta:

```text
dist/
```

Vite muestra únicamente una advertencia relacionada con el tamaño de algunos chunks después de la minificación. Esta advertencia no impide la compilación ni el funcionamiento de la aplicación.

---

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/MiliDuoc/fitness-Militza-Fernandez-PFY2202.git
```

Ingresar al proyecto:

```bash
cd fitness-Militza-Fernandez-PFY2202
```

Instalar dependencias:

```bash
npm install
```

---

## Ejecutar en desarrollo

```bash
npm run dev
```

La aplicación se ejecutará mediante Vite.

---

## Comandos disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Ejecuta la aplicación en desarrollo |
| `npm test` | Ejecuta pruebas Jest |
| `npm run test:coverage` | Ejecuta pruebas y genera cobertura |
| `npm run lint` | Ejecuta ESLint |
| `npm run build` | Genera build de producción |
| `npm run cypress:open` | Abre Cypress en modo interactivo |
| `npm run cypress:run` | Ejecuta Cypress en modo headless |

---

## Manejo de errores

La aplicación contempla estados de:

- Carga
- Respuesta correcta
- Error de API
- Reintento de solicitudes

Se implementaron componentes y hooks reutilizables para gestionar estas situaciones.

También se incluye una simulación de error REST para comprobar tanto manualmente como mediante Cypress que la aplicación pueda recuperarse correctamente.

---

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
└── theme/

cypress/
└── e2e/
    └── fitness.cy.js
```

---

## GitHub Pages

La aplicación se encuentra desplegada mediante **GitHub Actions y GitHub Pages**.

Sitio público:

**https://miliduoc.github.io/fitness-Militza-Fernandez-PFY2202/**

La navegación utiliza rutas compatibles con GitHub Pages, permitiendo acceder correctamente al inicio, listado y detalle de los entrenamientos.

---

## Resumen de resultados

| Validación | Resultado |
|---|---:|
| Suites Jest | **13 / 13** |
| Tests Jest | **34 / 34** |
| Statements | **98,87%** |
| Functions | **100%** |
| Lines | **98,80%** |
| Branches | **91,83%** |
| ESLint | **Sin errores** |
| Build Vite | **Correcto** |
| Cypress E2E | **4 / 4** |
| GitHub Pages | **Publicado** |

---

## Autor

**Militza Fernández**  
Desarrollo Frontend II — PFY2202