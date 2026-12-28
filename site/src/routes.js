/**
 * Every page of the Reelwright site: the overview, the catalog (all of it, one
 * page per kind and one per item) and the guide. Plain data, so Node can read it
 * too: scripts/pages.js writes each one's HTML (title, description, canonical,
 * share card) and src/pages.json, the list site-kit builds from.
 *
 * Each page is its own prerendered HTML file that loads one script (main.jsx);
 * <body data-page> says which page it is. Links between them are plain links,
 * so every page has its own address, works without JavaScript and unfurls with
 * its own title when shared.
 */
import { ITEMS, KINDS } from './catalog.js'

export const BASE = '/skills/reelwright/'
export const ORIGIN = 'https://mattblack.space'

/** The guide's pages, in reading order. The first is the guide's own address. */
export const GUIDE = [
  { key: 'install', group: 'Start', title: 'Install', description: 'Add Reelwright to Claude Code with one command, or for everyone who opens a repo, and what it needs to run.' },
  { key: 'first-video', group: 'Start', title: 'Your first video', description: 'What to ask for, what you get back, and how to change it afterwards without starting over.' },
  { key: 'how', group: 'Making a video', title: 'How it works', description: 'The four passes from repo to reel: gather, story, build and render, and the checks between them.' },
  { key: 'story', group: 'Making a video', title: 'The story file', description: 'story.json, the one file that describes a whole video: brand, look, voice, music, captions and scenes.' },
  { key: 'scenes', group: 'Making a video', title: 'Scenes and templates', description: 'How phrases drive reveals, the story templates Reelwright starts from, and the cursor.' },
  { key: 'brand', group: 'Making a video', title: 'Brand', description: 'Where a video’s colors, fonts and logos come from: a brand kit, the live site, or a few overrides.' },
  { key: 'sound', group: 'Making a video', title: 'Voice and music', description: 'The voice in nine languages or your own recordings, six music moods written to length, and the sound effects.' },
  { key: 'formats', group: 'Making a video', title: 'Formats and short cuts', description: 'The cuts one story renders to, the 6 s and 15 s cuts, loops, overlays, subtitles and safe zones.' },
  { key: 'reference', group: 'Making a video', title: 'Matching a reference', description: 'Point at a video you like and Reelwright borrows its pace, cuts and tone, never its material.' },
  { key: 'notes', group: 'About', title: 'Why it works this way', description: 'Real screens and real words, timing to the voice, edits as one line, and what there is to credit.' },
]

const SITE = 'Reelwright'

const overview = {
  key: 'home',
  section: 'overview',
  path: BASE,
  title: 'Reelwright: promo videos, cut from your repo',
  description:
    'A Claude Code plugin that makes short promo videos from a project’s repo and brand: square, vertical and landscape cuts with a voiceover, music written to fit, a GIF and a poster.',
}

const catalog = [
  {
    key: 'catalog',
    section: 'catalog',
    path: `${BASE}catalog/`,
    title: `Catalog: everything it can put in a video · ${SITE}`,
    description: `All ${ITEMS.length} looks, transitions, scenes, sounds and formats Reelwright can put in a promo video, each with how to ask for it.`,
  },
  ...KINDS.map((k) => ({
    key: `catalog/${k.key}`,
    section: 'catalog',
    kind: k.key,
    path: `${BASE}catalog/${k.key}/`,
    title: `${k.label} · ${SITE} catalog`,
    description: k.lead,
  })),
  ...ITEMS.map((i) => ({
    key: `catalog/${i.id}`,
    section: 'catalog',
    kind: i.kind,
    item: i.id,
    path: `${BASE}${i.path}`,
    title: `${i.name} · ${KINDS.find((k) => k.key === i.kind).one} · ${SITE}`,
    description: i.summary,
  })),
]

const guide = GUIDE.map((g, n) => ({
  key: `guide/${g.key}`,
  section: 'guide',
  doc: g.key,
  path: n === 0 ? `${BASE}guide/` : `${BASE}guide/${g.key}/`,
  title: `${g.title} · ${SITE} guide`,
  description: g.description,
}))

export const ROUTES = [overview, ...catalog, ...guide].map((r) => ({
  ...r,
  // Its HTML file, from the site's root.
  file: `${r.path.slice(BASE.length)}index.html`,
}))

export const routeByKey = (key) => ROUTES.find((r) => r.key === key)
export const guidePath = (key) => routeByKey(`guide/${key}`).path
export const itemPath = (id) => routeByKey(`catalog/${id}`).path
export const kindPath = (kind) => routeByKey(kind ? `catalog/${kind}` : 'catalog').path
