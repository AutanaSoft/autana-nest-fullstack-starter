import { http, HttpResponse } from "msw"
import { describe, expect, it } from "vitest"

import { server } from "@/test/server"

import { signOut } from "./sign-out"

const message = "No se pudo cerrar la sesión. Inténtalo de nuevo."

describe("signOut", () => {
  it("resuelve cuando la API cierra la sesión", async () => {
    server.use(http.post("*/v1/auth/sign-out", () => HttpResponse.json({ success: true })))

    await expect(signOut()).resolves.toBeUndefined()
  })

  it("lanza cuando la API responde con un error", async () => {
    server.use(http.post("*/v1/auth/sign-out", () => HttpResponse.json({}, { status: 500 })))

    await expect(signOut()).rejects.toThrow(message)
  })

  it("lanza el mismo mensaje si falla la red", async () => {
    server.use(http.post("*/v1/auth/sign-out", () => HttpResponse.error()))

    await expect(signOut()).rejects.toThrow(message)
  })
})
