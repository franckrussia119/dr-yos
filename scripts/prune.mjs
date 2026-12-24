// Runs before `next build` (it is part of the `npm run build` command).
// Uploading a new version through GitHub's website adds and replaces files
// but never deletes old ones. Old pages left behind can break the build, so
// every file that is not listed in scripts/release-files.txt is removed from the build
// copy here (nothing is changed in the GitHub repository itself).
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const LIST = 'scripts/release-files.txt'
if (!fs.existsSync(LIST)) { console.log('prune: no ' + LIST + ', skipping'); if (!fs.existsSync('public')) fs.mkdirSync('public'); process.exit(0) }
const keep = new Set(fs.readFileSync(LIST, 'utf8').split('\n').map((l) => l.trim()).filter(Boolean))
const SKIP = new Set(['node_modules', '.git', '.next'])
let removed = 0

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, e.name)
    const rel = path.relative(root, abs).split(path.sep).join('/')
    if (dir === root && (SKIP.has(e.name) || e.name.startsWith('.'))) continue // dependencies, build output, build tool files
    if (e.isDirectory()) {
      if (dir === root && (SKIP.has(e.name) || e.name.startsWith('.'))) continue
      walk(abs)
      if (fs.readdirSync(abs).length === 0) fs.rmdirSync(abs)
    } else if (dir === root && e.name.startsWith('.')) {
      continue // build tool files (.env, .nixpacks…) are never touched
    } else if (!keep.has(rel)) {
      fs.rmSync(abs, { force: true }); removed++
      console.log('prune: removed old file', rel)
    }
  }
}
walk(root)
console.log(`prune: ${removed} old file(s) removed`)

// The Dockerfile copies the public folder, so it must exist even when the site has no static files.
if (!fs.existsSync('public')) { fs.mkdirSync('public'); console.log('prune: created empty public folder') }
