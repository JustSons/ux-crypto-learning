---
name: Crypto Education System
colors:
  surface: '#13131b'
  surface-dim: '#13131b'
  surface-bright: '#393841'
  surface-container-lowest: '#0d0d15'
  surface-container-low: '#1b1b23'
  surface-container: '#1f1f27'
  surface-container-high: '#292932'
  surface-container-highest: '#34343d'
  on-surface: '#e4e1ed'
  on-surface-variant: '#c7c4d7'
  inverse-surface: '#e4e1ed'
  inverse-on-surface: '#303038'
  outline: '#908fa0'
  outline-variant: '#464554'
  surface-tint: '#c0c1ff'
  primary: '#c0c1ff'
  on-primary: '#1000a9'
  primary-container: '#8083ff'
  on-primary-container: '#0d0096'
  inverse-primary: '#494bd6'
  secondary: '#bdc2ff'
  on-secondary: '#131e8c'
  secondary-container: '#2f3aa3'
  on-secondary-container: '#a8afff'
  tertiary: '#4edea3'
  on-tertiary: '#003824'
  tertiary-container: '#00885d'
  on-tertiary-container: '#000703'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#e0e0ff'
  secondary-fixed-dim: '#bdc2ff'
  on-secondary-fixed: '#000767'
  on-secondary-fixed-variant: '#2f3aa3'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#13131b'
  on-background: '#e4e1ed'
  surface-variant: '#34343d'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
  mono-data:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: -0.01em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-margin: 24px
  gutter: 16px
  section-gap: 48px
  card-padding: 24px
---

## Brand & Style
This design system is built for a modern fintech education platform, balancing the high-energy world of cryptocurrency with the stability and trust required for learning. The brand personality is **authoritative yet accessible**, transforming complex financial data into digestible educational content.

The visual style is **Corporate Modern with a Tech-Forward edge**. It utilizes a sophisticated dark mode palette to reduce eye strain during long-form reading and data analysis. The aesthetic relies on clean lines, ample whitespace, and a high-contrast layout that ensures critical financial indicators are instantly recognizable. The emotional goal is to evoke a sense of "informed calm"—moving the user from crypto-anxiety to confident proficiency.

## Colors
The palette is rooted in a deep charcoal foundation to create a premium, "pro-terminal" feel. 

- **Primary & Secondary (Indigo/Purple):** Used for focus states, primary actions, and progress tracking. These shades are chosen to feel digital and innovative.
- **Surface Tiers:** The background uses `#0F172A`, while cards and containers use `#1E293B` to create depth without relying on heavy shadows.
- **Semantic Colors:** Emerald (`#10B981`) is strictly reserved for gains, bullish sentiment, and completed lessons. Rose (`#F43F5E`) is used for risks, bearish sentiment, and critical warnings.
- **Neutral Grays:** A range of slate grays are used for secondary text and borders to maintain high accessibility scores against the dark background.

## Typography
**Inter** is the sole typeface, selected for its exceptional legibility in data-dense environments and its neutral, professional tone. 

The system uses a dual-purpose scale:
1. **Educational Scale:** Large line-heights (1.55x+) for `body-lg` and `body-md` to ensure long-form articles are readable and less intimidating.
2. **Dashboard Scale:** Tighter, medium-weight labels (`label-md`, `label-sm`) for metric cards and trading pairs where space efficiency is prioritized.
3. **Data Display:** For numerical values, use a slightly tighter letter-spacing to mimic tabular lining, ensuring prices and percentages align cleanly in lists.

## Layout & Spacing
The design system employs a **12-column fluid grid** for desktop and a **single-column stack** for mobile. 

- **Sidebar Navigation:** A fixed 280px sidebar provides the primary anchor for the dashboard and curriculum navigation.
- **Content Max-Width:** Educational text content is capped at 720px width to maintain optimal line length for reading, centered within the larger grid.
- **Rhythm:** An 8px base grid is used for all spacing. Elements are grouped using 16px (tight) or 24px (loose) gaps to clearly define the relationship between modules and cards.

## Elevation & Depth
Depth is achieved through **Tonal Layering** and **Subtle Outlines** rather than heavy shadows, maintaining a crisp, digital feel.

- **Level 0 (Background):** `#0F172A` - The base canvas.
- **Level 1 (Cards/Sidebar):** `#1E293B` - Elevated surface for primary content modules.
- **Outlines:** All Level 1 surfaces feature a 1px border of `rgba(255, 255, 255, 0.05)` to provide definition against the dark background.
- **Active State:** Hovering over cards increases the border opacity to `0.15` and adds a subtle Indigo outer glow (`4px blur, 10% opacity`) to signal interactivity.

## Shapes
The shape language uses **Rounded (0.5rem / 8px)** as the base, with specific components scaling up to **12px - 16px** for large containers.

- **Standard Components:** Buttons, inputs, and tags use an 8px radius.
- **Main Cards:** Dashboard modules and lesson cards use a 16px radius (`rounded-xl`) to create a friendlier, modern appearance.
- **Progress Indicators:** Progress bars use a fully rounded (pill) treatment to feel fluid and continuous.

## Components
- **Buttons:** Primary buttons use a solid Indigo (`#6366F1`) fill with white text. Secondary buttons use a ghost style with the 1px white-alpha border.
- **Sentiment Badges:** Compact labels with low-opacity backgrounds (e.g., 10% Emerald for "Bullish") and high-opacity text for maximum readability.
- **Credibility Meters:** A segmented bar chart showing "Low" to "High" confidence, using a gradient transition from Rose to Emerald.
- **Risk-Reward Calculators:** Input fields should be clearly delineated with `#1E293B` backgrounds and Indigo focus rings. Results are displayed in high-contrast cards.
- **Progress Bars:** Dual-layered—a track in `#334155` and a fill using the Indigo-to-Purple gradient.
- **Sidebar:** Uses a semi-transparent blur (Glassmorphism lite) over the background if content scrolls beneath it, though primarily remains solid Slate.