# Git workflow rules

- Use GitHub Flow: branch from current `master`, open a pull request back to
  `master`, and do not introduce a `develop` branch.
- Name work branches `feature/<name>`, `fix/<name>`, or `chore/<name>`.
- Use semantic commit messages such as `feat:`, `fix:`, `docs:`, `test:`, or
  `chore:`. Keep unrelated work in separate commits.
- When a commit is requested, include the required
  `Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>` trailer
  unless the owner explicitly asks not to include it.
- Never discard unrelated changes, amend a commit, or force-push without the
  owner's explicit approval for that action.
- Never merge a pull request without the owner's explicit approval for that
  specific PR and its current changes. Planning, implementation, commit, push,
  or passing checks are not merge approval.
- Never enable auto-merge, a merge queue, or an unattended publishing bypass.
  Leave the PR open for review until approval is given.
- Never create or push release tags, publish GitHub Releases, or trigger a
  release without separate explicit approval for that version. Merge approval
  is not release approval.
- Pull requests to `master` validate and build without publishing. Only pushes
  to `master` deploy GitHub Pages; the deployment does not create a tag or a
  release.
- Private notes and project to-dos belong in
  [diegofelipece/notes](https://github.com/diegofelipece/notes). Update a relevant
  existing item as scope and status change when access is available. Otherwise
  report that the update is pending. Link only to the repository and never copy
  private note contents into this public repository.
