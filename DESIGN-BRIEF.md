# Brief for AI design tools

Read this before drawing anything. Everything you make is checked against these rules afterward, and anything that breaks them has to be redone.

## Rules

1. **Tokens only.** Take every color, space, radius and type style from `tokens/clean-carbon.css`. Never write a hex value, an rgb value or a font name in a page.
2. **No inline styles.** No `style` attributes. Style with classes and the tokens.
3. **Carbon components only.** Build with the components in `rules/components.json` (from `@carbon/react`). If nothing fits, say what is missing rather than inventing a component.
4. **Sample content only.** Use made-up names, companies and numbers. Never real customer data.
5. **Semantic structure.** One `h1` per page, headings in order, landmarks (`header`, `nav`, `main`), a `lang` on the page, and a visible label on every control.
6. **Both themes.** Light is the default; dark is `data-theme="dark"` on the page. A page must read correctly in both, and at tablet width (744 to 1024 px).
7. **Sentence case** for every label and heading.

## Where things are

- `tokens/clean-carbon.css`: the compiled tokens, light and dark. `tokens/tokens.json`: the same as a list.
- `scss/`: the sources of those tokens, including the type roles in `scss/tokens.scss`.
- `harmonic/`: the released design system version these tokens follow.
- `examples/`: a small static page that shows the tokens and the page structure. It is plain HTML so it needs no build; in React, use the Carbon components from rule 3 for the same elements.
