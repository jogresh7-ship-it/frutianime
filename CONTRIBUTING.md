# Contributing

Thanks for helping improve Anivexa API. Contributions should keep the existing API response format and provider conventions intact.

## Provider changes

- Inspect the current provider, routing, episode-cache, and documentation patterns before changing them.
- Map AniList titles carefully. Verify season, part, cour, format, and episode numbering when the source exposes them. Prefer source IDs or explicit catalog IDs over a title-only match.
- Parse values from current responses instead of embedding episode IDs, stream URLs, tokens, or temporary signatures in code.
- Keep watch responses compatible with the existing `anilistId`, `episode`, `audio`, and `streams` structure.
- Add a provider with one entry in `core/providers.js` (routes, caching and the provider list come from it), then update the README, HTML docs and `scripts/provider-cases.json`.

## Code and pull requests

- Keep changes focused and avoid unrelated formatting or refactors.
- Do not add code comments. Pls keep the api clean and minimal
- Do not commit temporary probes, downloaded responses, local scripts, or generated artifacts. Verify changes locally and keep temporary investigation files out of the pull request.
- Include a concise summary of what changed and what you verified. Note upstream blocks or unavailable sources plainly. (optional)
