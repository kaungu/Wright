import { SparklesIcon } from "lucide-react"

import { FeaturedIcon } from "@/components/ui/featured-icon"

export default function FeaturedIconOverview() {
  return (
    <div className="flex max-w-sm items-start gap-4">
      <FeaturedIcon data-intent="brand" variant="solid" size="md">
        <SparklesIcon />
      </FeaturedIcon>
      <div className="flex flex-col gap-1">
        <span className="text-label-md">Smart categories</span>
        <span className="text-paragraph-sm text-muted-foreground">Transactions sort themselves into budgets as they arrive.</span>
      </div>
    </div>
  )
}
