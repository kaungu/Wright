import Link from "next/link"
import { BotIcon, BoxIcon, SwatchBookIcon } from "lucide-react"

import { FeaturedIcon } from "@/components/ui/featured-icon"
import { FigmaLogo } from "~/components/site/nav-icons"
import { links } from "~/lib/links"

/** The four things Wright is made of, each linking to where it lives. */
export function Pillars({ components, tokens }: { components: number; tokens: number }) {
  const pillars = [
    { title: `${components} components`, text: "React on Base UI. You own the code.", href: "/components/button/", icon: BoxIcon, intent: "brand", variant: "solid" as const },
    { title: "The Figma kit", text: "The same parts, for designers.", href: links.figma, icon: FigmaLogo, intent: "neutral", variant: "outline" as const },
    { title: `${tokens.toLocaleString("en-US")} variables`, text: "From Figma to CSS and Tailwind.", href: "/foundations/colour/", icon: SwatchBookIcon, intent: "neutral", variant: "outline" as const },
    { title: "AI rules", text: "So your AI tool builds with Wright.", href: "#ai", icon: BotIcon, intent: "neutral", variant: "outline" as const },
  ]

  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
      {pillars.map(({ title, text, href, icon: Icon, intent, variant }, i) => (
        <li
          key={title}
          className={[
            "border-border",
            i > 0 && "max-sm:border-t",
            i % 2 === 1 && "sm:border-l",
            i === 2 && "lg:border-l",
            i > 1 && "sm:max-lg:border-t",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <Link
            href={href}
            {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
            className="flex h-full flex-col items-center gap-4 px-6 py-10 text-center outline-none transition-colors hover:bg-background-secondary focus-visible:ring-3 focus-visible:ring-border-focus-ring focus-visible:ring-inset"
          >
            <FeaturedIcon data-intent={intent} variant={variant} size="sm">
              <Icon />
            </FeaturedIcon>
            <span className="flex flex-col gap-1">
              <span className="text-label-sm">{title}</span>
              <span className="text-paragraph-sm text-muted-foreground">{text}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
