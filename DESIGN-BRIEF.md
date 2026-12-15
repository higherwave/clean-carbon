# Brief for AI design tools

Read this before drawing anything. Everything you make is checked against these rules afterward, and anything that breaks them has to be redone.

## Rules

1. **Tokens only.** Take every color, space, radius and type style from `tokens/clean-carbon.css`. Never write a hex value, an rgb value or a font name in a page.
2. **No inline styles.** No `style` attributes. Style with classes and the tokens.
3. **Carbon components only.** Build with the components in `rules/components.json` (from `@carbon/react`, version 1.121.0). If nothing fits, say what is missing rather than inventing a component. The app's own components are not part of this system.
4. **Sample content only.** Use made-up names, companies and numbers. Never real customer data.
5. **Semantic structure.** One `h1` per page, headings in order, landmarks (`header`, `nav`, `main`), a `lang` on the page, and a visible label on every control.
6. **Both themes.** Light is the default; dark is `data-theme="dark"` on the page. A page must read correctly in both, and at tablet width (744 to 1024 px).
7. **Sentence case** for every label and heading.
8. **No raw pixel sizes.** Only `0` and `1px` (a hairline) may be written in pixels. Spacing and radius come from the `--at-space-*` and `--at-radius-*` tokens. Sizes that are not spacing (a sidebar width, a column width, an icon box) are written in `rem` or set with flex, grid or a percentage. No numeric `z-index`: use the `--at-z-*` layers. Never set `font-size`, `line-height`, `letter-spacing` or `font-family` by hand.
9. **Type comes from named roles.** Every piece of text uses one role from `scss/tokens.scss` (`heading-1`, `heading-section`, `label-md`, `reading-md`, `body-md`, `eyebrow-sm`, `caption`, `meta` and the others listed there). In a static page use the class of the same name; in React use `@include role('name')` in the component's stylesheet. If no role fits, say so rather than inventing a size.
10. **Start from slots and page patterns.** `slots/` holds the larger building blocks (tables, filter rail, detail panel, empty state and more) and `page-patterns/` whole pages built from them, each with sample content. Pick the nearest one before composing anything yourself, and say which you used.

## Where things are

- `tokens/clean-carbon.css`: the compiled tokens, light and dark. `tokens/tokens.json`: the same as a list.
- `scss/`: the sources of those tokens, including the type roles in `scss/tokens.scss`.
- `harmonic/`: the released design system version these tokens follow.
- `slots/`: 21 slots, each with the Carbon components that fill it, its rules and sample content.
- `page-patterns/`: 2 page patterns built from slots, with sample data.
- `reference-patterns/`: 12 worked examples with code, from pages the app already has.
- `versions.json`: the exact versions of Carbon, React and the font that the app runs. Build with these.
- `examples/`: a small static page that shows the tokens and the page structure. It is plain HTML so it needs no build; in React, use the Carbon components from rule 3 for the same elements.
