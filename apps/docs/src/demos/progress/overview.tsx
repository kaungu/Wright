import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"

export default function ProgressOverview() {
  return (
    <Progress value={64} className="w-full max-w-sm">
      <ProgressLabel>Uploading statements</ProgressLabel>
      <ProgressValue />
    </Progress>
  )
}
