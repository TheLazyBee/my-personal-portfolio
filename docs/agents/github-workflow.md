# GitHub workflow

1. **Start with a GitHub issue.** Reuse the issue if one already exists. Give it a plain-language title that names the problem or desired outcome. In the body, state what should change and how to verify it. Use [the issue tracker guide](issue-tracker.md) for GitHub operations.
2. **Branch from up-to-date `main`.** Name the branch `<type>/<issue-number>-<short-kebab-case-slug>`, for example `fix/42-footer-link`. Use `feat` for a feature, `fix` for a bug, and `chore` for maintenance.
3. **Write focused commits.** Use `<type>: <action phrase>`, for example `fix: correct the footer link`. An issue reference in the commit subject is optional.
4. **Open a PR to `main`.** Run the [required local checks](../../AGENTS.md#verification) first. Title the PR `<type>: <action phrase>` and put `Closes #<issue-number>` in the body when the PR completes the issue. Describe the change and how you verified it using the [PR skill](../../.agents/skills/pr/SKILL.md).
5. **Squash merge after `verify` passes.** Confirm the linked issue closed and update local `main` before starting the next change.
