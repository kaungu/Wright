import {
  AccessibilityIcon,
  CodeIcon,
  EyeIcon,
  HeartHandshakeIcon,
  LayersIcon,
  ListChecksIcon,
  MoonStarIcon,
  PackageCheckIcon,
  PaletteIcon,
  TrafficConeIcon,
} from "lucide-react"

import { Reveal } from "~/lib/motion"
import { cn } from "@/lib/utils"

const features = [
  { icon: AccessibilityIcon, title: "Works for everyone", text: "Keyboard, focus and screen readers are handled by Base UI, so you start from a good place." },
  { icon: MoonStarIcon, title: "Light and dark", text: "Both are designed in Figma, colour by colour. Dark isn't light turned upside down." },
  { icon: PaletteIcon, title: "Six brand colours", text: "Set one attribute and the buttons follow, from the glow to the pressed state." },
  { icon: TrafficConeIcon, title: "Colours that mean something", text: "Say it's a success, a warning or a danger. Wright picks the right colour." },
  { icon: ListChecksIcon, title: "Every state is drawn", text: "Hover, focus, loading, error and disabled are designed, not left to chance." },
  { icon: CodeIcon, title: "Names you know", text: "The parts are called what shadcn/ui calls them, so its examples still work." },
  { icon: PackageCheckIcon, title: "The code is yours", text: "Components are copied into your project. Change them, keep them, ship them." },
  { icon: EyeIcon, title: "Checked on every change", text: "Each part is compared with its last version, in light and in dark, before it ships." },
  { icon: HeartHandshakeIcon, title: "Free and open source", text: "MIT licence, for personal and paid work. Ask, report or add something on GitHub." },
]

/** The dark band: nine things that come with Wright, in a grid with crossing dotted lines. */
export function Inside() {
  return (
    <div className="site-band dark relative left-1/2 w-[calc(100vw-1.5rem)] -translate-x-1/2 overflow-hidden rounded-[2rem] px-5 py-16 text-foreground sm:px-10 lg:py-24 xl:w-[calc(100vw-3.75rem)]">
      <div className="mx-auto max-w-280">
        <Reveal className="flex flex-col items-center text-center">
          <span className="inline-flex h-8 items-center gap-2 rounded-[0.625rem] bg-white/5 pr-3 pl-2.5 text-label-sm shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08),inset_0_1px_0_rgb(255_255_255/0.08)]">
            <LayersIcon className="size-4 text-content-brand" />
            What's inside
          </span>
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
                <span className="flex h-9 w-12 items-center justify-center rounded-[0.625rem] bg-white/6 text-foreground shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06),inset_0_1px_0_rgb(255_255_255/0.12),0_4px_8px_rgb(0_0_0/0.3)]">
                  <Icon className="size-4.5" />
                </span>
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
