# Arquitectura

Este documento es el mapa del proyecto: qué piezas hay y qué afecta a más de una. Lo propio de una sola aplicación está
en su `ARCHITECTURE.md`. No repite versiones, valores de configuración ni un inventario de archivos, que se consultan en
su origen.

Máximo: dos páginas. Un dato solo entra si no se deduce del código, si ignorarlo causaría un error y si seguirá siendo
cierto cuando cambie la implementación.

## Mapa

```text
Navegador ──► apps/app (React) ──HTTP──► apps/api (NestJS) ──► PostgreSQL
                    │                        │
                    ├── packages/ui          ├── packages/database
                    └───── packages/contracts ─────┘
```

| Pieza                | Responsabilidad                                                       |
| -------------------- | --------------------------------------------------------------------- |
| `apps/api`           | Reglas de negocio, autenticación y acceso a los datos.                |
| `apps/app`           | Interfaz. Solo conoce la API por HTTP y por los contratos.            |
| `packages/contracts` | Esquemas Zod de peticiones, respuestas y errores. Es la única fuente. |
| `packages/database`  | Tablas, migraciones y cliente. No conoce la API ni lee su entorno.    |
| `packages/ui`        | Componentes base de shadcn/ui, sin conocimiento del dominio.          |

Dentro de cada aplicación, el código se agrupa por funcionalidad: `apps/api/src/modules/` y `apps/app/src/features/`.

## Dónde va cada cosa

| Voy a crear…                               | Va en                                    |
| ------------------------------------------ | ---------------------------------------- |
| Un esquema de petición o respuesta         | `packages/contracts/src/<name>.ts`       |
| Una tabla                                  | `packages/database/src/schema/<name>.ts` |
| Una funcionalidad de la API                | `apps/api/src/modules/<name>/`           |
| Una pantalla o funcionalidad del frontend  | `apps/app/src/features/<name>/`          |
| Una pieza que usan dos módulos de la API   | `apps/api/src/common/<tipo>/`            |
| Un componente que usan dos funcionalidades | `apps/app/src/components/`               |
| Un componente base de shadcn/ui            | `packages/ui`, con su CLI                |
| Una variable de entorno de la API          | `apps/api/src/config/<name>.config.ts`   |

La estructura interna de un [módulo](../apps/api/ARCHITECTURE.md#estructura-de-un-módulo) y de una
[funcionalidad](../apps/app/ARCHITECTURE.md#estructura-de-una-funcionalidad) está en cada aplicación.

## Límites

- Una aplicación depende de paquetes, nunca de otra aplicación.
- La forma de una petición o respuesta se define en `contracts` y no se vuelve a declarar en ningún lado.
- Los paquetes no importan de las aplicaciones.

Los límites internos y el recorrido de una petición están en la arquitectura de la [API](../apps/api/ARCHITECTURE.md) y
del [frontend](../apps/app/ARCHITECTURE.md).

## Lo que no es evidente

- **El frontend y la API deben compartir sitio.** Funcionan bajo el mismo origen o en subdominios del mismo dominio. En
  dominios no relacionados, el navegador no envía la cookie de sesión.
- **`/v1/auth/*` no sigue el formato de error del resto de la API.** Son rutas de Better Auth, con sus propios errores.
- **Las tablas de autenticación pertenecen a Better Auth.** Los datos propios del usuario van en otras tablas,
  relacionadas por su `id`.
- **`contracts` y `database` no se compilan.** Node.js ejecuta su TypeScript directamente, y por eso sus imports
  relativos terminan en `.ts`.

## Riesgos y pendientes

| Pendiente                                              | Cuándo hay que resolverlo                  |
| ------------------------------------------------------ | ------------------------------------------ |
| La única migración se regenera al cambiar el esquema.  | Antes de desplegar con datos reales.       |
| El límite de peticiones guarda contadores en memoria.  | Antes de usar varias instancias de la API. |
| El despliegue no está definido.                        | Al elegir dónde se publica.                |
| No se verifica el correo ni se recupera la contraseña. | Antes de abrir el registro a usuarios.     |
| No hay pruebas de extremo a extremo.                   | Al definir el despliegue.                  |

Al definir el despliegue, prueba el inicio de sesión con los dominios reales: ninguna prueba automática lo cubre.

## Dónde está lo demás

- **Instalación, variables y comandos:** [configuración](./guias/configuracion.md) y [comandos](./guias/comandos.md).
- **Reglas y guías de cada aplicación:** `AGENTS.md` de la [API](../apps/api/AGENTS.md) y del
  [frontend](../apps/app/AGENTS.md).
- **Por qué se eligió cada opción:** [decisiones](./decisiones.md).
- **Versiones:** el `package.json` de cada workspace.
- **Rutas de la API:** `/v1/docs`, en desarrollo.
