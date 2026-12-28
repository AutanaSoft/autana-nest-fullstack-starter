import type { HealthIndicator } from "@autana/contracts/health"
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@autana/ui/components/card"

import { indicatorLabels, indicatorStatusLabels } from "./health-labels"
import { StatusIcon } from "./status-icon"

type IndicatorCardProps = {
  name: string
  indicator: HealthIndicator
}

export function IndicatorCard({ name, indicator }: IndicatorCardProps) {
  const label = indicatorLabels[name] ?? name

  return (
    <Card className="@container/card" role="group" aria-label={label}>
      <CardHeader>
        <CardDescription>{label}</CardDescription>
        <CardTitle className="text-2xl font-semibold">{indicatorStatusLabels[indicator.status]}</CardTitle>
        <CardAction>
          <StatusIcon healthy={indicator.status === "up"} />
        </CardAction>
      </CardHeader>
      <CardFooter className="flex-1 flex-col items-start gap-1 text-sm text-muted-foreground">
        {/* `message` es técnico y viene en inglés: la causa se consulta en los registros de la API. */}
        {indicator.status === "down" && <p className="text-destructive">Revisa los registros de la API.</p>}
        {indicator.responseTime !== undefined && <p>Respuesta en {indicator.responseTime} ms</p>}
      </CardFooter>
    </Card>
  )
}
