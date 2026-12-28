# AGENTS

Reglas obligatorias para toda persona o agente de IA que trabaje en este repositorio, respetando sus convenciones.

Si una regla de este archivo entra en conflicto con una habilidad instalada, prevalece este archivo.

## Idioma y comunicación

- Responde en el idioma que use el desarrollador y mantén un tono neutral, profesional y técnico.
- Usa el inglés para los identificadores nuevos del código, incluidos los nombres de variables, funciones y clases.

## Antes de tocar una aplicación

Cada aplicación tiene sus propias reglas, que se suman a estas. Léelas antes de modificar su código:

- `apps/api`: `apps/api/AGENTS.md`, y `apps/api/ARCHITECTURE.md` si cambias su estructura.
- `apps/app`: `apps/app/AGENTS.md`, y `apps/app/ARCHITECTURE.md` si cambias su estructura.

Si el cambio afecta a varias piezas o a un paquete, lee también `docs/arquitectura.md`.

## Documentación del proyecto

- Comienza por `README.md` para consultar la descripción general del proyecto. Los comandos y la configuración están en
  `docs/guias/`. Si falta información o contradice la configuración actual, consulta los archivos pertinentes del
  proyecto e informa de la discrepancia.
- Lee únicamente la documentación pertinente para la tarea actual; no leas todo el contenido de `docs/` de forma
  predeterminada.

### Qué se documenta

Documenta algo solo si cumple las tres condiciones:

1. No se descubre leyendo el código o la configuración.
2. Ignorarlo provocaría un error o una mala decisión.
3. Seguirá siendo cierto aunque cambie la implementación.

No documentes versiones, dependencias, valores de configuración, un inventario de los archivos que existen ni el
comportamiento que ya comprueban las pruebas. El porqué de un detalle va en un comentario junto al código, y el de una
decisión menor, en el commit. Sí se documenta la convención de carpetas: dónde va lo próximo que se cree.

### Dónde se documenta

- Lo que afecta a una sola aplicación, en ella: `ARCHITECTURE.md`, `AGENTS.md` y `docs/guias/`.
- Lo que afecta a varias, en `docs/arquitectura.md` y `docs/guias/`.
- Las decisiones costosas de revertir, en `docs/decisiones.md`, con un máximo de cinco líneas cada una.
- Los requisitos del producto (PRD), en `docs/prd/`, y los planes de implementación, en `docs/plans/`. Un plan se
  elimina al terminarlo.
- Cada dato vive en un solo lugar; los demás lo enlazan.
- Máximos: dos páginas por documento de arquitectura y una por `AGENTS.md` de aplicación. Si no cabe, elimina lo menos
  útil en lugar de ampliar el límite.

## Formato y calidad del código

- Utiliza los formateadores configurados en el proyecto para los archivos que generes o edites. No reproduzcas
  manualmente el formato que las herramientas pueden aplicar.
- Utiliza la configuración existente. Consulta los archivos de configuración de formato, linting y análisis estático
  únicamente cuando sea necesario para resolver errores, conflictos o resultados inesperados.
- Para archivos Markdown y MDX, ejecuta Prettier antes de `markdownlint-cli2`.
- Mantén los cambios de formato dentro del alcance acordado. Si una herramienta también modifica contenido ajeno a ese
  alcance, informa de ello y solicita autorización antes de conservar esos cambios.
- Respeta las exclusiones configuradas en cada herramienta. No apliques formato manualmente a archivos generados que
  estén excluidos del flujo de formato del proyecto.
- Ejecuta las comprobaciones de linting y análisis estático que correspondan. Limita las correcciones automáticas al
  formato; informa de los demás hallazgos que queden fuera del alcance acordado, en lugar de cambiar el comportamiento
  para resolverlos.
- No desactives ni flexibilices reglas, añadas directivas de supresión ni modifiques la configuración de las
  herramientas para superar las comprobaciones sin la autorización explícita del usuario.
- Si una herramienta necesaria no está disponible, informa de la limitación. No instales herramientas ni las sustituyas
  por otras sin la autorización explícita del usuario.

## Simplicidad y mantenibilidad del código

- Escribe código limpio, sencillo y mantenible. Prefiere nombres claros y un flujo de control fácil de seguir frente a
  implementaciones ingeniosas o innecesariamente compactas.
- Implementa la solución más sencilla que satisfaga los requisitos actuales. No añadas abstracciones, capas, opciones de
  configuración ni puntos de extensión para necesidades futuras hipotéticas.
- Aplica el principio de responsabilidad única: mantén cada función, clase o módulo enfocado en una responsabilidad
  coherente. Separa las responsabilidades no relacionadas sin fragmentar lógica sencilla en funciones auxiliares
  innecesarias.
- Aprovecha las capacidades existentes del proyecto y el comportamiento configurado de sus herramientas antes de
  introducir implementaciones propias que los dupliquen.
- Introduce complejidad únicamente cuando un requisito concreto o una restricción demostrada la justifique. Explica la
  decisión y sus implicaciones cuando el motivo no resulte evidente en el código.

## Commits y publicación de cambios

- No crees ni enmiendes commits sin una solicitud explícita del usuario.
- No ejecutes un push sin una solicitud explícita del usuario. La autorización para crear un commit no implica
  autorización para hacer push.
- Al preparar un commit, utiliza la habilidad `commit-message` si está disponible.

## Comentarios y documentación

- Documenta las interfaces y los comportamientos cuando su propósito, contrato o limitaciones no sean evidentes. Evita
  la documentación que se limite a repetir nombres, tipos o detalles de implementación.
- Utiliza los comentarios para explicar decisiones, intenciones o limitaciones que no sean evidentes. No repitas lo que
  el código ya expresa.
- Sigue las herramientas y convenciones de documentación existentes en el proyecto. Mantén la documentación coherente
  con los cambios que realices.
- Coloca la información donde sus destinatarios puedan encontrarla. Los comentarios internos del código no sustituyen la
  documentación dirigida a los usuarios.

## Evidencia y verificación

- Fundamenta las afirmaciones técnicas y las decisiones de implementación en la documentación pertinente del proyecto,
  su configuración y el código existente. Verifica las suposiciones inciertas antes de basarte en ellas.
- Cuando existan dudas sobre la API, la compatibilidad o el comportamiento de una dependencia, consulta la documentación
  oficial aplicable a la versión utilizada por el proyecto. Revisa los tipos o el código fuente instalados cuando sea
  necesario.
- Respalda las afirmaciones y decisiones técnicas que no sean evidentes con referencias verificables, como rutas del
  proyecto o direcciones URL y versiones de la documentación.
- Investiga las cuestiones pendientes utilizando la evidencia disponible. Si persiste una incertidumbre que afecte a la
  solución, explícala y consulta al usuario antes de continuar.
- No modifiques archivos fuera del alcance acordado sin la autorización explícita del usuario.
- Si el usuario cuestiona una afirmación técnica, verifícala antes de aceptarla o rechazarla.

## Cambios existentes

- Conserva los cambios existentes, incluidas las modificaciones al contenido generado previamente por el agente. No
  asumas que la versión anterior del agente es la referencia correcta.
- No reviertas, sobrescribas ni modifiques cambios existentes, salvo que la solicitud del usuario lo autorice dentro del
  alcance acordado.
- Si identificas un posible problema fuera de ese alcance, aporta evidencia verificable, como una ruta de archivo y un
  número de línea o un diff, y solicita autorización antes de modificarlo.
- Cuando el usuario solicite un ajuste o una reversión, modifica únicamente lo necesario y conserva el trabajo no
  relacionado.
