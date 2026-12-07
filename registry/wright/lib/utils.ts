import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Wright's text styles (text-display-*, text-heading-*, text-label-*, text-paragraph-*) are font sizes.
// Stock tailwind-merge reads them as text colours, so `cn("text-label-sm", "text-foreground")` would drop
// one of the two. Keep this list in step with the text styles in packages/tokens/theme.css.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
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
