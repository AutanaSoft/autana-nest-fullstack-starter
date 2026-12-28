# Añadir componentes de shadcn/ui

Ejecuta el CLI desde la raíz apuntando a la aplicación:

```bash
npx shadcn@latest add button -c apps/app
```

```tsx
import { Button } from "@autana/ui/components/button"
```

Traduce los textos en inglés que traiga el componente, también los que solo leen los lectores de pantalla (`sr-only`,
`aria-label`, `title`).
