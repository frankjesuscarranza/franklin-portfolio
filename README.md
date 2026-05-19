# Portfolio — Franklin Carranza

Mi portfolio personal: experiencia, proyectos y stack como desarrollador Full Stack.

Disponible en español (idioma por defecto) y en inglés (`/en/`).

## Stack

- [Astro](https://astro.build) (modo estático)
- [Tailwind CSS v4](https://tailwindcss.com)
- TypeScript
- Tipografías: Inter, Space Grotesk, JetBrains Mono

## Desarrollo local

Requiere Node.js 22.12.0 o superior.

```bash
npm install
npm run dev      # http://localhost:4321
```

## Comandos

| Comando            | Acción                                        |
| ------------------ | --------------------------------------------- |
| `npm run dev`      | Servidor de desarrollo                        |
| `npm run build`    | Build estático en `dist/`                     |
| `npm run preview`  | Previsualiza el build localmente              |
| `npm run check`    | Type-check con Astro                          |
| `npm run lint`     | ESLint sobre `src/` y `data/`                 |

## Estructura

```
data/
  site.es.ts        Contenido en español
  site.en.ts        Contenido en inglés
  site.ts           Dispatcher según locale activo
public/             Imágenes y favicon
src/
  components/       Componentes Astro
  layouts/          Layouts de página
  pages/            Rutas (es por defecto, en/ para inglés)
  styles/global.css Tema oscuro/claro y utilidades
  lib/tech-colors.ts Colores de marca para los pills de tecnologías
```

## Contacto

- Email: fjcarranzaintriago@gmail.com
- GitHub: [@frankjesuscarranza](https://github.com/frankjesuscarranza)
- LinkedIn: [franklin-carranza](https://www.linkedin.com/in/franklin-carranza)
