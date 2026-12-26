// Wright Banner: the flat Banner from the Figma kit (Banners page, component set 2826:2734).
// shadcn has no banner; the kit's reference is AlignUI's.
// A strip across the full width of a page or section, for news and status that matter to everyone on it.
//
// Figma → code
//   Variant  solid · subtle · outline · white → variant
//   Layout   Centered · Left · Mobile         → layout="centered" · "left" · "mobile"
//            Centered and Left stack like Mobile below the sm breakpoint (640px) on their own.
//   Intent   (5. Intent mode)                 → data-intent="neutral" · "brand" · "success" · "warning" · "danger"
//            on the Banner or any parent. On white it colours only the icon.
//   Show action, Show close → put a Fancy button inside, or leave it out: variant="link" for the link,
//            variant="ghost" size="icon-sm" for the close. The Banner has no button of its own; it
//            styles these two (no side padding, always underlined, the banner's text colour).
//
// Put the parts straight inside the Banner, in this order: icon, BannerContent, link, close.
// The Banner has no role: add role="status" when it appears while someone is on the page, or
// role="alert" for Danger. A banner that is there from the start needs neither.
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Everything the flat and the Fancy banner share: sizes, spacing, the three layouts and how a button sits inside.
const bannerLayoutVariants = cva(
  [
    // Mobile, and every layout below sm: icon, text with the link under it, close.
    "group/banner relative grid min-h-11 w-full grid-cols-[auto_1fr_auto] items-start py-1 pr-1 pl-3 text-left",
    "*:[svg]:my-2.5 *:[svg]:mr-3 *:[svg]:size-4 *:[svg]:shrink-0",
    // The line at the edge sits inside, so it takes no space, as in Figma.
    "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit]",
    // The buttons. The focus ring is the button's text colour: the blue one can't be seen on a blue banner.
    "*:data-[slot=button]:focus-visible:ring-current",
    // Icons inside them too: on its own, a ghost button's icon is grey, which can't be seen on a solid banner.
    "*:data-[slot=button]:data-variant:[&_svg]:text-current",
    "*:data-[variant=link]:col-start-2 *:data-[variant=link]:mt-1 *:data-[variant=link]:mb-1 *:data-[variant=link]:justify-self-start *:data-[variant=link]:px-0 *:data-[variant=link]:underline",
    "*:data-[size^=icon]:col-start-3 *:data-[size^=icon]:row-span-2 *:data-[size^=icon]:row-start-1 *:data-[size^=icon]:ml-3",
    // On touch screens the 36 close button takes taps in a 44 area.
    "*:data-[size^=icon]:pointer-coarse:after:absolute *:data-[size^=icon]:pointer-coarse:after:-inset-1",
  ],
  {
    variants: {
      layout: {
        centered: [
          "sm:flex sm:items-center sm:justify-center sm:gap-3 sm:px-1",
          "sm:*:[svg]:m-0 sm:*:data-[variant=link]:m-0",
          // An empty block as wide as the close button, so the text stays in the middle of the banner.
          "sm:has-[>[data-size^=icon]]:before:mr-auto sm:has-[>[data-size^=icon]]:before:size-9 sm:*:data-[size^=icon]:ml-auto",
        ],
        left: [
          "sm:flex sm:items-center sm:gap-3",
          "sm:*:[svg]:m-0 sm:*:data-[size^=icon]:ml-0 sm:*:data-[slot=banner-content]:flex-1 sm:*:data-[variant=link]:my-0 sm:*:data-[variant=link]:mr-2",
        ],
        mobile: "",
      },
    },
    defaultVariants: {
      layout: "centered",
    },
  }
)

const bannerVariants = cva("", {
  variants: {
    variant: {
      solid:
        "bg-intent-solid text-intent-solid-foreground *:data-[slot=button]:text-current *:data-[variant=ghost]:hover:bg-current/10 *:data-[variant=ghost]:active:bg-current/10",
      subtle:
        "bg-intent-subtle text-intent-subtle-foreground after:border-b after:border-intent-border *:data-[slot=button]:text-current",
      outline:
        "bg-card text-intent-subtle-foreground after:border-b after:border-border *:data-[slot=button]:text-current",
      white:
        "bg-background text-foreground *:data-[variant=ghost]:text-muted-foreground *:[svg]:text-intent-subtle-foreground",
    },
  },
  defaultVariants: {
    variant: "solid",
  },
})

function Banner({
  className,
  variant = "solid",
  layout = "centered",
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof bannerVariants> &
  VariantProps<typeof bannerLayoutVariants>) {
  return (
    <div
      data-slot="banner"
      data-variant={variant}
      data-layout={layout}
      className={cn(bannerLayoutVariants({ layout }), bannerVariants({ variant }), className)}
      {...props}
    />
  )
}

/** Holds the title and the description: one line of text, or two blocks when the banner is stacked. */
function BannerContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="banner-content"
      className={cn(
        "col-start-2 flex min-w-0 flex-col gap-0.5 pt-2.5 pr-2 pb-1 text-paragraph-sm sm:group-data-[layout=centered]/banner:block sm:group-data-[layout=centered]/banner:p-0 sm:group-data-[layout=left]/banner:block sm:group-data-[layout=left]/banner:p-0",
        className
      )}
      {...props}
    />
  )
}

function BannerTitle({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="banner-title"
      className={cn("peer/banner-title text-label-sm", className)}
      {...props}
    />
  )
}

/** On one line, a dot comes between the title and the description. Screen readers skip it. */
function BannerDescription({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="banner-description"
      className={cn(
        "text-paragraph-sm group-data-[variant=default]/banner:text-muted-foreground group-data-[variant=outline]/banner:text-muted-foreground group-data-[variant=white]/banner:text-muted-foreground",
        "peer-data-[slot=banner-title]/banner-title:before:mx-1 peer-data-[slot=banner-title]/banner-title:before:content-['·'_/_''] group-data-[layout=mobile]/banner:before:hidden max-sm:before:hidden",
        className
      )}
      {...props}
    />
  )
}

export { Banner, BannerContent, BannerTitle, BannerDescription, bannerLayoutVariants }
