# AI agent workflow

This repository uses portable Markdown instructions so the same workflow can be
followed by different AI coding assistants and runtimes.

## Instruction hierarchy

Start with [`AGENTS.md`](../AGENTS.md). It is the repository entry point and
links to the two specialized role briefs and the detailed policy files:

- [Documentation Maintainer](../.agents/documentation-maintainer.md) handles
  documentation affected by implemented behavior, configuration, operations,
  security boundaries, or agent guidance.
- [Test Maintainer](../.agents/test-maintainer.md) handles regressions, behavior
  changes, missing coverage, and unreliable test suites.
- [Coding and UI rules](../.rules/coding-and-ui.md) define the static React
  portfolio, base-path, content, and rendering boundaries.
- [Git workflow rules](../.rules/git-workflow.md) define branches, commits, PRs,
  approval gates, releases, and private task tracking.
- [Security and operations rules](../.rules/security-and-ops.md) define secret,
  CMS bridge, publishing, hosting, and DNS boundaries.
- [Testing and documentation rules](../.rules/testing-and-docs.md) define the
  required checks, evidence, and documentation structure.

Read every rule applicable to the task. A role brief selects a working method;
it does not override a repository rule or an explicit owner approval boundary.
When instructions conflict or a policy decision is required, stop and ask the
owner rather than broadening the approved scope.

## Maintenance

Update the smallest applicable files in the same change that alters their
subject:

- Put reusable behavioral policy in `.rules/`.
- Put role purpose, responsibilities, boundaries, method, and reporting format
  in `.agents/`.
- Keep `AGENTS.md` as a concise index and stable entry point.
- Put topic-based operational or project explanation in `docs/`.
- Keep the public portfolio introduction in `README.md`.

Do not copy version numbers, schemas, commands, configuration values, or design
constants from code into several documents. Point to the implementation source
and document the invariant instead. Before finishing a guidance change, verify
the referenced paths, compare the policy set with `AGENTS.md`, and inspect the
diff for stale project names, unsupported capabilities, conflicting instructions,
or secret disclosure.

These files adapt the approach used in Durin Doors, but this repository remains
authoritative: the portfolio uses `master`, React Router static pre-rendering,
its own package scripts, no public runtime server, and distinct merge and release
approval gates.
