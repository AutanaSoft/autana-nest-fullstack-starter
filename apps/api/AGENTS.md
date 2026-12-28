# AGENTS: API

Reglas propias de `apps/api`. Las comunes están en el [`AGENTS.md` de la raíz](../../AGENTS.md) y también se aplican.
Antes de cambiar la estructura o añadir un módulo, lee [`ARCHITECTURE.md`](./ARCHITECTURE.md).

Máximo: una página. No repitas aquí lo que ya comprueban Prettier, Oxlint o TypeScript.

## NestJS

- La versión de NestJS es más reciente que el conocimiento de un modelo. Antes de suponer una API, consulta
  <https://docs.nestjs.com/llms.txt>, que indexa una página en markdown por capítulo.
- Usa las habilidades `nestjs*` de `.agents/skills/` que correspondan a la tarea. Se actualizan desde la raíz con
  `npx @nestjs/skills add --agent all`.
- Antes de añadir una librería o escribir una implementación propia, comprueba si Nest tiene un paquete oficial.
- Si `ObserveModule` está registrado, usa los datos de NestJS Observe cuando la tarea dependa del comportamiento en
  producción.

## Código

- Valida con los esquemas Zod de `@autana/contracts`. No uses `class-validator` ni clases DTO.
- Declara la respuesta de cada ruta con `@ResponseSchema`.
- Lanza los errores con un código público: `new NotFoundException({ code, message })`. El `message` es fijo y no incluye
  detalles internos.
- Inyecta la configuración con `<name>Config.KEY`. No leas `process.env` en un servicio.
- Los imports relativos terminan en `.js`. `__dirname` no existe: usa `import.meta.dirname`.

## Nombres

- Archivos: `<name>.<tipo>.ts` en kebab-case, por ejemplo `products.controller.ts`.
- Dentro de un módulo, el módulo y el controlador van en la raíz, y el resto, en una carpeta por tipo (`services/`,
  `guards/`). Crea la carpeta con su primera pieza.

## Pruebas

- Cubre el comportamiento que cambias con pruebas enfocadas, no con suites amplias.
- Usa Vitest: los dobles se crean con `vi.fn()`, no con `jest.fn()`.
- Unitarias: `<archivo>.spec.ts`, junto al código. Cubren reglas y casos límite sin base de datos.
- Integración: `test/<módulo>/<nombre>.e2e-spec.ts`. Usan la aplicación y PostgreSQL reales, y prueban ahí las
  consultas.
- Los archivos de integración comparten la base y se ejecutan en paralelo. Usa un prefijo de correo propio en cada uno y
  elimina sus usuarios al terminar.

## Comprobación

Desde la raíz: `npm run check` y `npm test`. Para iterar sin PostgreSQL: `npm run test:unit -w api`.

## Guías

- [Definir una ruta](./docs/guias/nueva-ruta.md)
- [Definir una configuración](./docs/guias/nueva-configuracion.md)
- [Dividir un servicio](./docs/guias/nuevo-servicio.md)
- [Escribir una prueba](./docs/guias/nueva-prueba.md)
- [Regenerar el esquema de Better Auth](./docs/guias/esquema-better-auth.md)
