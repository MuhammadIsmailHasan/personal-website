# Personal Website

The personal website of Muhammad Ismail Hasan, a full-stack developer in East Java, Indonesia. It is a single page with my projects, experience, skills, education and contact details.

**Status:** The design is approved and the first version of the website is built.

![Desktop banner with the name, role and a three-layer stack showing interface, API and database](design/explorations/banner-a-glass-stack.png)

## Design

I design the whole page before writing code, starting with the mobile layout.

| Screen | Mobile | Desktop |
| --- | --- | --- |
| Full page | [View](design/screens/mobile-390.jpg) | [View](design/screens/desktop-1440.jpg) |
| Project details open | [View](design/screens/mobile-390-project-open.jpg) | [View](design/screens/desktop-1440-project-open.jpg) |

The written rules behind the screens:

- [Design system](docs/design/design-system.md): colors, text styles, spacing and sizes
- [Component specs](docs/design/component-specs.md): how each part looks and behaves
- [UI guidelines](docs/design/ui-guidelines.md): layout, wording and accessibility

## Technology

Next.js, TypeScript and Tailwind CSS. The accessibility target is WCAG 2.1 AA.

## Run it locally

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Folders

| Folder | Contents |
| --- | --- |
| `design/` | Design source file, made in FigCraft, and exported images |
| `docs/design/` | Design decisions and specs |
| `src/` | Website code |
| `public/` | Images used by the website |

## Contact

- Email: [ismailhas22@gmail.com](mailto:ismailhas22@gmail.com)
- GitHub: [MuhammadIsmailHasan](https://github.com/MuhammadIsmailHasan)
