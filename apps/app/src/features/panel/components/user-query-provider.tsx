import { QueryClientProvider } from "@tanstack/react-query"
import { useState } from "react"

import { createQueryClient } from "@/lib/query-client"

// La caché se crea y se descarta con el componente: con `key={user.id}`, ningún usuario ve los datos de otro.
export function UserQueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(createQueryClient)
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}
