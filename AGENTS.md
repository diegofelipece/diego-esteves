# Repository instructions

Start here before changing the repository. Read every `.rules/` file applicable
to the task:

- [Coding and UI rules](.rules/coding-and-ui.md)
- [Git workflow rules](.rules/git-workflow.md)
- [Security and operations rules](.rules/security-and-ops.md)
- [Testing and documentation rules](.rules/testing-and-docs.md)

Use a specialized role brief when it matches the work:

- [Documentation Maintainer](.agents/documentation-maintainer.md)
- [Test Maintainer](.agents/test-maintainer.md)

The role briefs select a working method; the rules define project boundaries and
do not override explicit owner approval. The focused documentation for this
workflow is [docs/ai-agent-workflow.md](docs/ai-agent-workflow.md).

## Non-negotiable project invariants

- This is a TypeScript React portfolio built with Vite and React Router
  Framework Mode. It is pre-rendered with `ssr: false`; do not add a public
  runtime server or rely on SPA rewrites.
- GitHub Flow targets `master`. Never merge a PR or enable an unattended merge
  without explicit approval for that PR and its current changes. Release tags,
  GitHub Releases, and release triggers require separate explicit approval for
  the version.
- Editable portfolio content stays in validated `content/` JSON. Preserve
  project slugs, route generation, the single profile/birth-date source, and
  the no-JSX/no-raw-HTML CMS boundary.
- Local Decap writes only to the working tree through a loopback proxy.
  Production `/admin/` uses the approved Durin Doors bridge and does not
  bypass manual review, PR, merge, or release policy.
- Do not add credentials, change hosting or DNS, or broaden external service
  access without separately approved scope.
- Write documentation and code comments in English. Keep the portfolio
  introduction in `README.md` and put focused project documentation in `docs/`.

When a task would violate one of these invariants or requires a product,
security, architecture, publishing, or operational decision, ask the owner
before proceeding.
