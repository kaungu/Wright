---
"@wright-ui/tokens": minor
---

Motion tokens: five durations (`--motion-duration-quick` 100ms to `--motion-duration-slower` 450ms), three curves (`--motion-ease-popup`, `-glide`, `-fade`), and `--motion-slide` and `--motion-zoom`. The values are shadcn's timings. In Tailwind they are `duration-quick` to `duration-slower` and `ease-popup`, `ease-glide`, `ease-fade`. Under `prefers-reduced-motion` the longer durations drop to 150ms and the slide and zoom go away. Existing variables don't change.
