import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Wright's text styles (text-display-*, text-heading-*, text-label-*, text-paragraph-*) are font sizes.
// Stock tailwind-merge reads them as text colours, so `cn("text-label-sm", "text-foreground")` would drop
// one of the two. Wright's Bevel, Skeuo and Fancy shadows (shadow-skeuo-inset …) are unknown to it as well, so
// `cn("shadow-skeuo-inset", "shadow-none")` would keep both, and so are the motion tokens (duration-quick,
// ease-glide …). Keep the lists in step with the text styles, shadows, durations and eases in
// packages/tokens/theme.css.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      shadow: [
        "bevel-brand", "bevel-brand-featured", "bevel-brand-pressed", "bevel-destructive",
        "bevel-destructive-pressed", "bevel-neutral", "bevel-outline", "bevel-outline-pressed",
        "bevel-primary", "bevel-primary-pressed", "bevel-secondary", "bevel-secondary-hover",
        "bevel-secondary-pressed", "skeuo-brand", "skeuo-brand-pressed", "skeuo-destructive",
        "skeuo-destructive-pressed", "skeuo-inset", "skeuo-outline", "skeuo-outline-pressed",
        "skeuo-primary", "skeuo-primary-pressed", "skeuo-secondary", "skeuo-secondary-pressed",
        "fancy-raised",
      ],
      ease: ["popup", "glide", "fade"],
    },
    classGroups: {
      duration: [{ duration: ["quick", "fast", "base", "slow", "slower"] }],
      "font-size": [
        {
          text: [
            "display-lg", "display-md", "display-sm", "display-xs",
            "heading-2xl", "heading-xl", "heading-lg", "heading-md", "heading-sm", "heading-xs",
            "label-lg", "label-md", "label-sm", "label-xs",
            "label-lg-strong", "label-md-strong", "label-sm-strong", "label-xs-strong",
            "paragraph-lg", "paragraph-md", "paragraph-sm", "paragraph-xs",
          ],
        },
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
