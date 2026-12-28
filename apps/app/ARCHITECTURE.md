# Arquitectura del frontend

Qué piezas tiene el frontend, qué límites no se cruzan y qué no resulta evidente al leer el código. Lo que comparte con
la API está en la [arquitectura general](../../docs/arquitectura.md).

Máximo: dos páginas. No incluye versiones, valores de configuración ni un inventario de archivos.

## Mapa

```text
app/  ──►  features/  ──►  compartido (components/, hooks/, lib/ y paquetes del monorepo)
```

| Carpeta           | Responsabilidad                                                          |
| ----------------- | ------------------------------------------------------------------------ |
| `src/app/`        | Ensambla la aplicación: router, proveedores y páginas globales.          |
| `src/features/`   | Una carpeta por funcionalidad, con todo lo que solo ella usa.            |
| `src/components/` | Componentes propios que usan varias funcionalidades.                     |
| `src/lib/`        | Clientes de la API, de autenticación y de consultas, y otras utilidades. |

`features/panel` no es una funcionalidad de negocio: es el contenedor de las pantallas privadas, con la guarda de
sesión, la barra lateral y la cabecera.

## Estructura de una funcionalidad

```text
src/features/<name>/
├── routes.tsx      ruta, título y carga diferida
├── pages/          conectan la ruta con los datos y componen la pantalla
├── layouts/        solo si la funcionalidad no usa el del panel
├── components/     piezas de interfaz, en subcarpetas cuando hagan falta: forms/, dialogs/, lists/…
├── hooks/          consultas, mutaciones y filtros de la URL
├── api/            una petición por archivo, sin React
└── schemas/        validación de los formularios
```

- Una carpeta se crea con su primer archivo.
- Los componentes compartidos van directamente en `src/components/`, sin subcarpeta `common/`.
- Un hook compartido va en `src/hooks/`, que se crea con el primero.
- Cada prueba va junto a su archivo. `src/test/` solo contiene utilidades para las pruebas.

## Límites

- Las dependencias van en un solo sentido, el del mapa. Lo compartido no importa de las funcionalidades.
- Una funcionalidad no importa de otra. Lo que comparten sube a `components/`, `hooks/` o `lib/`.
- Solo `app/router.tsx` conoce todas las funcionalidades: monta las privadas dentro del panel.
- Los componentes no hacen peticiones: llaman a un hook o a una función de `api/`.
- Las funciones de `api/` no usan hooks de React ni la librería de consultas. Validan con el contrato las respuestas de
  la API.

Ninguna regla de lint comprueba estos límites: se vigilan en la revisión.

## Dónde vive cada estado

| Estado                        | Lugar                                  |
| ----------------------------- | -------------------------------------- |
| Datos del servidor            | Caché de TanStack Query                |
| Filtros, orden y paginación   | URL                                    |
| Valores de un formulario      | React Hook Form, dentro del formulario |
| Sesión                        | Cliente de Better Auth                 |
| Estado puntual de la interfaz | El propio componente                   |

## Recorrido de los datos

1. La página llama a un hook de consulta.
2. El hook llama a una función de `api/`, que hace la petición e interpreta sus errores.
3. La página decide qué mostrar y pasa los datos a sus componentes.

Las peticiones de autenticación usan el cliente de Better Auth en lugar de `lib/api-client.ts`, porque esas rutas tienen
su propio formato de error.

## Lo que no es evidente

- **Las páginas de acceso no navegan al terminar.** Redirige `AuthLayout` cuando la sesión ya existe; si navegaran
  ellas, el panel leería una sesión sin refrescar y devolvería al usuario al acceso.
- **Un fallo de red no cierra la sesión.** El panel muestra un aviso y solo redirige cuando sabe que no hay sesión.
- **Una sesión caducada se detecta en las peticiones que pasan por TanStack Query.** Ante `SESSION_REQUIRED`, el cliente
  de consultas vuelve a comprobar la sesión y el panel redirige.
- **Cada usuario tiene su propia caché de consultas.** La crea el panel y se descarta al salir de él o al cambiar de
  usuario, así que `useQuery` y `useMutation` solo funcionan dentro del panel.
- **Solo se reintentan los fallos de red y los `5xx`.** Un `4xx` no cambia al repetirlo.
- **El registro no dice si un correo ya existe.** El mensaje es genérico a propósito, para no revelar qué cuentas hay.
- **En desarrollo, la API se usa a través del proxy de Vite,** de modo que el navegador solo ve un origen. En producción
  debe hacerlo un proxy inverso, salvo que se defina `VITE_API_URL`.
