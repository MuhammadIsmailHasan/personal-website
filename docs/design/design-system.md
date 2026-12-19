# Design System

Status: Approved 2026-12-12. Based on [banner direction A](../../design/explorations/banner-a-glass-stack.png).

Names match the variables and styles in `design/personal-website.figcraft`. Light mode only.

Mobile first: the Mobile values are the default, and Desktop values replace them from 1024 px.

Every color, text size, spacing, radius, border width and fixed size in the components and screens is linked to a variable. Change the variable, not the layer. Blur and shadow values are set in the three effect styles.

## Color

| Token | Value | Use |
| --- | --- | --- |
| `text/primary` | `#11132A` | Headings, labels |
| `text/secondary` | `#3F435F` | Body text, navigation |
| `text/tertiary` | `#555A78` | Dates, supporting text |
| `text/accent` | `#5B3BD1` | Short highlights |
| `text/on-dark` | `#FFFFFF` | Text on the primary button |
| `text/tag` | `#3B2A86` | Tag text |
| `background/start`, `background/end` | `#F5F5FB`, `#E7E9F5` | Page gradient, top left to bottom right |
| `background/glow-lavender` | `#C9B8FF` at 60% | Blurred background glow |
| `background/glow-blue` | `#B5CDFF` at 55% | Blurred background glow |
| `background/overlay` | `#11132A` at 50% | Behind an open project panel |
| `surface/panel` | White at 40% | Section panels |
| `surface/card` | White at 60% | Cards inside panels |
| `surface/control` | White at 85% | Secondary buttons |
| `surface/menu` | White at 95% | Open mobile menu |
| `surface/solid` | `#FFFFFF` | Focused links and cards |
| `surface/tag` | `#DDD2FF` at 70% | Technology tags, hover background |
| `border/glass` | White at 90% | Panel and card edges |
| `border/timeline` | `#A08CE6` | Experience timeline line |
| `border/divider` | `#11132A` at 10% | Dividers |
| `border/focus` | `#5B3BD1` | Keyboard focus ring |
| `gradient/start`, `gradient/end` | `#6A3FE0`, `#2558C8` | Role text only, left to right |

The colors of the glass stack illustration belong to that artwork. Do not use them elsewhere.

## Typography

Font: Inter. Sizes are in pixels. Where two values are given, they are mobile / desktop.

| Style | Size | Line height | Weight | Letter spacing | Use |
| --- | --- | --- | --- | --- | --- |
| Display | 44 / 76 | 48 / 80 | 700 | -4% | Name in the banner |
| Heading | 32 / 44 | 40 / 52 | 700 | -3% | Section headings |
| Role | 26 / 38 | 32 / 44 | 600 | -3% | Role in the banner |
| Title | 22 | 28 | 600 | -2% | Project names, job titles |
| Body large | 18 / 19 | 28 | 400 | 0 | Banner summary |
| Body | 16 | 24 | 400 | 0 | Descriptions, lists |
| Label | 16 | 24 | 600 | 0 | Buttons, navigation |
| Small | 14 | 20 | 500 | 0 | Dates, tags, captions |

Each size and line height has a variable, such as `display/size` and `display/line-height`.

## Spacing

| Token | Value |
| --- | --- |
| `space/2xs` | 4 |
| `space/xs` | 8 |
| `space/sm` | 12 |
| `space/md` | 16 |
| `space/lg` | 24 |
| `space/xl` | 32 |
| `space/2xl` | 48 |
| `space/3xl` | 64 |

| Token | Mobile (default) | Desktop |
| --- | --- | --- |
| `layout/page-margin` | 16 | 80 |
| `layout/panel-padding` | 24 | 64 |
| `layout/section-gap` | 16 | 24 |

## Radius

| Token | Value | Use |
| --- | --- | --- |
| `radius/small` | 12 | Tags |
| `radius/medium` | 16 | Buttons, images |
| `radius/large` | 24 | Navigation, cards |
| `radius/xlarge` | 36 | Section panels |

## Sizes and borders

| Token | Value | Use |
| --- | --- | --- |
| `size/project-image` | 144 mobile, 268 desktop | Project image height, about 2:1 |
| `size/featured-image-width`, `size/featured-image-height` | 640, 320 | Featured project image, desktop |
| `size/panel-image` | 156 mobile, 200 desktop | Image in the project panel |
| `size/project-panel` | 1120 | Project panel width, desktop |
| `size/panel-media` | 400 | Left column of the project panel, desktop |
| `size/control` | 48 | Minimum height of buttons and links |
| `size/glass-stack` | 225 mobile, 450 desktop | Banner illustration width |
| `size/content` | 1280 | Maximum content width |
| `size/date-column` | 200 | Experience dates, desktop |
| `size/skill-column` | 240 | Skill group names, desktop |
| `size/number-box` | 40 | Section number |
| `size/timeline-dot` | 12 | Timeline dot |
| `size/timeline-line` | 2 | Timeline line |
| `border/width` | 1 | Panels, cards, tags, dividers |
| `border/focus-width` | 3 | Keyboard focus ring |

