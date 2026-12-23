import { introduction, links } from "~/lib/links"

// What the roadmap page shows. Move an item between lists when its status changes, and keep the README's
// roadmap in step.

export type RoadmapItem = { title: string; text: string; area: string; when?: string; href?: string }
export type RoadmapColumn = { title: string; intent: "success" | "brand" | "neutral"; items: RoadmapItem[] }

export const roadmap: RoadmapColumn[] = [
  {
    title: "Next",
    intent: "neutral",
    items: [
      {
        title: "AI elements in code",
        text: "Messages, bubbles and the other chat parts. They're designed in Figma; the React versions come next.",
        area: "Components",
      },
      {
        title: "Shared timings in every component",
        text: "Menus, dialogs and drawers move to the new motion tokens, so they follow reduced motion.",
        area: "Tokens",
      },
      {
        title: "Version 1.0",
        text: "Names, tokens and styles settle, and Wright is ready to rely on in a live product.",
        area: "Release",
        when: "11 Jan 2027",
      },
    ],
  },
  {
    title: "In progress",
    intent: "brand",
    items: [
      {
        title: "A new website",
        text: "A home page, this roadmap, and docs that sit closer together with the navigation always in reach.",
        area: "Website",
      },
      {
        title: "Better search and sidebar",
        text: "Components listed A to Z, and a search you can drive from the keyboard.",
        area: "Website",
      },
    ],
  },
  {
    title: "Done",
    intent: "success",
    items: [
      { title: "Motion tokens", text: "Five durations and three curves that follow reduced motion.", area: "Tokens", when: "23 Dec 2026", href: `${links.github}/pull/89` },
      { title: "Setup prompts for AI tools", text: "One prompt each for Claude Code, Codex, Cursor, Copilot and the rest.", area: "AI", when: "23 Dec 2026", href: "/#ai" },
      { title: "Packages on npm", text: "The tokens and the AI rules, with versions and release notes.", area: "Release", when: "17 Dec 2026", href: links.tokensPackage },
      { title: "Visual tests", text: "Every component is compared in light and dark on each change.", area: "Quality", when: "17 Dec 2026", href: `${links.github}/pull/43` },
      { title: "Docs for every component", text: "When to use it, what to use instead, and how to install it.", area: "Website", when: "16 Dec 2026", href: introduction },
      { title: "58 components in code", text: "On Base UI, installed with the shadcn CLI.", area: "Components", when: "15 Dec 2026", href: "/components/button/" },
    ],
  },
]
