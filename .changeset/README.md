# Changesets

Each file here is a changeset: a short note saying which npm package changed, how big the change is, and what changed, in plain words. Add one in any pull request that changes what an npm package ships:

- `@wright-ui/tokens`: the files in `packages/tokens` (a token re-export, a new mode).
- `@wright-ui/ai-rules`: `AGENTS.md` or anything in `ai/rules/`.

```bash
pnpm changeset
```

Pick the package, pick the bump (patch for fixes, minor for new tokens or rules; Wright stays 0.x until v1.0, so nothing is major yet), and write one or two sentences. Commit the file with the pull request.

When pull requests with changesets merge, the release workflow keeps a **Version packages** pull request open that raises the versions and writes each package's `CHANGELOG.md`. Merging that pull request publishes to npm.

The registry components, Storybook and the website aren't npm packages, so they don't need changesets. The root `CHANGELOG.md` still gets its line for every change.
