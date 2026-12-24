import { Card, CardDescription, CardHeader } from "@/components/ui/card"
import { ChecksScene, IntentScene, NamesScene, SpacingScene, StatesScene } from "~/components/landing/bento-scenes"
import { Reveal } from "~/lib/motion"
import { cn } from "@/lib/utils"

const cards = [
  {
    title: "One part, one name",
    text: "Card.Title in Figma is CardTitle in React. Pick a layer and you know what to type.",
    Scene: NamesScene,
    wide: true,
  },
  {
    title: "Every state, side by side",
    text: "Focus, error, loading and disabled sit next to the default, so nobody has to guess.",
    Scene: StatesScene,
  },
  {
    title: "Everything lands on a 4",
    text: "Sizes and gaps go up in fours, so a design measures the same in the browser.",
    Scene: SpacingScene,
  },
  {
    title: "Say what it means",
    text: "Pick success, warning or danger. Wright picks the text, border and background.",
    Scene: IntentScene,
  },
  {
    title: "No surprises",
    text: "Every change is compared with the last version, in light and dark, before it ships.",
    Scene: ChecksScene,
  },
]

/** Five cards that show how Figma and code stay the same, drawn like a Figma canvas: dots, frames and measurements. */
export function Bento() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {cards.map(({ title, text, Scene, wide }, i) => (
        <li key={title} className={cn(wide && "sm:col-span-2")}>
          <Reveal amount={0.2} delay={i < 2 ? i * 0.1 : (i - 2) * 0.1} className="h-full">
            <Card className="h-full pt-0">
              <div className="site-dots relative flex h-80 items-center justify-center overflow-hidden border-b border-border">
                <Scene />
              </div>
              <CardHeader className="gap-2">
                <h3 className="text-heading-xs">{title}</h3>
                <CardDescription className={cn("text-paragraph-md text-pretty", wide && "max-w-120")}>{text}</CardDescription>
              </CardHeader>
            </Card>
          </Reveal>
        </li>
      ))}
    </ul>
  )
}
