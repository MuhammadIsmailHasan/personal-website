# Component Specs

Status: Approved 2026-12-12. Built with the approved [design system](design-system.md).

Source: the Components page of `design/personal-website.figcraft`. Component and property names match that file.

## Shared rules

- Focus: 3 px `border/focus` ring outside the element, shown for keyboard use only.
- Every surface uses liquid glass from the design system: panels, cards, navigation, menu, project panel, buttons, tags, number boxes and diagram boxes.
- Hover changes use the Quick motion token:
  - Buttons and tags: swell like a lens (`liquid/lens-scale`) and the rim brightens. Both button types turn `surface/control` with `text/accent` text. Tags take a `surface/tag` tint.
  - Cards (project, contact): lift by `space/2xs`, clear to `surface/control` and the rim brightens. The lift is off with reduced motion.
  - Navigation links: a glass pill appears behind the text, which turns `text/primary`. The site name turns `text/accent`.
- The navigation is always the same glass card, inside the content width, 16 px below the top of the screen. A soft fade from `background/start` covers the top 32 px (`space/xl`) of the screen, so content scrolling into the gap above the card fades out instead of showing. Once scrolled, the card turns `surface/menu` so its text stays readable.
- Interactive elements are at least 48 px high.
- Links to other sites open in a new tab. Screen readers hear "opens in a new tab". Links inside the page open in the same tab.
- Mobile variants are the default. Desktop variants apply from 1024 px.

## Button

A link styled as a button, except Menu and Close, which are real buttons.

| Property | Options | Default |
| --- | --- | --- |
| Style | Primary, Secondary | Primary |
| State | Default, Hover, Focus | Default |
| Label | Text | View projects |

Use one Primary button per group. Padding: `space/sm` vertical and `space/lg` horizontal. Corners: `radius/medium`. Text: Label.

## Navigation link

| Property | Options | Default |
| --- | --- | --- |
| State | Default, Hover, Focus | Default |
| Label | Text | Projects |

Moves to a section on the page.

## Navigation

| Property | Options |
| --- | --- |
| Size | Mobile, Mobile open, Desktop |

- Links: Projects, Experience, Skills, Education, Contact. On desktop, Contact is a Secondary button.
- Stays at the top while scrolling. Sections leave enough space at the top so it does not cover their heading.
- The site name links to the top of the page.
- Mobile: Menu opens the list. Close, the Escape key, or choosing a link closes it, and focus returns to Menu unless a link was chosen.
- Accessibility: a `nav` element. The Menu button reports whether the list is open.

## Section header

| Property | Options |
| --- | --- |
| Number | Text, such as 01 |
| Title | Text |

The title is an `h2`. The number is decorative and hidden from screen readers.

## Tag

One text property, Label. Not interactive. Groups of tags are lists.

## Project card

| Property | Options | Default |
| --- | --- | --- |
| Size | Mobile, Desktop, Desktop featured | Mobile |
| Title | Text | RevoBoard |
| Description | Text, one short sentence | From the brief |
| Second link | On, off | On |

- Contains a Project image, text, up to five tags, and buttons.
- "Read more" is the Primary button and opens the Project panel. The second link is Live demo, or Source code when there is no demo. Turn it off for internal systems.
- Mobile: one card per row, with full-width buttons stacked. Desktop: RevoBoard uses Desktop featured across the full width, and the other four are in two columns.
- The title is an `h3`. The card itself is not clickable. Only its buttons are. Their accessible names include the project, such as "Read more about RevoBoard".

## Project panel

| Property | Options | Default |
| --- | --- | --- |
| Size | Mobile, Desktop | Mobile |
| Title, Overview, How it works, Outcome | Text | RevoBoard |
| Outcome label | Impact, Result | Result |
| Links | On, off | On |
| Second source link | On, off | Off |

- Mobile: one column, in the order image, story, tags, links. Desktop: image, tags and links on the left, story on the right.
- Each project has its own address, such as `/?project=sso-portal`, which opens the page with that panel showing. The browser's back button closes it.
- Opens centered over the page, with `background/overlay` behind it. The page behind does not scroll.
- RevoShop turns on the second source link. SSO Portal and SIPMA turn Links off.
- Close, the Escape key, or choosing the area outside closes it. Focus moves into the panel when it opens, stays inside, and returns to the "Read more" button.
- If the content is taller than the screen, the panel scrolls and Close stays visible.
- Accessibility: a modal `dialog` named by its title, which is an `h2`. The three part headings are `h3`.

## Project image

| Property | Options |
| --- | --- |
| Project | RevoBoard, SSO Portal, SIPMA, RevoShop, FSSE Handbook |
| Size | Mobile, Desktop |

SSO Portal, SIPMA and FSSE Handbook are diagrams built from design tokens. Screenshots need alt text describing the screen. Diagrams need alt text describing what they explain.

Use screenshots with a 2:1 shape that show the full page width. Replace a screenshot here and every card using it updates.

## Experience item

| Property | Options |
| --- | --- |
| Size | Mobile, Desktop |
| Dates, Title, Employer | Text |
| Description | Text, one bullet per line |

- Items stack without a gap so the timeline line is continuous. The last item has no line after its content.
- The list is an ordered list, newest first. The title is an `h3`. The line and dot are decorative.

## Skill group

| Property | Options |
| --- | --- |
| Size | Mobile, Desktop |
| Group | Text |

Holds up to seven tags. Hide the ones not needed.

## Credential item

| Property | Options |
| --- | --- |
| Size | Mobile, Desktop |
| Title, Issuer, Date | Text |

Used for both education and certificates. An expired certificate says so in its date.

## Profile link

| Property | Options | Default |
| --- | --- | --- |
| State | Default, Hover, Focus | Default |
| Label | Text | Email |
| Value | Text | ismailhas22@gmail.com |

The whole card is one link. One per row on mobile and three in a row on desktop.

## Glass stack

| Property | Options | Default |
| --- | --- | --- |
| Size | Mobile, Desktop | Mobile |

The banner illustration, with three labeled layers: Interface, API and Database. The slabs are decorative. The labels are real text.
