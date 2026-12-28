# App

Frontend de la aplicación, construido con React, React Router, TanStack Query y shadcn/ui.

## Puesta en marcha

Sigue la [guía de configuración](../../docs/guias/configuracion.md). Después, desde la raíz del repositorio:

- `npm run dev`: inicia la API y el frontend, en <http://localhost:5173>.
- `npm run dev -w app`: inicia solo el frontend. Necesita la API en marcha.
- `npm test -w app`: ejecuta sus pruebas, que no necesitan la API ni PostgreSQL.

## Documentación

- [Arquitectura](./ARCHITECTURE.md): piezas, límites y comportamientos que no son evidentes.
- [Diseño](./DESIGN.md): composición, color, piezas y estados de una pantalla.
- [Reglas de trabajo](./AGENTS.md): convenciones de interfaz, código y pruebas.
