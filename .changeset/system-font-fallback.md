---
"@wright-ui/tokens": patch
---

Text falls back to the system font (`system-ui`, then `sans-serif`) when Satoshi isn't loaded, and numbers fall back to the system's monospace font. Before, both dropped to the browser's default serif (Times).
