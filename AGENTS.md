# AGENTS

Reglas para toda persona o agente de IA que trabaje en este repositorio. Prevalecen sobre las habilidades instaladas;
una petición explícita del usuario prevalece sobre ellas.

## Qué leer antes de cambiar código

Lee solo lo que afecte a la tarea:

- `apps/api`: `apps/api/AGENTS.md`, y `apps/api/ARCHITECTURE.md` si creas archivos o cambias su estructura.
- `apps/app`: `apps/app/AGENTS.md`, `apps/app/ARCHITECTURE.md` si creas archivos o cambias su estructura, y
  `apps/app/DESIGN.md` si cambias la interfaz.
- Un paquete, o varias piezas a la vez: `docs/arquitectura.md`.
- Instalación, variables y comandos: `docs/guias/`.

Si la documentación contradice el código, dilo.

## Alcance

El alcance de una tarea es todo lo necesario para dejarla completa: el código, quienes lo usan, sus pruebas y la
documentación que deje de ser cierta. Dentro de él, decide y avanza sin pedir confirmación.

- Si encuentras un problema fuera del alcance, infórmalo con su archivo y línea, sin corregirlo.
- Si falta un dato, búscalo primero en el código y en la documentación. Pregunta solo si las respuestas posibles llevan
  a soluciones distintas; en lo demás, elige la opción más sencilla e indícalo al terminar.
- Los cambios sin commit pueden ser del usuario: no los reviertas ni los sobrescribas.

Pide autorización antes de:

- Crear o enmendar un commit, o hacer push. Autorizar un commit no autoriza el push.
- Agregar una dependencia o instalar una herramienta. Instalar las que ya declara el proyecto no la necesita.
- Desactivar una regla, suprimir un aviso o cambiar la configuración de una herramienta para superar una comprobación.
- Borrar datos, incluido `npm run db:reset`.

## Código

- Implementa la solución más sencilla que cumpla los requisitos actuales, sin capas ni opciones para el futuro.
- Reutiliza lo que ya existe en el proyecto y sigue el estilo del código cercano.
- Prefiere un código claro a uno compacto. Divide una pieza cuando mezcla responsabilidades, no por su tamaño.
- Ante una duda sobre una dependencia, consulta la documentación de la versión instalada o sus tipos. No supongas su
  API.
- Comenta solo el porqué que el código no muestra.

## Idioma

- Responde en el idioma del usuario, con un tono profesional y directo.
- En inglés: los identificadores y los mensajes de commit.
- En español: los comentarios, la documentación, los nombres de las pruebas y los textos de la interfaz.

## Antes de terminar

1. Ejecuta `npm run check` y las pruebas de lo que cambiaste. Si cambias un paquete, ejecuta `npm test` completo.
2. Corrige los fallos que cause tu cambio. Si ya existían o no puedes ejecutar algo, dilo.
3. Aplica el formato con Prettier solo a los archivos que cambiaste.
4. Resume qué cambió, qué comprobaste y qué queda pendiente.

Los commits siguen Conventional Commits, con líneas de 100 caracteres como máximo.

## Documentación

Documenta algo solo si cumple las tres condiciones:

1. No se descubre leyendo el código o la configuración.
2. Ignorarlo provocaría un error o una mala decisión.
3. Seguirá siendo cierto aunque cambie la implementación.

No documentes versiones, valores de configuración ni un inventario de archivos. Sí se documenta la convención de
carpetas: dónde va lo próximo que se cree.

| Contenido                        | Lugar                                                   |
| -------------------------------- | ------------------------------------------------------- |
| El porqué de un detalle          | Un comentario junto al código                           |
| Una decisión menor               | El mensaje del commit                                   |
| Una decisión costosa de revertir | `docs/decisiones.md`, en cinco líneas como máximo       |
| Lo propio de una aplicación      | Su `ARCHITECTURE.md`, su `AGENTS.md` o su `docs/guias/` |
| Lo que afecta a varias piezas    | `docs/arquitectura.md` o `docs/guias/`                  |
| Los requisitos del producto      | `docs/prd/`                                             |
| Un plan de implementación        | `docs/plans/`, hasta terminarlo                         |

Cada dato vive en un solo lugar y los demás lo enlazan. Máximos: dos páginas por documento de arquitectura y una por
`AGENTS.md` de aplicación. Si no cabe, elimina lo menos útil.
