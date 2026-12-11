# Testing and documentation rules

## Testing

- Use the scripts in `package.json` as the executable source of truth.
- When site behavior changes, run `npm run lint`, `npm run typecheck`,
  `npm run build`, `npm test`, and `npm run test:e2e`.
- For changes to base-path behavior, validate both the empty base path and
  `SITE_BASE_PATH=/<repository-name>` with the relevant build and test commands.
  Router navigation must not duplicate the basename.
- When changing CMS behavior, also run `npm run test:cms`. It temporarily
  creates and removes a named fixture and performs production builds; rebuild
  afterward before inspecting or deploying `out/`.
- Add focused tests for changed or regressed behavior. Prefer the narrowest
  relevant unit, static-export, browser, or CMS test and do not weaken
  assertions, increase timeouts, add retries, or delete coverage merely to get
  a green result.
- Reproduce failures before changing expectations. Distinguish product defects,
  stale contracts, test defects, and environment failures.
- Report exact checks run, their outcomes, and remaining gaps. Never claim a
  test, build, deployment, or service passed or exists unless it was observed
  after the final relevant edit.

## Documentation

- Write documentation and code comments in English.
- Keep the existing portfolio introduction in `README.md`; do not move project,
  deployment, CMS, or AI-workflow documentation into it.
- Put focused human- and AI-readable project documentation in `docs/`. Update
  the smallest authoritative document alongside behavior, configuration, or
  operational changes.
- Reserve `AGENTS.md` for the entry point and instructions that guide AI coding
  agents. Keep detailed reusable policies in `.rules/` and role definitions in
  `.agents/`.
- Do not duplicate values that already have an authoritative code or
  configuration source. Point to where schemas, content, scripts, deployment
  settings, versions, and tokens live instead.
- Preserve unrelated comments and documentation. Clearly distinguish implemented
  behavior from plans, and never claim an unverified capability is ready.
- Check links, commands, paths, and documentation claims against the current
  repository. Review for stale Durin Doors-specific assumptions and accidental
  disclosure before reporting completion.
