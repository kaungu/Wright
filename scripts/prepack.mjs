// Copies files from the repo root into the package being packed, so npm ships them.
// Used by the packages' "prepack" scripts: `node ../../scripts/prepack.mjs LICENSE AGENTS.md ai`.
// The copies are git-ignored in each package; the originals stay at the repo root.
import { cpSync, rmSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
for (const name of process.argv.slice(2)) {
  rmSync(join(process.cwd(), name), { recursive: true, force: true })
  cpSync(join(root, name), join(process.cwd(), name), { recursive: true })
  console.log(`prepack: copied ${name}`)
}
