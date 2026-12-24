// Checks registry.json and the files it points at, so a broken item can't be merged.
// Run with `pnpm registry:check` (CI runs it on every pull request). Exits 1 on any problem.
//
// For every item it checks that:
//   - the name is unique and the item has a type, title and description
//   - every file exists, and UI items live in a folder named after the item
//   - every registryDependencies entry is `kaungu/Wright/<item>` and that item exists
//   - every npm package a file imports is listed in the item's `dependencies`
//   - every Wright component a file imports (`@/components/ui/x`, `@/lib/utils`, `@/hooks/x`)
//     is listed in the item's `registryDependencies`
//   - every UI item has Storybook stories (apps/storybook/stories/<name>.stories.tsx)
// and that no file under registry/base, registry/wright or registry/ai is left out of every item, apart from the
// untouched upstream copies marked "Not installable." that the weekly shadcn check compares against.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { dirname, join, relative } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const registry = JSON.parse(readFileSync(join(root, "registry.json"), "utf8"))
const PREFIX = "kaungu/Wright/"
// Every project that installs Wright already has these.
const PROVIDED = new Set(["react", "react-dom"])
// Where a Wright import path points: `@/components/ui/button` → the `button` item.
const LOCAL = [
  [/^@\/components\/ui\/(.+)$/, (m) => m[1]],
  [/^@\/hooks\/(.+)$/, (m) => m[1]],
  [/^@\/lib\/(.+)$/, (m) => libOwner(m[1])],
]
// `@/lib/highlighter` → the item that installs lib/highlighter.ts(x), whatever its name.
const libOwner = (file) =>
  registry.items.find((item) => item.files?.some((f) => f.target?.replace(/\.tsx?$/, "") === `lib/${file}`))?.name ??
  file

const problems = []
const fail = (item, message) => problems.push(`${item}: ${message}`)

const items = registry.items ?? []
const names = new Set()
for (const item of items) {
  if (names.has(item.name)) fail(item.name, "the name is used by more than one item")
  names.add(item.name)
}

const packageName = (spec) => {
  // "@base-ui/react/dialog" → "@base-ui/react"; "date-fns/locale" → "date-fns"; drops "@1.2.3".
  const parts = spec.split("/")
  const name = spec.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0]
  return name.replace(/(.)@.*$/, "$1")
}

const listed = new Set()
for (const item of items) {
  const { name } = item
  for (const key of ["type", "title", "description"]) {
    if (!item[key]) fail(name, `has no "${key}"`)
  }

  const deps = new Set((item.dependencies ?? []).map(packageName))
  const regDeps = new Set()
  for (const dep of item.registryDependencies ?? []) {
    if (!dep.startsWith(PREFIX)) {
      fail(name, `registryDependencies entry "${dep}" should be ${PREFIX}<item>, so it installs Wright's version`)
      continue
    }
    const target = dep.slice(PREFIX.length)
    if (!names.has(target)) fail(name, `registryDependencies entry "${dep}" points at an item that doesn't exist`)
    regDeps.add(target)
  }

  for (const file of item.files ?? []) {
    listed.add(file.path)
    const path = join(root, file.path)
    if (!existsSync(path)) {
      fail(name, `file ${file.path} doesn't exist`)
      continue
    }
    if (item.type === "registry:ui" && !file.path.split("/").includes(name)) {
      fail(name, `file ${file.path} isn't in a folder named "${name}"`)
    }

    const source = readFileSync(path, "utf8")
    const specs = [...source.matchAll(/(?:^|\n)\s*(?:import|export)\b[^"']*?from\s+["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g)]
      .map((m) => m[1] ?? m[2])
    for (const spec of specs) {
      if (spec.startsWith(".")) continue
      const local = LOCAL.map(([re, to]) => [spec.match(re), to]).find(([m]) => m)
      if (local) {
        const target = local[1](local[0])
        if (target !== name && !regDeps.has(target)) {
          fail(name, `imports "${spec}" but ${PREFIX}${target} isn't in its registryDependencies`)
        }
        continue
      }
      if (spec.startsWith("@/")) {
        fail(name, `imports "${spec}", which the shadcn CLI can't resolve`)
        continue
      }
      const pkg = packageName(spec)
      if (!PROVIDED.has(pkg) && !deps.has(pkg)) {
        fail(name, `imports "${spec}" but "${pkg}" isn't in its dependencies`)
      }
    }
  }

  if (item.type === "registry:ui" && !existsSync(join(root, "apps/storybook/stories", `${name}.stories.tsx`))) {
    fail(name, `has no stories: add apps/storybook/stories/${name}.stories.tsx`)
  }
}

// Files under registry/base, registry/wright and registry/ai that no item ships.
const walk = (dir) =>
  readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry)
    return statSync(path).isDirectory() ? walk(path) : [relative(root, path)]
  })
for (const dir of ["registry/base", "registry/wright", "registry/ai"]) {
  for (const file of walk(join(root, dir))) {
    if (!/\.(tsx?|css)$/.test(file) || listed.has(file)) continue
    if (readFileSync(join(root, file), "utf8").slice(0, 1000).includes("Not installable.")) continue
    problems.push(`${file}: not in any registry.json item (mark untouched upstream copies "Not installable.")`)
  }
}

if (problems.length) {
  console.error(`registry check: ${problems.length} problem(s)\n`)
  for (const p of problems) console.error(`  - ${p}`)
  process.exit(1)
}
console.log(`registry check: ${items.length} items OK`)
