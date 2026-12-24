# Wright Site in Figma

_24 Dec 2026 · Wright Site (Figma `ywn95lnXB9rdcp9Eup1c5f`), the designs for the Wright website._

Where everything lives in the [Wright Site file](https://www.figma.com/design/ywn95lnXB9rdcp9Eup1c5f/Wright-Site). To open a frame, add its id to `https://www.figma.com/design/ywn95lnXB9rdcp9Eup1c5f?node-id=`, with a dash in place of the colon.

🔶 is still in review, 🔷 is approved.

## Website

Core flows sit on top and hold approved screens only. Milestones sit below, newest first.

| Page | Id | What is on it |
|---|---|---|
| ❖ WEBSITE | `111:14165` | Heading |
| 🔷 WEBSITE CORE FLOWS | `111:14166` | Header only, nothing approved yet |
| 🔶 M3 — Roadmap | `111:14168` | Roadmap · 24 December `111:14288` |
| 🔶 M2 — Docs page layout | `111:14169` | Docs page layout · 24 December `111:14253` |
| 🔶 M1 — Landing page | `54:3` | Round 3 `111:14196`, Round 2 `111:14214`, Round 1 `111:14226`, Components `111:14238` (Top navigation `94:12730`, Site footer `94:12824`, Site ruler `54:169`) |

The rounds follow the commits in [#92](https://github.com/kaungu/Wright/pull/92). Round 3 matches its version from 24 Dec.

## Docs pages and shared parts

| Page | Id | What is on it |
|---|---|---|
| Cover | `0:1` | File cover `110:16483` |
| ❖ SITE PARTS | `5:2633` | Components shared by the docs pages, such as Sidebar `12:1114` and Search window `39:585` |
| 🔶 Search | `39:586` | The search window: open, results, no results, dark and phone |
| ❖ GET STARTED, ❖ FOUNDATIONS, ❖ BASE COMPONENTS | `5:2635`, `5:2640`, `5:2648` | One page for each docs page. Foundations and Base components run A to Z, as in the site's sidebar |

Each docs page has a cover, review notes and the desktop design.

## Misc

| Page | Id | What is on it |
|---|---|---|
| Page kit | `111:14173` | .Core flows header `111:14175`, .Doc header `111:14183`, .Screen label `111:14188` |
| Archive | `111:14174` | Temporary scripts · tmp-lib `111:14323` |

## Good to know

- On 24 Dec the landing page work was split into core flows and milestones. Frames were moved, never redrawn, so their ids and older links still work.
- "New light (in progress)", "New dark (in progress)" and "New phone (in progress)" became `Landing — Desktop — Light` and so on. The section name says which round.
- To undo that move, restore the Figma version "Before organizing the Landing page · 24 December".
- Known fault on 24 Dec: the Docs page and Roadmap frames are 1200 wide around a 1440 layout, so their left and right edges are cut off.
