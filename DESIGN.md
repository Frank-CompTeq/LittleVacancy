---
version: alpha
name: LittleVacancy
description: A photographic field guide for two-to-four-day trips, set like an open book.
colors:
  forest: "#1B3D2F"
  forest-deep: "#0F2A1F"
  paper: "#F4EDE3"
  sand: "#E8DDD4"
  ink-coral: "#A85C3F"
  coral: "#E07B54"
  coral-deep: "#7B442E"
  ink: "#1B3D2F"
typography:
  display:
    fontFamily: Fraunces, Georgia, serif
    fontSize: 4.5rem
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: 0em
  headline:
    fontFamily: Fraunces, Georgia, serif
    fontSize: 3rem
    fontWeight: 500
    lineHeight: 1.05
  body:
    fontFamily: Source Serif 4, Georgia, serif
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.6
  index:
    fontFamily: DM Mono, ui-monospace, monospace
    fontSize: 0.75rem
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
rounded:
  sm: 2px
  md: 4px
spacing:
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease
  image-hover:
    duration: 500ms
    delay: 0ms
    timingFunction: ease
components:
  button-primary:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.forest}"
    rounded: "{rounded.sm}"
    padding: 12px 24px
  button-primary-hover:
    backgroundColor: "{colors.ink-coral}"
    textColor: "{colors.paper}"
  wordmark:
    textColor: "{colors.paper}"
    typography: "{typography.display}"
---

# Design System: LittleVacancy

## Overview

**Creative North Star: "A field guide left open on the table."**

LittleVacancy is a small editorial site for families and couples planning a two-to-four-day trip in North America. The page should feel like a photographed book, not a booking widget. A deep forest shell holds the navigation. The reading surface is warm paper. Photography of real places leads. Fraunces carries the headlines, Source Serif 4 carries the prose, and DM Mono carries only the index line (duration, date, region).

Coral is the vacancy mark in the wordmark and the one action on a dark photograph. Ink coral is for links and emphasis on paper, because the brighter coral fails contrast on a light ground.

**Key characteristics:**

- One photograph owns the first screen.
- Captions sit under pictures, not in pills on top of them.
- Related items share a rule, not a card.
- Motion is a slight image scale on hover, and nothing else.

## Colors

The palette is the existing brand, split so type stays readable.

### Primary

- **Forest** (#1B3D2F): The outer shell, the header, the footer, and the ink of headlines on paper.
- **Forest deep** (#0F2A1F): Pressed and hover states of the shell.

### Secondary

- **Coral** (#E07B54): The Vacancy half of the wordmark, the second line of the home headline, and the fill of the primary button, always on a dark ground or with forest text.
- **Ink coral** (#A85C3F): Links and hover states on paper. This is the accessible form of the brand coral.
- **Coral deep** (#7B442E): Pressed link color.

### Neutral

- **Paper** (#F4EDE3): The page.
- **Sand** (#E8DDD4): Rules, quiet fills, and the secondary button.

**The one-coral rule.** Bright coral appears in the wordmark and on the dark photograph. It is not a label color, a badge fill, or a background wash.

## Typography

**Display:** Fraunces
**Body:** Source Serif 4
**Index:** DM Mono

**Character:** A book face for reading, a display serif for the name of the trip, and a monospace line for the facts that help you pack.

### Hierarchy

- **Display** (500, fluid up to 4.5rem, line-height 0.95): The home headline and the article title on the photograph.
- **Headline** (500, about 3rem): Section titles such as Latest guides and Places.
- **Body** (400, 1.125rem, line-height 1.6): Guide prose, measured near 65 characters.
- **Index** (400, 0.75rem, no tracking, sentence case): Duration, date, region, and the meta line on a photograph.

### Named rules

**No tracked capitals.** Labels, navigation, and captions use the body or index face in sentence case. The wordmark is the only exception, and it is not letterspaced.

## Layout

The page is a capped column (1280px) on paper, except the header, the footer, and the opening photograph, which run edge to edge. The home opens with a full-bleed picture and the headline anchored to the lower left. The next band is an asymmetric plate: one large guide and two stacked beside it, then a regular grid of places. Article pages return to a two-column book spread on wide screens: the excerpt sits in the margin, the prose in a 65-character column.

Gutters are 16px on a phone and 32px from the tablet up. Sections use 64px of vertical space, more on desktop. Do not add a second sticky bar under the header.

## Elevation & Depth

Depth comes from the photograph and from the forest shell sitting against the paper. Cards do not float. Photographs are flat plates with a hairline frame. Shadows are not part of the reading surface.

### Shadow vocabulary

- **None on paper.** Grouping is a border or a rule.
- The opening photograph may use a gradient from forest at the bottom so the headline stays readable. That gradient is a reading aid, not decoration.

## Shapes

Corners are nearly square (2px on buttons). Photographs are rectangular. Do not use pills, full circles for avatars, or icon tiles.

## Motion & Micro-interaction

Motion is a 500ms image scale to 1.03 on hover, and color changes on links within 150ms. Nothing fades in on load. Nothing loops. `prefers-reduced-motion: reduce` removes the scale and the smooth scroll.

## Voice & Content Strategy

Write like a field note: short, specific, and willing to say what is not true yet. Do not invent subscriber counts, review scores, or a mailing list. The destination count on the home page is the number of destination files.

## Components

- **Header:** Forest bar, serif wordmark, cream navigation. Menus open on paper. Search is an icon, not a second call to action.
- **Hero:** Full-bleed photograph, headline low and left, one coral button reading “Find a getaway,” plus the city and audience controls as quiet outlined choices on the photograph. Each ISO week in America/Toronto shows one recent article photograph that fits the season (winter December–February, spring March–May, summer June–August, fall September–November). A mono line, “This week:” plus the guide title, links to that guide. When no article fits, the seasonal stock photograph is used and that line is omitted. It is not a carousel.
- **Guide plate:** Photograph, then the title in Fraunces and a mono line for duration. No badge row.
- **Place plate:** The same structure, with the region in mono.
- **Article:** Title and meta on the photograph. Excerpt in the margin. Prose with a drop cap. Author name as a line, not an avatar card.
- **Footer:** Forest, the same wordmark, the existing link groups.

## Do's and Don'ts

- Do let one real photograph lead the screen.
- Do keep coral rare.
- Do put facts in the mono line.
- Don't put a white search card on the hero.
- Don't use emoji as icons, tracked uppercase eyebrows, or a card inside a card.
- Don't add WebGL, parallax, or entrance animations.
- Don't change article frontmatter, `content/`, or `public/images/articles/` for a visual change.
