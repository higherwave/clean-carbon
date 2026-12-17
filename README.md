# Harmonic design system

The Harmonic design system: IBM's Carbon components with a restyled token layer. This repository is written by a script from the design system's sources. **Do not edit it by hand**; changes made here are overwritten.

- Follows Harmonic design system **version 1** (core release 1.0).
- Source stamp: `a2c12e4a1ed7`.

## What is here

| Path | What it holds |
| --- | --- |
| `DESIGN-BRIEF.md` | The rules an AI design tool follows. Read first. |
| `tokens/clean-carbon.css` | The compiled tokens, light and dark. |
| `tokens/tokens.json` | The same tokens as a list. |
| `scss/` | The token sources and type roles. |
| `harmonic/` | The pinned Harmonic version and the map from its tokens to these. |
| `rules/components.json` | The Carbon components a page may use. |
| `slots/` | 23 slots (the larger blocks), with sample content. |
| `page-patterns/` | 2 page patterns, with sample data. |
| `reference-patterns/` | 12 worked examples with code. |
| `versions.json` | The exact package versions (Carbon 1.121.0). |
| `examples/` | A small example page. |
| `starter/` | A Vite + React project on the Harmonic design system to build a design in, check it and publish it to Harmonic's Current work (see its README). |

## Use

Import Carbon, then the tokens:

```css
@import '@carbon/react';
@import './tokens/clean-carbon.css';
```

Light is the default. Set `data-theme="dark"` on the root element for dark mode.
