# i4 Technologies: design system (v5)

For the new i4techno.com (English). The i4techno.fi site will reuse these tokens.

**Direction.** Scientific and electronic, with confident motion. Every surface is flat: no gradient glows. Each colour has one job (see the hierarchy below), so orange always means "act here". The printed-circuit pattern appears only in page headers. The home hero is a full-screen muted factory and science video under an indigo tint, with a large capitalised headline and the four i's as cards along its foot. The 3D printed RFID label follows in its own section.

The motion and type follow patterns the client liked on dtv.sa (floating header, parallax, split and filling headlines, expanding hero cards, page wipe), rebuilt in i4's own brand, colours, content and code.

This direction was set from the brand, the brief and design rules, not from a library of comparable sites.

## Colour

| Token | Value | Role |
|---|---|---|
| `--indigo` | `#3227FF` | Brand surfaces: page headers and the footer. Links on white, focus ring on light ground, light-ground traces and tag dots |
| `--indigo-deep` | `#1E16C9` | Hover on indigo elements |
| `--cyan` | `#00D5FF` | The logo's accent. Small markers only: tag and device dots, breadcrumb dots, the "i" in the four i's, the page-header aside rule, focus ring on blue and dark ground, links on dark ground. Never text on white |
| `--cta` / `--flare` | `#FF8A00` | Action. Primary buttons (navy `--on-cta` text, 7:1), hover and active states, the hotspots on the label, and the ecosystem trace. Hover `#FFA12E`. Never white text on orange |
| `--night` | `#070B26` | Dark bands (label and devices, ecosystem, contact) |
| `--ink` | `#0B1233` | Text on light ground |
| `--slate` | `#4A5275` | Secondary text on light |
| `--line` | `#DDE1EE` | Borders and rules |
| `--mist` | `#F3F5FB` | Alternate light band |

**Hierarchy.** Surfaces: white and mist for reading, night for showcase sections, indigo only for page headers and the footer. Accents: orange for action, cyan for markers, indigo for links. Text on light: ink, then slate. Text on dark: white, then `#C3C8E4`, then `#9EA6CC`. Text on indigo: white, then `#E3E6FF`.

**Buttons.** Orange (`.btn-primary`) only for actions that start a conversation with i4 (Connect, Start a conversation, Discuss a product, Send message) and the hero's main action. Everything else is an outlined button (`.btn-line`).

Contrast: white on indigo 7.3:1, navy on orange 7:1, ink on white 17:1, slate on white 8:1, cyan on night 12:1.

## Typography

Self-hosted variable fonts (`public/fonts/`, SIL Open Font Licence), preloaded, `font-display: swap`.

| Role | Font | Size (fluid) | Weight |
|---|---|---|---|
| Hero headline | Space Grotesk, capitals | 38 → 84 px, two lines on desktop | 700 |
| Giant statement (`<Fill>`) | Space Grotesk, capitals | 30 → 84 px | 700 |
| Hero card titles | Space Grotesk, capitals | 28 → 48 px | 700 |
| H1 (page header) | Space Grotesk | 34 → 56 px | 600 |
| H2 | Space Grotesk | 28 → 42 px | 600 |
| H3 | Space Grotesk | 18 → 21 px | 600 |
| H4, row and list titles, buttons | Space Grotesk | 15 → 18 px | 600 |
| Navigation, kickers, small labels | Space Grotesk, capitals, tracked 0.12–0.16em | 13–15 px | 600 |
| Timeline stage labels | Space Grotesk | 16 px | 500 |
| Lead | Readex Pro | 18 → 20 px | 400 |
| Body | Readex Pro | 16 px (17 px from 900 px) | 400 (300 in hero cards) |
| Small (`--fs-sm`), fine print (`--fs-xs`) | Readex Pro | 15 px, 14 px | 400 |

Capitals are for display moments only (hero, statement, cards, navigation); headings elsewhere are sentence case. The brand name keeps its lower-case "i4" inside capitalised text.

## Layout

