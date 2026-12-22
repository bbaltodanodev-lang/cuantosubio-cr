# ¿Cuánto subió.cr?

Aplicación web para consultar, comparar y seguir precios de productos de supermercado en Costa Rica, en colones. Para consumidores que quieren saber qué subió, qué bajó y dónde conviene comprar.

![React 19](https://img.shields.io/badge/React-19-20232A?style=flat&logo=react&logoColor=61DAFB)
![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite 7](https://img.shields.io/badge/Vite-7-646CFF?style=flat&logo=vite&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS-4-0B1120?style=flat&logo=tailwindcss&logoColor=38BDF8)
![Express 5](https://img.shields.io/badge/Express-5-000000?style=flat&logo=express&logoColor=white)
![Prisma 6](https://img.shields.io/badge/Prisma-6-2D3748?style=flat&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat&logo=postgresql&logoColor=white)

![Imagen de ¿Cuánto subió.cr? con productos de la canasta básica](docs/portada.webp)

## Qué hace

- **Comparación entre comercios** de la misma presentación, con precio por kilo, litro o unidad.
- **Historial de precios** en gráfico, desde 7 días hasta un año o toda la serie.
- **Lo que más subió y lo que más bajó**, con el cambio en colones y en porcentaje.
- **Canasta básica** separada de la canasta oficial del INEC, con enlaces a las fuentes públicas.
- **Desglose del IVA** en tres escenarios: 13 %, 1 % y exento.
- **Buscador con sugerencias** por producto, marca o supermercado.
- **Páginas por provincia, supermercado y comercio.**
- **Origen del dato visible**: la pantalla indica si el precio viene del catálogo en vivo o de la referencia local.

## Arquitectura

```mermaid
flowchart LR
  W["Web<br/>React y Vite"] -->|"/api/v1"| A["API<br/>Express"]
  A --> R["Repositorio de datos"]
  R -->|"con DATABASE_URL"| P[("PostgreSQL<br/>Prisma")]
  R -->|"sin base de datos"| D["Catálogo de demostración"]
  R -->|"si está activo"| V["Catálogo público<br/>de Walmart Costa Rica"]
```

- **El origen de los datos es intercambiable.** La API responde igual con PostgreSQL o con el catálogo local.
- **El catálogo en vivo es opcional.** Tiene caché, tiempo límite y filtros para no confundir presentaciones; si falla, la web sigue con la referencia local.
- **Una sola API.** El mismo servidor corre en local y como función de Vercel.

> Los precios del catálogo local son datos de demostración y no una referencia actual del mercado.

## Tecnologías

| Área | Herramientas |
| --- | --- |
| Interfaz | React 19, TypeScript 5, React Router 7, Tailwind CSS 4 |
| Gráficos | Recharts 3 |
| API | Express 5 sobre Node.js |
| Datos | Prisma 6 y PostgreSQL |
| Compilación | Vite 7 y esbuild |
| Calidad | ESLint 9, `tsc` y prueba de humo de las páginas |

## Estructura

```text
├── api/            Entradas de la API para Vercel
├── server/         API de Express y prueba de humo
├── prisma/         Modelo de datos y datos iniciales
├── scripts/        Compilación de la API y recursos gráficos
└── src/
    ├── pages/      Pantallas
    ├── components/ Tarjetas, gráficos, buscador y estructura
    └── lib/        Datos, impuestos, formato y SEO
```

## API

| Ruta | Devuelve |
| --- | --- |
| `GET /api/health` | Estado del servicio y modo de datos |
| `GET /api/search` | Sugerencias de búsqueda |
| `GET /api/v1/products` | Productos, con filtros y orden |
| `GET /api/v1/products/:slug` | Ficha de un producto |
| `GET /api/v1/prices` | Precios y variaciones |
| `GET /api/v1/history?slug=` | Historial de un producto |
| `GET /api/v1/categories`, `/stores`, `/provinces` | Catálogos de apoyo |
| `GET /api/v1/market-status` | Estado del catálogo en vivo |

## Ejecutar en local

Requiere Node.js 20.19 o superior.

```bash
git clone https://github.com/bbaltodanodev-lang/cuantosubio-cr.git
cd cuantosubio-cr
npm ci
npm run dev
```

La web queda en `http://localhost:5173` y la API en `http://localhost:3141`. No hace falta base de datos: sin `DATABASE_URL` se usa el catálogo de demostración.

| Comando | Uso |
| --- | --- |
| `npm run build` | Compila la API y la web |
| `npm run typecheck` | Revisa los tipos |
| `npm run lint` | Analiza el código con ESLint |
| `npm run smoke` | Comprueba que las páginas se generan sin errores |
| `npm run db:push` y `npm run db:seed` | Crean las tablas y cargan los datos iniciales |

### Variables opcionales

| Variable | Uso |
| --- | --- |
| `DATABASE_URL` | Conexión a PostgreSQL |
| `DEMO_MODE=true` | Fuerza el catálogo de demostración |
| `LIVE_MARKET_ENABLED=false` | Desactiva el catálogo en vivo |
| `VITE_SITE_URL` | Dirección pública del sitio |

## Aviso

Proyecto independiente. Los nombres y logotipos de los comercios pertenecen a sus dueños, y los precios pueden cambiar por sucursal, promoción y fecha.

## Autor

**Bernal Baltodano**, ingeniero de sistemas y desarrollador full stack en Costa Rica.

[Portafolio](https://bbaltodano-portafolio.vercel.app) · [LinkedIn](https://www.linkedin.com/in/bernal-baltodano) · [GitHub](https://github.com/bbaltodanodev-lang)
