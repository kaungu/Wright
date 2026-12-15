import { ArrowUpRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function ButtonAsLink() {
  return (
    // render swaps the element; nativeButton={false} tells Base UI it isn't a <button>.
    <Button variant="outline" nativeButton={false} render={<a href="https://github.com/kaungu/Wright" />}>
      View on GitHub
      <ArrowUpRightIcon />
    </Button>
  )
}