- Floating header, 88 px tall (72 px on phones). It is transparent with the white logo over each page's dark top, and turns white with the full-colour logo on hover, keyboard focus, or once the page scrolls. It slides away while scrolling down and returns on scroll up.
- Navigation (capitals, tracked): Inform, Interact, Integrate and Innovate each open a two-column panel. Education, NPIM and News are plain links, and Connect is an orange button. The menu becomes a full-screen list at 1180 px and below.
- Content width 1240 px. Section padding `clamp(56px, 8vw, 128px)`.
- Text-led sections are left-aligned. Only the closing contact band is centred.

## Components

- **Cells** (`.cells`): technical cards. A short trace and a via pad mark the top-left corner. On hover the card lifts 3 px, the trace grows across the card, and the pad turns orange.
- **Trace / htrace**: vertical and horizontal sequences joined by a flat line with ring nodes (indigo on light, orange for the ecosystem). Use them only for real sequences (lifecycle, history, ladder).
- **Rows**: link rows with a chevron that slides on hover.
- **Tags**: pill labels with an indigo dot on light ground and a cyan dot on dark ground.
- **Dark band** (`.dark`): flat night ground, no pattern. Floating devices sit on it.
- **Ecosystem**: `<Ecosystem compact />` shows the three phases on the home page; the full 14 stages are on Integrate.
- **Footer**: full indigo, white logo, no pattern.
- **Floating devices** (`.devices`): transparent 3D renders with no card, heading and description below, a gentle float, and a lift on hover.
- **Page header**: flat indigo with the circuit pattern (the only place it appears), breadcrumbs separated by cyan dots, and an optional aside with a cyan rule.

## Motion

All motion lives in `src/scripts/motion.ts` and the motion section of `global.css`. A tiny script in the page head sets `html.motion` before first paint only when the visitor has not asked for reduced motion, so without JavaScript or with reduced motion everything simply shows, still.

- **Hero:** the video eases in from 112% scale; headline words slide up one by one (`<Split>`); the four i cards rise in. Each card grows on hover or focus to show a kicker, a line and a link, and swaps the hero background to its own i4 photograph. The headline block drifts down and fades as the hero scrolls away.
- **Page headers:** the same word-by-word headline; lead and aside rise in.
- **Giant statement** (`<Fill>`): letters fill from 14% to full ink as the sentence scrolls through the screen.
- **Parallax:** `data-parallax="0.05"` moves an element at a fraction of the scroll (label render, device renders, the record photo).
- **Sideways text:** the "Inform. Interact. Integrate. Innovate." band slides left and right with the scroll.
- **Reveals:** `data-reveal` blocks rise in once, as they enter the screen. Counters (`data-count`) count up once.
- **Smooth scrolling:** Lenis, on mouse devices only; touch keeps native scrolling.
- **Page transition:** internal links drop an indigo and a night panel down over the page with the white i4 logo in the centre; on the next page the logo fades and the panels carry on down and off. Back/forward restores never stay covered.
- **Hero:** the video and card photos sit under a flat 10% navy overlay (`rgba(7,11,38,.1)`) so the white type stands out; the headline sits on one line from 900px up (wraps on phones) with a light text shadow for legibility.
- **Sectors:** one quiet marquee line of names with cyan dots, edge-faded, paused on hover, static and wrapped under reduced motion.
- Hero video: muted, looped, 720p, with a pause button; not played with reduced motion or data saver.
- `prefers-reduced-motion` turns all of it off.

## Imagery

- 3D renders of the printed devices (three.js, PBR materials), stored as transparent WebP.
- Real i4 photographs only, served as WebP with thumbnails. Every image has width and height.
- Hero video: real manufacturing and lab footage, edited by i4 and kept short, muted and tinted. It replaces `public/video/hero.mp4` and `hero-poster.webp` at 1280×720.
- No stock circuit photos as decoration, glowing globes or emoji icons.

## Confidentiality

The site shows short device overviews only. Process steps, formulas, figures, materials science and production-line detail stay off the public site.
