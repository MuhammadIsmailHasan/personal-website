# UI Guidelines

Status: Draft, waiting for approval.

Rules for applying the [design system](design-system.md) across the page. Token values and component details belong in their own files.

## Layout and hierarchy

- Order: Navigation, Banner, Projects, Experience, Skills, Education, Contact. Sections after the banner are numbered 01 to 05.
- Each section sits on one glass panel. Cards go inside panels. Do not put a card inside a card.
- Text always sits on a panel or card, never directly on the background glow.
- Use one Primary button per group. In the banner it is View projects. On project cards it is Read more.
- Use the role gradient only on the role in the banner.
- Lavender and blue glows alternate down the page, behind the panels. They are decoration and never carry meaning.

## Responsive behavior

- Build the 390 px layout first, then add the desktop changes at 1024 px. Between those widths, the mobile layout stretches.
- The page must work from 320 px wide without sideways scrolling, and with text enlarged to 200%.
- Content is at most 1280 px wide and centered.

| Area | Mobile | Desktop |
| --- | --- | --- |
| Navigation | Menu button | All links visible |
| Banner | Text, then glass stack. Buttons stacked at full width | Text left, glass stack right. Buttons in a row |
| Projects | One column | RevoBoard across the full width, then two columns |
| Experience | Dates above the title | Dates in a left column |
| Skills | Tags under the group name | Tags beside the group name |
| Education | Date under the issuer | Date on the right |
| Contact | One column | Three columns |
| Project panel | One column that scrolls | Two columns |

## Interaction and feedback

- Everything that can be clicked has default, hover and focus states. Hover is an extra, never the only sign that something is clickable.
- Navigation links scroll to their section, and the heading stays visible below the navigation.
- Motion is limited to hover, focus, smooth scrolling, the project panel opening, and elements entering the page. Use the motion tokens.
- Content must be visible without JavaScript and without animation.
- With reduced motion turned on, remove scrolling and entrance movement.

## Voice and copy

- Plain, friendly English. Write in the first person and use short sentences.
- Lead with what changed for people, then how it works. Name technologies in tags, not in stories.
- State only what can be proven. Use Impact when people's work really changed, and Result otherwise.
- Use sentence case for headings and buttons. Buttons say what happens: Read more, Live demo, Source code, Download CV.
- Write dates as `Feb 2021 - 2026`.
- Keep certificate titles in their original language.

## Imagery and icons

- Project screenshots have a 2:1 shape, show the full page width, and contain no mouse cursor or personal data.
- Internal systems use diagrams built from design tokens, not screenshots.
- The glass stack appears once, in the banner.
- The design uses no icons. Controls have text labels.

## Accessibility

- Target: WCAG 2.1 AA. Check contrast again whenever a color token changes.
- One `h1`, the name in the banner. Each section heading is an `h2`.
- Everything works with a keyboard, in reading order, with a visible focus ring. The first link on the page skips to the main content.
- Controls are at least 48 px high.
- Images that carry information have alt text. Decoration is hidden from screen readers.
- Color is never the only way information is shown.
- The page language is `en`. Mark Indonesian certificate titles with `lang="id"`.
