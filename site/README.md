# Reelwright's site

The 77 pages at [mattblack.space/skills/reelwright/](https://mattblack.space/skills/reelwright/). The version it shows comes from `../.claude-plugin/plugin.json`. The catalog's entries are in `src/catalog.js` and `src/catalog-notes.js`, one page each, so add an entry there when the skill gets a new look, transition, scene, sound or format. `scripts/pages.js` writes the HTML of every page but the overview, before each build.

What it shares with the other skill sites (build, theme, menus, browser checks) is [site-kit](https://github.com/mtblck/site-kit), pinned to a commit in `package.json`.

```
npm install
npm run dev
npm run build     # lint, build and check, into dist/skills/reelwright/
npm run verify    # the shared browser checks and this site's own, in verify.js; CHROME_PATH uses an installed Chrome
npm run fonts     # after changing a font package
```

A merge to `main` deploys it as its own Vercel project, with `site/` as the root directory. The portfolio at mattblack.space sends `/skills/reelwright/` to that project, and the project's own address redirects there. On a preview deployment, open `/skills/reelwright/`: its bare address goes to the live site.
