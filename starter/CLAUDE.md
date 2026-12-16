# Building a design on Clean Carbon

This project turns a design (from Claude Design or a description) into a page on Clean Carbon, checks it, and publishes it to Harmonic's Current work,
where the team reviews it. Read `DESIGN-BRIEF.md` first; every rule there is checked.

## How to work

1. `npm install` once.
2. Before building a page, ask the `design-rules` MCP server (`.mcp.json`): `list_page_patterns` and `get_page_pattern` for a whole page,
   `list_slots` and `get_slot` for the larger blocks, `search_patterns` for worked examples. Build from what they give: Carbon components only,
   tokens (`var(--at-*)`) and type roles (`@include tokens.role('name')` from `src/scss/tokens.scss`) only. Say what has no slot.
3. Replace `src/App.tsx` and `src/App.module.scss` with the design. Sample content only: made-up names, companies and numbers.
4. `validate_page` on each file, then `npm run check`, until both pass. `npm run dev` to look at it, in light and dark: `src/main.tsx` follows
   the viewer's light or dark preference (Harmonic's Dark view mode asks for dark the same way), so keep that and use tokens that work in both.
5. Publish: `npm run publish:design -- --name "<design name>" --note "<what it is>"`. For the next version of the same design:
   `npm run publish:design -- --design <id> --note "<what changed>"` (the id is printed after the first publish, and is in the design's address).
   It needs `HARMONIC_URL` and `HARMONIC_PUBLISH_TOKEN` in `.env.local` (see `.env.example`); the token is the designer's own.
6. Report what the publish printed: the address, any personal-data warning (fix it with sample content and publish again), and the check's
   findings. Fix the errors before anyone moves the design to review.

## Never

- Never write a hex value, an rgb value, a pixel size (other than 0 and 1px), a font name, an inline style or a raw HTML control.
- Never put real customer data, names, emails, phone numbers or keys in a page.
- Never edit `vendor/design-rules` or `src/scss`: they are written from the design system's sources.
- Never commit `.env.local` or print the publish token.
