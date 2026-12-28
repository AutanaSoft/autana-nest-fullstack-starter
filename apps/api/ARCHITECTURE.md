# Arquitectura de la API

Qué piezas tiene la API, qué límites no se cruzan y qué no resulta evidente al leer el código. Lo que comparte con el
frontend está en la [arquitectura general](../../docs/arquitectura.md).

Máximo: dos páginas. No incluye versiones, valores de configuración ni un inventario de archivos.

## Mapa

| Carpeta         | Responsabilidad                                                           |
| --------------- | ------------------------------------------------------------------------- |
| `src/modules/`  | Un módulo por funcionalidad. `auth` y `health` son la base.               |
| `src/common/`   | Piezas transversales, en una carpeta por tipo.                            |
| `src/config/`   | Una configuración por dominio, validada al arrancar.                      |
| `src/database/` | Registro del cliente de Drizzle. Las tablas viven en `packages/database`. |
| `test/`         | Pruebas de integración.                                                   |

`app.module.ts` y `app.setup.ts` ensamblan la aplicación. El segundo está separado de `main.ts` para que las pruebas
arranquen la misma configuración que producción.

## Estructura de un módulo

```text
src/modules/<name>/
├── <name>.module.ts        declara las piezas y registra los middlewares del módulo
├── <name>.controller.ts    rutas HTTP
├── services/               reglas y consultas, un servicio por concepto
├── repositories/           solo consultas complejas o que reutilizan varios servicios
├── mappers/                adaptan una fila de la base al tipo del contrato
└── <tipo>/                 piezas de Nest propias: guards/, pipes/, decorators/, hooks/, indicators/…
```

- En la raíz solo van el módulo y el controlador. La excepción es `auth/auth.ts`, que configura Better Auth.
- Una carpeta se crea con su primer archivo. Un módulo sin servicios no lleva `services/`.
- `src/common/` usa los mismos nombres de carpeta. Una pieza sube allí cuando la necesita un segundo módulo.
- Una prueba unitaria va junto a su archivo, y las de integración, en `test/<name>/`.

## Límites

- El controlador traduce HTTP y coordina servicios. El servicio contiene las reglas y las consultas, y no conoce HTTP
  más allá de las excepciones de Nest.
- Un módulo no importa de otro, salvo de `auth`. Lo que comparten dos módulos sube a `common/`, que nunca importa de los
  módulos.
- Las consultas viven en el servicio. Solo pasan a un repositorio si son complejas o las reutilizan varios servicios.
- Toda ruta exige sesión, salvo que se marque con `@AllowAnonymous()`.
- Toda consulta de datos de un usuario se limita a su cuenta. Un recurso ajeno responde `404`, para no revelar que
  existe.
- Toda ruta declara el esquema de su respuesta. Sin él, el cuerpo sale sin filtrar y puede exponer datos internos.

## Recorrido de una petición

1. Los middlewares globales identifican y registran la petición, y aplican las cabeceras, CORS y CSRF. Su orden importa
   y está explicado en `app.setup.ts`.
2. Los guards comprueban el límite de peticiones y la sesión. Van antes que la validación: una petición inválida y sin
   sesión responde `401`.
3. La entrada se valida con el contrato y el controlador llama al servicio.
4. La respuesta se filtra con el contrato. Los errores salen con el formato de `errorResponseSchema` y un `code`
   estable.

### Excepciones

- **`/v1/auth/*`:** Better Auth atiende estas rutas después del paso 1. No pasan por los guards, la validación, el
  filtrado ni el formato de error de la API. Tienen su propio límite de intentos y sus propios errores.
- **`/v1/health`:** con un indicador caído responde `503` con el detalle de Terminus, no con el formato de error, para
  que el cliente sepa qué falla.

## Lo que no es evidente

- **La IP del cliente depende del proxy.** Configurar mal `TRUST_PROXY` o `CLIENT_IP_HEADER` permite falsificarla o hace
  que todos los usuarios compartan el mismo límite. Las condiciones están en la
  [guía de configuración](../../docs/guias/configuracion.md#producción).
- **Hay protecciones que solo se activan con `NODE_ENV=production`,** entre ellas el límite de peticiones, la CSP y las
  cookies `Secure`. La documentación de la API solo se publica con `NODE_ENV=development`.
- **La protección CSRF deja pasar las peticiones sin `Origin` ni `Sec-Fetch-Site`,** porque asume que no vienen de un
  navegador.
- **Las reglas del nombre y el correo se aplican en hooks de base de datos,** no en una ruta, porque Better Auth permite
  crear y modificar usuarios por varias.
- **No hay forma de crear el primer administrador.** El rol se asigna con SQL directo.
- **SWC compila sin comprobar tipos.** Que `npm run build` termine no significa que los tipos sean correctos: lo
  comprueba `npm run typecheck`.
