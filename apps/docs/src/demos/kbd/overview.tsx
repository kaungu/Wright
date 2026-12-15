import { Kbd, KbdGroup } from "@/components/ui/kbd"

export default function KbdOverview() {
  return (
    <div className="flex flex-col items-center gap-4 text-paragraph-sm text-muted-foreground">
      <p className="m-0">
        Press{" "}
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>{" "}
        to search, or <Kbd>/</Kbd> from anywhere.
      </p>
    </div>
  )
}
