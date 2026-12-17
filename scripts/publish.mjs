// Publishes the @wright-ui npm packages from the release workflow, after a "Version packages"
// pull request has merged. Run by changesets/action/publish (see .github/workflows/release.yml).
//
// For each public package in packages/*:
//   - the version is already on npm      → skip
//   - the package isn't on npm at all    → skip with a notice: the first publish is done by hand,
//                                          then `npm trust` links the package to this workflow
//   - otherwise                          → `npm publish --provenance`, signed in through npm trusted
//                                          publishing (OIDC), then tag it for the GitHub release
// Uses npm, not pnpm, because npm handles trusted publishing; `prepack` copies in shared files.
import { execFileSync } from "node:child_process"
import { appendFileSync, readdirSync, readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const run = (cmd, args, cwd = root) => execFileSync(cmd, args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] })

function onNpm(spec) {
  try {
    return run("npm", ["view", spec, "version"]).trim() !== ""
  } catch (e) {
    if (/E404|404 Not Found/.test(String(e.stderr))) return false
    throw e
  }
}

let failed = false
for (const dir of readdirSync(join(root, "packages"))) {
  const cwd = join(root, "packages", dir)
  let pkg
  try {
    pkg = JSON.parse(readFileSync(join(cwd, "package.json"), "utf8"))
  } catch {
    continue
  }
  if (pkg.private) continue
  const spec = `${pkg.name}@${pkg.version}`

  if (!onNpm(pkg.name)) {
    console.log(`::notice::${pkg.name} isn't on npm yet. Publish ${pkg.version} by hand once, then run \`npm trust\` (see CONTRIBUTING.md → Releases); later versions publish from here.`)
    continue
  }
  if (onNpm(spec)) {
    console.log(`${spec} is already on npm`)
    continue
  }
  try {
    execFileSync("npm", ["publish", "--access", "public", "--provenance"], { cwd, stdio: "inherit" })
  } catch {
    console.log(`::error::npm publish failed for ${spec}`)
    failed = true
    continue
  }
  run("git", ["tag", "-a", spec, "-m", spec])
  if (process.env.CHANGESETS_OUTPUT) {
    appendFileSync(process.env.CHANGESETS_OUTPUT, JSON.stringify({ type: "git-tag", tag: spec, packageName: pkg.name }) + "\n")
  }
  console.log(`published ${spec}`)
}
process.exit(failed ? 1 : 0)
