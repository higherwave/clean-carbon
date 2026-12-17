# Harmonic starter

A page on the Harmonic design system (IBM's Carbon 1.121.0 with the Harmonic tokens), checked against the design rules and published to Harmonic's Current work.
Written by a script from the design system's sources: do not edit it here; copy the folder and work in the copy.

```sh
cp -r starter ~/my-design && cd ~/my-design
npm install
cp .env.example .env.local   # then fill in HARMONIC_URL and your own HARMONIC_PUBLISH_TOKEN
npm run dev                  # look at it
npm run check                # the design rules
npm run publish:design -- --name "Approval chain" --note "First pass"
```

`publish:design` checks the source, builds the page into `dist` and publishes it as you. Harmonic scans it for real data and checks the page in its
browser; both warn and never block. The output prints the design's address in Harmonic. `CLAUDE.md` is the same workflow for Claude Code.
