# Portfolio — Franklin Carranza

Personal portfolio: experience, projects and stack as a Full-Stack Developer.

Available in Spanish (default) and English (`/en/`).

## Stack

- [Astro](https://astro.build) (static mode)
- [Tailwind CSS v4](https://tailwindcss.com)
- TypeScript
- Typography: Geist, Geist Mono

## Local development

Requires Node.js 22.12.0 or higher.

```bash
npm install
npm run dev      # http://localhost:4321
```

## Commands

| Command            | Action                                       |
| ------------------ | -------------------------------------------- |
| `npm run dev`      | Local dev server                             |
| `npm run build`    | Static build to `dist/`                      |
| `npm run preview`  | Preview the build locally                    |
| `npm run check`    | Astro type-check                             |
| `npm run lint`     | Run ESLint on `src/` and `data/`             |

## Structure

```
data/
  site.es.ts        Spanish content
  site.en.ts        English content
  site.ts           Dispatcher based on the active locale
public/             Images and favicon
src/
  components/       Astro components
  layouts/          Page layouts
  pages/            Routes (es by default, en/ for English)
  styles/global.css Dark/light theme and utilities
  lib/tech-colors.ts Brand colors for the tech pills
```

## Contact

- Email: fjcarranzaintriago@gmail.com
- GitHub: [@frankjesuscarranza](https://github.com/frankjesuscarranza)
- LinkedIn: [franklin-carranza](https://www.linkedin.com/in/franklin-carranza)
