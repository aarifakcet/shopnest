# ShopNest Architecture & Design

## Stack

Vite + React, React Router, Context API, plain CSS, and Fake Store API. The app is a static frontend with no server or database requirement.

## Structure

- `src/api`: external API functions.
- `src/components`: reusable layout and product/cart UI components.
- `src/context`: cart state and localStorage persistence.
- `src/pages`: route-level screens.
- `src/styles.css`: responsive visual system.
- `public/manus-routes.json`: route manifest for the managed preview.

## Design direction

- **Design Movement:** Editorial retail with warm paper tones and ink-like typography.
- **Core Principles:** clear product hierarchy, confident whitespace, tactile controls, and fast discovery.
- **Color Philosophy:** a warm ivory canvas keeps the catalog calm; deep ink improves readability; an orange-red accent adds energy to shopping actions.
- **Layout Paradigm:** a left-aligned editorial masthead leads into a flexible product shelf rather than a centered dashboard grid.
- **Signature Elements:** oversized serif headlines, rounded image frames, and orange-red pill buttons.
- **Interaction Philosophy:** actions should feel immediate and legible, with concise feedback after cart updates.
- **Animation:** restrained lift and shadow transitions on cards and buttons; no motion is required for comprehension.
- **Typography System:** system sans-serif for controls and metadata, Georgia-style serif for display headlines.
- **Brand Essence:** a focused storefront for curious shoppers who want discovery without clutter. Personality: warm, crisp, confident.
- **Brand Voice:** direct and friendly. Examples: “Find your next favorite.” and “Your bag, ready when you are.”
- **Wordmark & Logo:** a compact “S” seal paired with the ShopNest wordmark.
- **Signature Brand Color:** persimmon orange, `#e85d3f`.
