// shadcn/ui Spinner, Base UI build: an untouched copy of upstream.
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026)
//   apps/v4/registry/bases/base/ui/spinner.tsx, with the lucide icon written in
//   (Loader2Icon), as shadcn's build does for the lucide icon library.
// Not installable. Wright installs registry/wright/spinner instead; this copy is what the weekly
// upstream check compares against. Don't edit it except to take a newer upstream version.
import { Loader2Icon } from "lucide-react"

import { cn } from "@/lib/utils"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <Loader2Icon
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  )
}

export { Spinner }
