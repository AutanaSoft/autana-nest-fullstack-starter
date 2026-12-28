# Decisiones

Solo las decisiones costosas de revertir, con un máximo de cinco líneas cada una. Las menores se explican en su commit y
los detalles, en un comentario junto al código.

## Better Auth para la autenticación

Aporta sesiones, roles y suspensión de cuentas sin código propio, y `@thallesp/nestjs-better-auth` lo integra con Nest.
A cambio, sus rutas quedan fuera de los guards y del formato de error de la API. Descartado: un controlador propio que
reenvíe las peticiones y traduzca los errores.

## Contratos Zod compartidos

La API, el frontend, las pruebas y OpenAPI usan la misma definición, por lo que no pueden desincronizarse. Descartado:
`class-validator` con clases DTO, que duplicaría cada contrato.

## Paquetes sin compilar

`contracts` y `database` se consumen como fuente TypeScript y no hay artefactos que sincronizar. A cambio, solo admiten
la sintaxis que Node.js puede ejecutar quitando los tipos. Descartado: compilarlos a `dist/`.

## Datos propios fuera de las tablas de Better Auth

Los datos del usuario van en tablas propias, relacionadas por su `id` y con borrado en cascada. Así el esquema de
autenticación se puede regenerar al actualizar la librería. Descartado: añadir columnas a `user`.

## Consultas en el servicio, sin repositorios por defecto

Drizzle ya da consultas tipadas, y un repositorio complica compartir una transacción. Solo se crea uno para consultas
complejas o reutilizadas. Descartado: un repositorio por módulo para poder cambiar de base de datos.

## Código organizado por funcionalidad

Lo que cambia junto vive junto, y una funcionalidad no importa de otra. Descartado: organizar por tipo de archivo, que
dispersa cada cambio.

## Una sola migración hasta tener datos reales

La migración inicial se regenera al cambiar el esquema, porque la plantilla no tiene datos que conservar. Antes del
primer despliegue con datos reales hay que pasar a migraciones incrementales.
