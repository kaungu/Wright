---
"@wright-ui/tokens": minor
"@wright-ui/ai-rules": minor
---

Display and Heading text styles are semibold (600) instead of bold (700), matching the Figma kit (v0.26.1): every `--text-display-*--font-weight` and `--text-heading-*--font-weight` is now 600, and `font-weight/display` and `font-weight/heading` point to the new `font/weight/semibold` primitive (`var(--font-weight-semibold)`). Label Strong stays at 700. The agent rules add the weight rule: semibold is Wright's bold, and 700 is only for Label Strong and special custom elements.