## Glass and shadow

| Style | Background blur | Shadow (y offset, blur, color) | Use |
| --- | --- | --- | --- |
| Panel glass | 32 | 20, 48, `#3A3F7A` at 10% | Section panels |
| Card glass | 24 | 8, 24, `#3A3F7A` at 8% | Navigation, cards |
| Control shadow | None | 4, 12, `#3A3F7A` at 12% | Secondary buttons, tags, small glass parts |

Background glows use a layer blur of 120 (`blur/glow`).

### Liquid glass

Every surface uses the same liquid glass, modeled on iOS: a translucent fill, a blurred and saturated backdrop, and rim light along the edges.

| Token | Value | Use |
| --- | --- | --- |
| `liquid/rim` | Inner 1,1 `#FFFFFF` 80%; inner −1,−1 `#FFFFFF` 35%; inner glow 16 `#FFFFFF` 15% | Rim light at rest |
| `liquid/rim-hover` | Inner 1,1 `#FFFFFF`; inner −1,−1 `#FFFFFF` 60%; inner glow 24 `#FFFFFF` 30% | Rim light on hover |
| `liquid/saturate` | 180% | Backdrop saturation |
| `liquid/lens-scale` | 1.05 | Hover swell for buttons and tags |

Sizes: panel (panel blur and shadow), card (card blur and shadow), control (card blur, control shadow). The fill color comes from the surface tokens.

Hover: buttons and tags swell like a lens and button text turns `text/accent` (`liquid/lens-scale`); cards lift by `space/2xs` and clear to `surface/control`; navigation links show a glass pill. All brighten to `liquid/rim-hover`.

Buttons and tags are clear glass, with no color fill. The primary button is told apart by `font/strong` (700) text and the stronger edge: `liquid/rim-hover` and the card glass shadow at rest. Tags use `surface/panel` with `text/tag` text and take a `surface/tag` tint on hover. `surface/tag` is lavender at 70%.

## Breakpoints

| Name | Min width | Values used |
| --- | --- | --- |
| Mobile | 0 | Mobile |
| Tablet | 768 | Mobile |
| Desktop | 1024 | Desktop |

Content is at most `size/content` wide.

## Motion

| Token | Duration | Easing | Use |
| --- | --- | --- | --- |
| Quick | 150 ms | ease-out | Hover and focus |
| Gentle | 300 ms | ease-out | Elements entering the page |

Turn off movement when the visitor's system asks for reduced motion.

## Tailwind mapping

Define each token once in the Tailwind theme, with the same name as in the design file. Components use only the resulting classes.

| Design token | Theme variable | Example class |
| --- | --- | --- |
| `surface/panel` | `--color-surface-panel` | `bg-surface-panel` |
| `heading/size`, `heading/line-height` | `--text-heading`, `--text-heading--line-height` | `text-heading` |
| `space/md` | `--spacing-space-md` | `p-space-md` |
| `layout/panel-padding` | `--spacing-layout-panel-padding` | `p-layout-panel-padding` |
| `size/number-box` | `--spacing-size-number-box` | `size-size-number-box` |
| `radius/large` | `--radius-large` | `rounded-large` |
| Card glass shadow | `--shadow-card-glass` | `shadow-card-glass` |
| Liquid glass | `--liquid-*` in `:root` | `liquid-panel`, `liquid-card`, `liquid-control`, `liquid-lens`, `liquid-lift`, `liquid-pill` |
| Card glass blur | `--blur-card-glass` | `backdrop-blur-card-glass` |
| `size/content` | `--container-content` | `max-w-content` |
| `border/width`, `border/focus-width` | `--border-width`, `--border-focus-width` | Used by the `glass-panel`, `glass-card`, `border-divider` and `focus-ring` utilities |

- Keep the `space-` prefix. A theme variable named `--spacing-md` can change what Tailwind's own `max-w-md` means.
- For tokens with two values, the theme uses the mobile value and changes it once at the desktop breakpoint. Components do not repeat it.
- The desktop breakpoint is Tailwind's `lg`, 1024 px.

## Contrast

Target: WCAG 2.1 AA, which is 4.5:1 for normal text.

Lowest calculated ratio on a section panel over the page background and both glows, unless a surface is named. Always place text on a panel or card: over the bare lavender glow, `text/tertiary` is 4.31:1 and `text/accent` is 4.49:1, which fail.

| Color | Ratio |
| --- | --- |
| `text/primary` | 14.30:1 |
| `text/secondary` | 7.55:1 |
| `text/tertiary` | 5.27:1 |
| `text/accent` | 5.50:1 |
| `gradient/start` | 4.84:1 |
| `gradient/end` | 4.97:1 |
| `text/tag` on `surface/tag` | 7.92:1 |
