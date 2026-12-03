# Git Auto-Push Rule for CLASHZHISHI.TOP

- Remote repository: `https://github.com/rayluna147-cmd/clashzhishi.top.git` (branch: `main`).
- After completing any code, content, or configuration changes in this workspace and verifying the build, automatically commit and push all changes to `origin main` without waiting for the user to manually ask.
- Always run git push non-interactively so it never hangs:
  - Set `GIT_TERMINAL_PROMPT=0` and `GCM_INTERACTIVE=never`.
  - Prefer running `npm run push` (which executes `scripts/git-push.mjs` with built-in non-interactive flags and timeout protection).
- Never commit `.env`, secrets, `node_modules/`, or `dist/`.
