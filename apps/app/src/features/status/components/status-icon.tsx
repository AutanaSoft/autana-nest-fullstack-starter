import { CircleCheckIcon, TriangleAlertIcon } from "lucide-react"

// Refuerza el estado que ya dice el texto de al lado: los iconos de Lucide se ocultan a los lectores de pantalla.
export function StatusIcon({ healthy }: { healthy: boolean }) {
  return healthy ? <CircleCheckIcon className="size-5" /> : <TriangleAlertIcon className="size-5 text-destructive" />
}
