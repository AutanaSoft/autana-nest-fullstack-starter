import { useQuery } from "@tanstack/react-query"
import { act, render, screen } from "@testing-library/react"
import { cleanStores } from "nanostores"
import { createMemoryRouter, RouterProvider } from "react-router"
import { afterAll, afterEach, describe, expect, it, vi } from "vitest"

import { http, HttpResponse } from "msw"

import { authClient } from "@/lib/auth-client"
import { stubMatchMedia } from "@/test/match-media"
import { mockSession } from "@/test/mock-session"
import { server } from "@/test/server"

import { PanelLayout } from "./panel-layout"

const session = { session: { id: "s1", token: "t" }, user: { id: "u1", name: "Ana Ruiz", email: "ana@mail.com" } }

const otherSession = {
  session: { id: "s2", token: "t2" },
  user: { id: "u2", name: "Luis Paz", email: "luis@mail.com" },
}

afterEach(() => vi.unstubAllGlobals())
// `vi.resetModules()` crea otro cliente, y `setup.ts` libera ese en lugar del que usan las demás pruebas.
afterAll(() => cleanStores(authClient.$store.atoms.session))

// Cambia la sesión con la aplicación ya montada, como hace el cliente al volver a consultarla.
function changeSession(next: object | null) {
  server.use(http.get("*/v1/auth/get-session", () => HttpResponse.json(next)))
  act(() => authClient.$store.notify("$sessionSignal"))
}

// La primera consulta responde y las siguientes quedan pendientes: lo que se vea después sale de la caché.
function createPrivateData() {
  const queryFn = vi
    .fn<() => Promise<string>>()
    .mockResolvedValueOnce("Datos de Ana")
    .mockReturnValue(new Promise(() => {}))
  return function PrivateData() {
    const query = useQuery({ queryKey: ["private"], queryFn })
    return <p>{query.data ?? "Cargando datos"}</p>
  }
}

function renderAt(path: string, content = <p>Contenido del panel</p>) {
  const router = createMemoryRouter(
    [
      { path: "/account", Component: PanelLayout, children: [{ index: true, element: content }] },
      { path: "/auth/sign-in", element: <p>Pantalla de acceso</p> },
    ],
    { initialEntries: [path] }
  )
  render(<RouterProvider router={router} />)
  return router
}

describe("PanelLayout", () => {
  it("con sesión muestra el contenido y los datos del usuario", async () => {
    stubMatchMedia()
    await mockSession(session)

    const router = renderAt("/account")

    expect(await screen.findByText("Contenido del panel")).toBeInTheDocument()
    expect(screen.getByText("ana@mail.com")).toBeInTheDocument()
    expect(screen.getAllByRole("button", { name: "Mostrar u ocultar la barra lateral" })).not.toHaveLength(0)
    expect(router.state.location.pathname).toBe("/account")
  })

  it("si la sesión caduca, quien entra después no ve los datos del usuario anterior", async () => {
    stubMatchMedia()
    await mockSession(session)
    const PrivateData = createPrivateData()
    const router = renderAt("/account", <PrivateData />)
    expect(await screen.findByText("Datos de Ana")).toBeInTheDocument()

    changeSession(null)
    expect(await screen.findByText("Pantalla de acceso")).toBeInTheDocument()
    await mockSession(otherSession)
    await act(() => router.navigate("/account"))

    expect(await screen.findByText("luis@mail.com")).toBeInTheDocument()
    expect(screen.getByText("Cargando datos")).toBeInTheDocument()
  })

  it("si otro usuario entra desde otra pestaña, no ve los datos del anterior", async () => {
    stubMatchMedia()
    await mockSession(session)
    const PrivateData = createPrivateData()
    renderAt("/account", <PrivateData />)
    expect(await screen.findByText("Datos de Ana")).toBeInTheDocument()

    changeSession(otherSession)

    expect(await screen.findByText("luis@mail.com")).toBeInTheDocument()
    expect(screen.getByText("Cargando datos")).toBeInTheDocument()
  })

  it("mientras comprueba la sesión por primera vez muestra un indicador de carga", async () => {
    // El estado de carga solo existe antes de la primera respuesta: se necesita un cliente nuevo.
    vi.resetModules()
    server.use(http.get("*/v1/auth/get-session", () => new Promise(() => {})))
    const { PanelLayout: FreshPanelLayout } = await import("./panel-layout")
    const router = createMemoryRouter(
      [
        {
          path: "/account",
          Component: FreshPanelLayout,
          children: [{ index: true, element: <p>Contenido del panel</p> }],
        },
      ],
      { initialEntries: ["/account"] }
    )

    render(<RouterProvider router={router} />)

    // El indicador es el `Skeleton` de la interfaz; no tiene un rol accesible que consultar.
    expect(document.querySelector("[data-slot='skeleton']")).toBeInTheDocument()
    expect(screen.queryByText("Contenido del panel")).not.toBeInTheDocument()
  })

  it("sin sesión redirige a /auth/sign-in", async () => {
    await mockSession(null)

    const router = renderAt("/account")

    expect(await screen.findByText("Pantalla de acceso")).toBeInTheDocument()
    expect(router.state.location.pathname).toBe("/auth/sign-in")
  })

  it("un error del servidor al comprobar la sesión muestra un aviso y no redirige", async () => {
    await mockSession(HttpResponse.json({ code: "INTERNAL_ERROR" }, { status: 500 }))

    const router = renderAt("/account")

    expect(await screen.findByRole("alert")).toHaveTextContent("No pudimos comprobar tu sesión.")
    expect(router.state.location.pathname).toBe("/account")
  })
})
