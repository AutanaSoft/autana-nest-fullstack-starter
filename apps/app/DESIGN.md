# Diseño del frontend

Cómo se ve y se compone una pantalla, para que todas parezcan de la misma aplicación. Léelo antes de crear o cambiar
interfaz.

Máximo: una página. Los valores (colores, tipografía, bordes) no se copian aquí: viven en
[`globals.css`](../../packages/ui/src/styles/globals.css).

## Identidad

La plantilla usa el tema neutro de shadcn/ui, sin marca. Un proyecto aplica la suya cambiando las variables de
`globals.css`, en claro y en oscuro, nunca los componentes uno a uno.

## Color

Elige el color por su significado y usa siempre su variable:

- `primary`: la acción principal.
- `muted-foreground`: texto secundario, como descripciones y notas. No lo pongas sobre un fondo `muted`: en el tema
  claro no alcanza el contraste mínimo.
- `destructive`: errores y acciones que borran o no se pueden deshacer.

No hay colores de éxito ni de advertencia: un estado correcto se muestra en neutro (`outline`). El color nunca informa
solo: acompáñalo de un texto o un icono.

## Composición

- La cabecera del panel ya muestra el título de la ruta como `h1`. La página no lo repite.
- La página define sus márgenes. Usa los mismos que `status-page.tsx`, para que el contenido quede alineado con la
  cabecera.
- El contenido se agrupa en `Card`. Un formulario o un texto se limita en ancho, como en `account-page.tsx`; una rejilla
  o una tabla ocupa todo el disponible.
- Dentro del panel, las columnas dependen del ancho del contenedor (`@xl/main:`) y no de la ventana, porque la barra
  lateral se contrae.
- `className` aporta distribución y espaciado. El aspecto se cambia con las variantes del componente.

## Qué pieza usar

| Necesidad                                 | Pieza                                                 |
| ----------------------------------------- | ----------------------------------------------------- |
| Acción principal                          | `Button` por defecto, uno por pantalla o diálogo      |
| Otras acciones                            | `Button` con `outline` o `ghost`                      |
| Confirmar algo que no se puede deshacer   | `AlertDialog`, con el nombre de la acción en el botón |
| Tarea corta sin salir de la pantalla      | `Dialog`                                              |
| Tarea larga o que merece un enlace propio | Una página                                            |
| Fallo al cargar los datos                 | `Alert` con `destructive`, en el lugar del contenido  |
| Error de un campo o de un envío           | `FieldError`, dentro del formulario                   |
| Resultado de guardar un formulario        | Un texto con `role="status"`, junto al botón          |
| Icono                                     | Lucide; si va solo en un botón, con `aria-label`      |

Antes de construir una pieza, búscala en shadcn/ui.

## Estados

Toda página con datos resuelve estos casos:

- **Carga:** `Skeleton` con la forma aproximada del contenido.
- **Error:** qué falló y qué puede hacer el usuario. Nunca se presenta como un resultado vacío.
- **Vacío:** qué aparecerá ahí y, si procede, la acción para crear el primero.
- **Envío:** el botón se desactiva mientras se guarda y los datos escritos se conservan si falla.

## Móvil y accesibilidad

- Diseña primero para una columna y agrega columnas al crecer el ancho. Nada se desplaza en horizontal, salvo una tabla
  dentro de su contenedor.
- Comprueba cada pantalla en claro y en oscuro. El contraste mínimo del texto es 4,5:1.
- Todo funciona con el teclado y el foco siempre se ve.
- Cada campo se asocia con su etiqueta visible y con su mensaje de error. El `placeholder` no sustituye a la etiqueta.

## Textos

En español, directos y escritos en el propio componente: no hay librería de traducción. Un botón dice lo que hace
("Guardar nombre", no "Aceptar"), y un error explica cómo seguir, sin códigos ni detalles técnicos.
