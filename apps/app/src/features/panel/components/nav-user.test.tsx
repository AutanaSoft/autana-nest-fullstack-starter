import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { SidebarProvider } from "@autana/ui/components/sidebar"
import { http, HttpResponse } from "msw"
import { createMemoryRouter, RouterProvider } from "react-router"
import { afterEach, describe, expect, it, vi } from "vitest"

import { stubMatchMedia } from "@/test/match-media"
import { server } from "@/test/server"

import { NavUser } from "./nav-user"

afterEach(() => vi.unstubAllGlobals())

function renderNavUser(name = "Ana Ruiz") {
  stubMatchMedia()
  const router = createMemoryRouter(
    [
      {
        path: "/account",
        element: (
          <SidebarProvider>
            <NavUser user={{ name, email: "ana@mail.com" }} />
          </SidebarProvider>
        ),
      },
      { path: "/auth/sign-in", element: <p>Pantalla de acceso</p> },
    ],
    { initialEntries: ["/account"] }
  )
  const queryClient = new QueryClient()
  queryClient.setQueryData(["products"], ["dato del usuario"])
  render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
  return { queryClient, router, user: userEvent.setup() }
}

describe("NavUser", () => {
  it.each([
    ["Ana Ruiz", "AR"],
    ["Ana", "A"],
    ["María José Pérez Gómez", "MJ"],
  ])("muestra las iniciales de %s", (name, initials) => {
    renderNavUser(name)

    expect(screen.getByText(initials)).toBeInTheDocument()
  })

  it("muestra el nombre y el correo del usuario", () => {
    renderNavUser()

    expect(screen.getByText("Ana Ruiz")).toBeInTheDocument()
    expect(screen.getByText("ana@mail.com")).toBeInTheDocument()
  })

  it("el menú enlaza con la cuenta", async () => {
    const { user } = renderNavUser()

    await user.click(screen.getByRole("button", { name: /Ana Ruiz/ }))

    expect(await screen.findByRole("menuitem", { name: "Cuenta" })).toHaveAttribute("href", "/account")
  })

  it("cerrar sesión llama a la API, lleva a la pantalla de acceso y vacía la caché", async () => {
    let signedOut = false
    server.use(
      http.post("*/v1/auth/sign-out", () => {
        signedOut = true
        return HttpResponse.json({ success: true })
      })
    )
    const { queryClient, router, user } = renderNavUser()

    await user.click(screen.getByRole("button", { name: /Ana Ruiz/ }))
    await user.click(await screen.findByRole("menuitem", { name: "Cerrar sesión" }))

    expect(await screen.findByText("Pantalla de acceso")).toBeInTheDocument()
    expect(signedOut).toBe(true)
    await waitFor(() => expect(router.state.location.pathname).toBe("/auth/sign-in"))
    await waitFor(() => expect(queryClient.getQueryData(["products"])).toBeUndefined())
  })

  it.each([
    ["la API responde con un error", () => HttpResponse.json({}, { status: 500 })],
    ["falla la red", () => HttpResponse.error()],
  ])("si %s al cerrar sesión, avisa y conserva la pantalla y la caché", async (_case, respond) => {
    server.use(http.post("*/v1/auth/sign-out", respond))
    const { queryClient, router, user } = renderNavUser()

    await user.click(screen.getByRole("button", { name: /Ana Ruiz/ }))
    await user.click(await screen.findByRole("menuitem", { name: "Cerrar sesión" }))

    expect(await screen.findByRole("alert")).toHaveTextContent("No se pudo cerrar la sesión. Inténtalo de nuevo.")
    expect(router.state.location.pathname).toBe("/account")
    expect(queryClient.getQueryData(["products"])).toBeDefined()
  })
})
