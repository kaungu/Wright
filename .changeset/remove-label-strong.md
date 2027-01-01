---
"@wright-ui/tokens": minor
---

**Removed: the bold labels.** `text-label-lg-strong`, `text-label-md-strong`, `text-label-sm-strong`, `text-label-xs-strong` and `--font-weight-label-strong` are gone. A label has one weight, 500. Before you update, change each class to the one without `-strong` (`text-label-sm-strong` becomes `text-label-sm`): sizes and line heights are the same. Until you do, that text loses its size and weight. No other value changed. Matches kit v0.34.0.
