# Security and operations rules

- Never commit credentials, private keys, provider tokens, hosting secrets,
  database files, backups, or unnecessary personal data. Keep secrets out of
  frontend bundles, URLs, logs, screenshots, and test artifacts.
- Do not add hosting credentials, change DNS, provision external services, or
  install production secrets as part of an ordinary code change. Each such
  action requires separately approved scope.
- Verify a production Pages deployment before a custom-domain cutover. Do not
  publish GitHub Releases or create release tags as a deployment shortcut.
- Keep the public portfolio serverless. Build-time and browser-side code must
  not depend on a public-site runtime service.
- Local Decap uses a loopback-only filesystem proxy and must never export
  `local_backend` to production. Do not expose the proxy to a network or enable
  its Git mode; local saves modify the working tree only.
- Local content and media changes require manual review and validation, then a
  normal work branch, semantic commit, and PR. Do not enable automatic remote
  publishing or bypass branch rules.
- The production `/admin/` uses the remote GitHub backend through the Durin
  Doors bridge. A Durin Doors or OIDC identity is not itself a GitHub
  credential. Repository authorization comes from a scoped GitHub App
  installation token.
- Preserve the Decap bridge's origin validation, short-lived token scope, owner
  authorization, popup flow, and repository write boundaries described in
  `docs/content-management.md`. Do not introduce GitHub OAuth applications,
  alternate authentication services, credentials, or broader token permissions
  without separately approved scope.
- Before changing CMS behavior or its bridge integration, verify the affected
  origin, redirect, authorization, token-expiry, draft/PR, media, branch-rule,
  merge, and rollback boundaries.
- Treat CMS dependency and audit warnings as documented tooling risks, not as
  permission to force incompatible versions or commit remediation that has not
  been verified.
