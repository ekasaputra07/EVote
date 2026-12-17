# DESIGN.md

## Identity
EVote is a voting tool used in a school or organisation context. It should feel like an official ballot, not a generic SaaS dashboard.

## Personality
Civic, tactile, direct, calm under pressure. The interface speaks plainly and keeps the voter focused on one decision at a time.

## Palette
- Ink `#14211F` for primary surfaces and text. This makes the ballot feel official and durable.
- Paper `#F5F1E6` for the page ground. Warm paper separates the product from the blue-white default of web apps.
- Graphite `#58645F` for secondary text, verified against both ink and paper.
- Signal yellow `#E8FF47` as the single accent, used only on the active choice, the primary action, and the ticket notch.

No purple, no blue-purple gradient, no neon glow, no dark-by-default trend. Ink is used here because a ballot and an official counter have a real reason to look formal.

## Typography
- Display and headings: `Space Grotesk`. Its squared forms echo ballot boxes and printed forms.
- Body and labels: `IBM Plex Sans`. It stays readable in long descriptions and Admin forms.
- Numbers and serial codes: `IBM Plex Mono`. Ballot numbers should read like printed serial marks.

## Motif
A ballot stub: a narrow mono serial code, a ticket notch, and a crisp horizontal rule. One instance per screen anchors the identity. The stub marks the artefact, not a fake status.

## Dial
ENERGY 2 / RHYTHM 2 / MOTION 1. Formal enough for voting, with a clear focal point and a few deliberate breaks in the grid. Motion is limited to hover, focus, and pressed states.

## Decisions and reasons
- Warm paper ground instead of white: the app reads as a physical ballot, not a generic admin template.
- Split login screen: the ballot panel carries identity while the form stays uncluttered.
- One accent only: yellow marks the exact moment of choice and the ticket notch.
- No sidebar: the three pages are separate steps, not a navigation maze.
- Buttons keep 4px to 8px radius: printed form corners, not pill-shaped defaults.
- Shadow reserved for the login ballot panel: elevation marks the one identity surface, not every card.
