import {
  AccessibilityIcon,
  CodeIcon,
  HeartHandshakeIcon,
  HistoryIcon,
  LayersIcon,
  MoonStarIcon,
  PackageCheckIcon,
  PaletteIcon,
  SignpostIcon,
  TypeIcon,
} from "lucide-react"

import { FeaturedIcon } from "@/components/ui/featured-icon"
import { Chip } from "~/components/landing/section"
import { Reveal } from "~/lib/motion"
import { cn } from "@/lib/utils"

const features = [
  { icon: AccessibilityIcon, title: "Works for everyone", text: "Keyboard, focus and screen readers are handled by Base UI, so you start from a good place." },
  { icon: MoonStarIcon, title: "Light and dark", text: "Both are designed in Figma, colour by colour. Dark isn't light turned upside down." },
  { icon: PaletteIcon, title: "Six brand colours", text: "Set one attribute and the buttons follow, from the glow to the pressed state." },
  { icon: SignpostIcon, title: "Advice on every page", text: "When to use a component, what to use instead, and what to avoid." },
  { icon: TypeIcon, title: "Text that matches", text: "Every text style in Figma is one class in code, with the same name and size." },
  { icon: CodeIcon, title: "Names you know", text: "The parts are called what shadcn/ui calls them, so its examples still work." },
  { icon: PackageCheckIcon, title: "The code is yours", text: "Components are copied into your project. Change them, keep them, ship them." },
  { icon: HistoryIcon, title: "Updates you can follow", text: "Every change is written down, with a link to the work behind it." },
  { icon: HeartHandshakeIcon, title: "Free and open source", text: "MIT licence, for personal and paid work. Ask, report or add something on GitHub." },
]

/** The dark band: nine things that come with Wright, in a grid with crossing dotted lines. */
export function Inside() {
  return (
    <div className="site-band dark relative left-1/2 w-[calc(100vw-1.5rem)] -translate-x-1/2 overflow-hidden rounded-[2rem] px-5 py-16 text-foreground sm:px-10 lg:py-24 xl:w-[calc(100vw-3.75rem)]">
      <div className="mx-auto max-w-280">
        <Reveal className="flex flex-col items-center text-center">
          <Chip icon={<LayersIcon />}>
            What's inside
          </Chip>
          <h2 className="mt-6 max-w-180 text-heading-lg text-balance sm:text-heading-2xl">The parts that usually get left for later</h2>
          <p className="mt-4 max-w-140 text-paragraph-md text-balance text-muted-foreground sm:text-paragraph-lg">
            They come with every component, in Figma and in code.
          </p>
        </Reveal>
        <ul className="mt-12 grid sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className={cn(
                "border-dashed border-white/10 max-sm:border-t",
                i > 1 && "sm:max-lg:border-t",
                i % 2 === 1 && "sm:max-lg:border-l",
                i > 2 && "lg:border-t",
                i % 3 > 0 && "lg:border-l"
              )}
            >
              <Reveal delay={(i % 3) * 0.08} className="flex flex-col gap-5 px-2 py-8 sm:px-8 lg:py-10">
                <FeaturedIcon variant="outline">
                  <Icon />
                </FeaturedIcon>
                <span className="flex flex-col gap-2">
                  <h3 className="text-label-lg">{title}</h3>
                  <p className="text-paragraph-md text-pretty text-muted-foreground">{text}</p>
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
