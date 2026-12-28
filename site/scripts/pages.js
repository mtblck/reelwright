/**
 * Writes an HTML file for every page except the overview (index.html, which is
 * hand-written and is the template for the rest): catalog/… and guide/…, one
 * per route in src/routes.js, each with its own title, description, canonical
 * and share card. Also src/pages.json, the list site-kit builds from. They are
 * generated, so they are gitignored; `npm run dev` and `npm run build` write
 * them first.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ORIGIN, ROUTES } from '../src/routes.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const template = readFileSync(join(root, 'index.html'), 'utf8')

/** Text made safe to put inside HTML text or a double-quoted attribute. */
const escape = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

/** Swaps one tag's attribute value, and fails loudly if the template lost the tag. */
function swap(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`scripts/pages.js: index.html has no ${pattern}`)
  return html.replace(pattern, (_, before, after) => `${before}${escape(value)}${after}`)
}

for (const dir of ['catalog', 'guide']) rmSync(join(root, dir), { recursive: true, force: true })

const generated = ROUTES.filter((route) => route.file !== 'index.html')
for (const { key, path, file, title, description } of generated) {
  const url = `${ORIGIN}${path}`
  let html = template
  html = swap(html, /(<title>)[^<]*(<\/title>)/, title)
  html = swap(html, /(<meta name="description" content=")[^"]*(")/, description)
  html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, url)
  html = swap(html, /(<meta property="og:title" content=")[^"]*(")/, title)
  html = swap(html, /(<meta property="og:description" content=")[^"]*(")/, description)
  html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, url)
  html = swap(html, /(<body data-page=")[^"]*(")/, key)
  // Only the overview draws the isogram diagram.
  const diagram = /\n\s*<!-- The hero diagram:[^\n]*\n\s*<script src="\/reelwright\.isogram\.js" defer><\/script>/
  if (!diagram.test(html)) throw new Error("scripts/pages.js: index.html's hero diagram script isn't where it was")
  html = html.replace(diagram, '')
  mkdirSync(dirname(join(root, file)), { recursive: true })
  writeFileSync(join(root, file), html)
}
writeFileSync(join(root, 'src/pages.json'), `${JSON.stringify(ROUTES.map(({ key, path, title }) => ({ key, path, label: title })), null, 2)}\n`)
console.log(`  Wrote ${generated.length} pages beside index.html.`)
