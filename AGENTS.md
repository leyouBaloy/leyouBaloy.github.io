# Repository instructions

When the user asks to add an English listening check-in:

1. Open the supplied YouTube video and extract its exact title and duration.
2. Add the check-in to `public/data/gossip.json`, following the existing schema and reverse-chronological ordering.
3. Validate that the JSON parses and run `git diff --check`.
4. Commit the relevant changes and push the current branch to its configured remote.

## Visual design & UI guidelines

The blog's target unified visual language is defined in [DESIGN.md](./DESIGN.md) ("北欧厚涂绘本插画 × 极简现代软件 UI", inspired by `kettu.sh` and `noon-day.webp`).

Whenever making UI, styling, layout, component, or artwork changes, read and follow `DESIGN.md` — including its Light/Dark color tokens, typography stack, rounded impasto stage containers, restrained glassmorphism rules, impasto artwork art direction, and synchronized dual-theme behavior.
