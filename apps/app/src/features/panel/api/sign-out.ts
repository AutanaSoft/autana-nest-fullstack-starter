import { authClient } from "@/lib/auth-client"

export async function signOut() {
  // El cliente devuelve los errores de la API, pero lanza una excepción cuando falla la red.
  const result = await authClient.signOut().catch(() => null)
  if (!result || result.error) throw new Error("No se pudo cerrar la sesión. Inténtalo de nuevo.")
}
