# Building a design on the Harmonic design system

This project turns a design (from Claude Design or a description) into a page on the Harmonic design system, checks it, and publishes it to Harmonic's Current work,
where the team reviews it. Read `DESIGN-BRIEF.md` first; every rule there is checked.

## How to work

1. `npm install` once.
2. Before building a page, ask the `design-rules` MCP server (`.mcp.json`): `list_page_patterns` and `get_page_pattern` for a whole page,
   `list_slots` and `get_slot` for the larger blocks, `search_patterns` for worked examples. Build from what they give: Carbon components only,
   tokens (`var(--at-*)`) and type roles (`@include tokens.role('name')` from `src/scss/tokens.scss`) only. Say what has no slot.
3. Replace `src/App.tsx` and `src/App.module.scss` with the design. Sample content only: made-up names, companies and numbers.
4. `validate_page` on each file, then `npm run check`, until both pass. `npm run dev` to look at it, in light and dark: `src/main.tsx` follows
   the viewer's light or dark preference (Harmonic's Dark view mode asks for dark the same way), so keep that and use tokens that work in both.
5. Publish: `npm run publish:design -- --name "<design name>" --note "<what it is>"`. For the next version of the same design, leave the name
   out: this folder remembers its design in `harmonic-design.json` (commit it). A name belongs to one design, so adding a version always stops
   first: ask the person the question it prints, in the conversation, and only when they say yes run it again with the `--add-version <n>` it gives.
   Never add `--add-version` without their answer. If they say it is a different design, publish with another `--name`.
   It needs `HARMONIC_URL` and `HARMONIC_PUBLISH_TOKEN` in `.env.local` (see `.env.example`); the token is the designer's own.
6. Report what the publish printed: the address, any personal-data warning (fix it with sample content and publish again), and the check's
   findings. Fix the errors before anyone moves the design to review.

## From a picture (and a prompt)

When the design comes as an image, plus perhaps a few words about it, work from the picture alone and check yourself against it:

1. Look at the picture closely: layout and regions, what each region holds, the order and grouping, colours, type sizes and spacing. Write down what is
   there before you build. Anything that has no slot or component is said, not invented.
2. Build the page as in "How to work": slots and Carbon components, tokens and type roles. Pick the nearest token for each colour, size and space in the
   picture; never copy a value out of it.
3. Run `npm run dev`, take a screenshot of the page at the picture's width (a PNG), and run
   `npx design-rules compare <picture.png> <screenshot.png>`. It says how close the render is and which regions are furthest from the picture.
4. Correct the furthest regions, screenshot and compare again. Stop at 90% or better, or when what remains is a token choice the design system will
   not bend on (say so); then look at both images yourself, because text, icons and fine spacing are for your eyes, not the comparison.
5. Publish with a note that says it was built from a picture and the prompt, if there was one: `--note "From a picture: <the prompt>"`. Never put a
   real person's or company's data from the picture into the page; replace it with sample content.

## Never

- Never write a hex value, an rgb value, a pixel size (other than 0 and 1px), a font name, an inline style or a raw HTML control.
- Never put real customer data, names, emails, phone numbers or keys in a page.
- Never edit `vendor/design-rules` or `src/scss`: they are written from the design system's sources.
- Never commit `.env.local` or print the publish token.
