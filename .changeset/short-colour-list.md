---
"@wright-ui/tokens": patch
"@wright-ui/ai-rules": patch
---

The brand button, chart and effect colours are now hidden from the published Figma library (kit v0.27.6) and marked `hidden` in `tokens.json`. They stay public in code: every CSS variable and Tailwind colour, such as `bg-chart-1`, is the same. `ai/rules/figma.md` says which colours stay out of the library.
