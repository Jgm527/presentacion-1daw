# Presentación · Taller 1º DAW

Diapositivas del taller «Tu vault y tu agente» (memoria externa para 1º DAW).

- **Motor**: Astro 5 + [astro-slides](https://jluterek.github.io/astro-slides/) (Markdown/MDX → slides, modo presentador y export).
- **Deck**: `slides.mdx` (32 slides, con notas de apoyo en el modo presentador).
- **Tema propio**: `themes/apple/theme.css` (Apple Design Language · Liquid Glass · Grained Gradients).
- **Manual de diseño**: `DESIGN.md` — paleta, materiales, bento, tipografía, motion y reglas do/don't.
- **Gestor**: pnpm (único soportado por astro-slides).

## Comandos

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build
pnpm astro-slides export --format=pdf --output taller-vault-1daw.pdf --dark
```
