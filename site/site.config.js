/** What site-kit needs to know about this site. Its pages are listed in src/routes.js. */

/** Its 77 pages are a few templates over and over, so the checks open the top pages and the first of each section. */
const sample = ({ key }, i, pages) => !key.includes('/') || pages.findIndex((page) => page.key.startsWith(`${key.split('/')[0]}/`)) === i

export default {
  slug: 'reelwright',
  title: 'Reelwright',
  repo: 'mtblck/reelwright',
  description:
    'A Claude Code plugin that makes short promo videos from a project’s repo and brand: square, vertical and landscape cuts with a voiceover, a music bed written to length, every reveal timed to its spoken word, plus a GIF and a poster.',
  stars: { min: 10 },
  fonts: [
    { pkg: '@fontsource-variable/familjen-grotesk', css: 'index.css' },
    { pkg: '@fontsource-variable/inter', css: 'index.css' },
    { pkg: '@fontsource-variable/caveat', css: 'index.css' },
  ],
  // The hero diagram, which isogram's build.py writes unminified (src/diagram.isogram.js).
  minify: ['reelwright.isogram.js'],
  // The scene demos are aria-hidden pictures of video frames.
  verify: {
    pages: sample,
    pictures: ['.rwd-stage', '.rwd-mini', '.rwd-vert'],
    // The isogram diagram puts its controls inside its role="img" stage: the package's markup, to fix there.
    known: { home: ['nested-interactive'] },
  },
}
