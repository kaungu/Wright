// Wright Spinner: the Spinner from the Figma kit (Progress indicators page, component 123:4).
// Same API as shadcn's Spinner. Figma draws lucide loader-circle at 16px in content-secondary,
// so on its own the spinner is muted-foreground. Inside a Wright Button it takes the label's
// colour and the button's icon size (12, 16, 20 or 24), as the Button's loading state does in Figma.
import { LoaderCircleIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <LoaderCircleIcon
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin text-muted-foreground", className)}
      {...props}
    />
  )
}

export { Spinner }
