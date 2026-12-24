import { cn } from "@/lib/utils"
import { AskScene, ChecksScene, KeyboardScene, NamesScene, StatesScene, ThemeScene, TokenScene } from "~/components/landing/bento-scenes"

type Tone = "blue" | "yellow" | "green" | "pink"

/**
 * A card with a drawing on top: a white tray, a band of colour that fades into it, and the drawing made from
 * Wright's own parts. After the cards on Ebureau's home page.
 */
function BentoCard({
  tone,
  title,
  text,
  small,
  className,
  children,
}: {
  tone: Tone
  title: string
  text: string
  small?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <li className={cn("site-card flex flex-col rounded-[2rem] p-2.5", className)}>
      {/* A picture of the parts, so it takes no focus and assistive tech reads the words below instead. */}
      <div
        inert
        data-tone={tone}
        className={cn("site-band flex items-center justify-center overflow-hidden rounded-3xl p-5", small ? "h-72" : "h-88 sm:h-100")}
      >
        {children}
      </div>
      <div className={cn("flex flex-col px-5 pb-8 sm:px-8", small ? "gap-2 pt-5" : "items-center gap-3 pt-7 text-center")}>
        <h3 className={small ? "text-heading-xs" : "text-heading-sm sm:text-heading-md"}>{title}</h3>
        <p className={cn("text-pretty text-muted-foreground", small ? "text-paragraph-md" : "max-w-120 text-paragraph-md sm:text-paragraph-lg")}>
          {text}
        </p>
      </div>
    </li>
  )
}

export function Bento() {
  return (
    <ul className="grid gap-6 md:grid-cols-6 lg:gap-8">
      <BentoCard
        tone="blue"
        className="md:col-span-3"
        title="One name, everywhere"
        text="A Button is a Button in Figma, in React, in your tokens and in the rules your AI tool reads."
      >
        <NamesScene />
      </BentoCard>
      <BentoCard
        tone="yellow"
        className="md:col-span-3"
        title="Change it once"
        text="Pick a colour in Figma. The variable, the CSS and every button that uses it follow."
      >
        <TokenScene />
      </BentoCard>
      <BentoCard
        tone="green"
        className="md:col-span-3"
        title="Ask in your own words"
        text="Tell your AI tool what you need. It builds with Wright's parts instead of making up its own."
      >
        <AskScene />
      </BentoCard>
      <BentoCard
        tone="pink"
        className="md:col-span-3"
        title="Every state, already drawn"
        text="Loading, done, focus and error come with each component, so nobody forgets them."
      >
        <StatesScene />
      </BentoCard>
      <BentoCard
        small
        tone="yellow"
        className="md:col-span-2"
        title="Day and night"
        text="Light and dark are both designed in Figma, not guessed by a filter."
      >
        <ThemeScene />
      </BentoCard>
      <BentoCard
        small
        tone="blue"
        className="md:col-span-2"
        title="Hands on the keyboard"
        text="Tab, arrows, Enter and Escape work the way people expect."
      >
        <KeyboardScene />
      </BentoCard>
      <BentoCard
        small
        tone="green"
        className="md:col-span-2"
        title="Checked on every change"
        text="Each part is compared with its last version, in light and dark."
      >
        <ChecksScene />
      </BentoCard>
    </ul>
  )
}
