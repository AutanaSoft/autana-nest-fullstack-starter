# AGENTS: frontend

Reglas propias de `apps/app`. Las comunes están en el [`AGENTS.md` de la raíz](../../AGENTS.md) y también se aplican.
Antes de cambiar la estructura o añadir una funcionalidad, lee [`ARCHITECTURE.md`](./ARCHITECTURE.md).

Máximo: una página. No repitas aquí lo que ya comprueban Prettier, Oxlint o TypeScript.

## Interfaz

- Antes de construir un componente, comprueba si existe en shadcn/ui. Usa la habilidad `shadcn`.
- Los componentes base se instalan en `packages/ui`; los propios se quedan en esta aplicación.
- Usa las variables de color y tipografía de `packages/ui`. No definas valores propios.
- `className` aporta distribución y espaciado. El aspecto se cambia con las variantes del componente.
- No uses `--overwrite` con el CLI de shadcn sin autorización: revisa antes la diferencia con `--diff`.
- Toda página con datos muestra los estados de carga, error y vacío. Un error no se presenta como un resultado vacío.
- Cada campo de un formulario se asocia con su etiqueta y su mensaje de error.
- Los textos visibles se escriben en español, directamente en el componente.

## Código

- Importa los esquemas y tipos de la API de `@autana/contracts`. No los redefinas.
- Decide qué mostrar ante un error según su `code`, nunca según su `message`.
- No copies datos del servidor a estado local ni añadas un almacén global.
- No crees archivos `index.ts` que reexporten: importa desde el archivo de origen.

## Nombres

- Todos los archivos van en kebab-case: `product-form.tsx`, `products-page.tsx`.
- Ubicación: sigue la [estructura de una funcionalidad](./ARCHITECTURE.md#estructura-de-una-funcionalidad).
- Hooks: `use-<name>-query.ts` y `use-<name>-mutation.ts`. Peticiones: el nombre de la operación, `fetch-products.ts`.

## Pruebas

- Van junto al código, como `<archivo>.test.ts` o `<archivo>.test.tsx`, con Vitest y Testing Library.
- Comprueba lo que ve y hace el usuario, no la implementación.
- Simula la API con MSW y la sesión con `mockSession` (`src/test/`). Una petición sin respuesta declarada hace fallar la
  prueba.

## Comprobación

Pruebas del frontend, desde la raíz: `npm test -w app`. No necesitan la API ni PostgreSQL.

## Guías

- [Crear una funcionalidad](./docs/guias/nueva-funcionalidad/README.md)
- [Añadir componentes de shadcn/ui](./docs/guias/componentes-shadcn.md)
- [Sustituir las páginas de ejemplo](../../docs/guias/sustituir-paginas-de-ejemplo.md)
