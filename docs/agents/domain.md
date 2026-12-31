# Domain Docs

How the engineering skills should consume this repo's domain documentation when exploring the codebase.

## Before exploring, read these

- `GLOSSARY.md` at the repo root, or
- `GLOSSARY-MAP.md` at the repo root if it exists: it points at one `GLOSSARY.md` per context. Read each one relevant to the topic.
- `docs/adr/`: read ADRs that touch the area you're about to work in. In multi-context repos, also check `src/<context>/docs/adr/` for context-scoped decisions.

If any of these files don't exist, proceed silently. Don't flag their absence or suggest creating them upfront; `/domain-modeling` creates them lazily when terms or decisions are resolved.

## File structure

This is a single-context repo: one root `GLOSSARY.md` and `docs/adr/`.

## Use the glossary's vocabulary

Use domain terms as defined in `GLOSSARY.md`. If a needed concept isn't there, note it for `/domain-modeling`.

## Flag ADR conflicts

If your output contradicts an existing ADR, surface it explicitly rather than silently overriding.